const assert = require("assert");
const core = require("../src/sentiment-core");

const negative = core.localSentiment(
  "The synthetic sample describes feeling drained, worried, isolated, and frustrated after a difficult week.",
  "Sample stress test"
);
assert(negative.moodScore < 5);
assert(negative.connectionScore < 5);
assert(negative.emotions.includes("frustrated") || negative.emotions.includes("anxious"));
assert.strictEqual(negative.confidence, "low");

const positive = core.localSentiment(
  "The fictional sample describes a calm day with close friends and renewed hope.",
  "Sample positive reflection"
);
assert(positive.moodScore > 6);
assert(positive.connectionScore > 6);

assert.strictEqual(core.textForAnalysis("---\ntype: daily\n---\n![[image.png]]\n"), "");
assert.strictEqual(
  core.deduplicateParagraphs(["one\n\ntwo", "two\n\nthree"]),
  "one\n\ntwo\n\nthree"
);

const validated = core.validateAnalysis({
  moodScore: 99,
  energyScore: -5,
  connectionScore: 3,
  intensityScore: 4,
  emotions: ["angry", "<invalid-markup>", "angry"],
  summary: "test",
  drivers: ["one"],
  confidence: "medium",
  confidenceReason: "test"
});
assert.strictEqual(validated.moodScore, 10);
assert.strictEqual(validated.energyScore, 1);
assert.deepStrictEqual(validated.emotions, ["angry"]);

const markdown = core.buildEntryMarkdown({
  date: "2030-03-14",
  dateBasis: "detected-note-date",
  status: "complete",
  analysisSource: "reviewed-backfill",
  model: "synthetic-test-v1",
  moodScore: 3,
  energyScore: 3,
  connectionScore: 3,
  intensityScore: 2,
  valence: "mixed",
  emotions: ["curious", "peaceful"],
  summary: "Synthetic test record.",
  drivers: ["Synthetic fixture only."],
  confidence: "low",
  confidenceReason: "Synthetic test fixture.",
  sourcePaths: ["Daily/2030-03-14.md"],
  analyzedAt: "2030-03-14T12:00:00Z"
});
assert(markdown.includes('analysis_source: "reviewed-backfill"'));
assert(markdown.includes('date_basis: "detected-note-date"'));
assert(markdown.includes("[[Daily/2030-03-14]]"));


const noEvidence = {
  date: "2030-03-16", status: "complete", analysisSource: "groq",
  moodScore: 3, energyScore: 3, connectionScore: 3, intensityScore: 1,
  valence: "mixed", emotions: ["confused"],
  summary: "No explicit emotional content was provided, making assessment uncertain.",
  drivers: ["No emotional signals were present."], confidence: "low",
  confidenceReason: "No content was provided for analysis, so the emotional state cannot be determined.",
  sourcePaths: [], analyzedAt: "2030-03-16T12:00:00Z"
};
assert(core.hasNoEmotionalEvidence(noEvidence));
assert(core.hasNoEmotionalEvidence({ summary: "There is no content provided for analysis." }));
assert(core.hasNoEmotionalEvidence({ confidenceReason: "The emotional state cannot be determined from this text." }));
assert(!core.hasNoEmotionalEvidence({ summary: "The writer is cautiously hopeful.", confidenceReason: "Low confidence because the note is short." }));
assert(!core.hasNoEmotionalEvidence({ summary: "The writer reports feeling neutral and tired.", confidenceReason: "No clear evidence of a positive mood." }));
const exempted = core.exemptUnscorableAssessment(noEvidence);
assert.strictEqual(noEvidence.status, "complete", "classification does not mutate its input");
assert.strictEqual(exempted.status, "insufficient");
for (const field of ["moodScore", "energyScore", "connectionScore", "intensityScore"]) assert.strictEqual(exempted[field], null);
assert.deepStrictEqual(exempted.emotions, []);
const noEvidenceMarkdown = core.buildEntryMarkdown(exempted);
assert(noEvidenceMarkdown.includes('status: "insufficient"'));
assert(noEvidenceMarkdown.includes("mood: null"));
assert(!noEvidenceMarkdown.includes("**Mood:** 3/5"));
assert(noEvidenceMarkdown.includes("No content was provided for analysis"));

const legacyScores = { moodScore: 1, energyScore: 3, connectionScore: 5, intensityScore: null };
const display = core.displayScores(legacyScores);
assert.deepEqual(display, { originalScores: legacyScores, originalScale: 5, moodScore: 1, energyScore: 6, connectionScore: 10, intensityScore: null, scoreScale: 10 });
assert.strictEqual(legacyScores.energyScore, 3, "display conversion leaves stored scores intact");
assert.strictEqual(core.displayScores(display), display, "native 10-point results are not converted");
assert(core.buildEntryMarkdown({ ...display, status: "complete" }).includes("**Connection:** 10/10"));

console.log("automatic-mood-history core tests passed");

assert.strictEqual(core.boundedSourceText(["a".repeat(100), "later"], 12), "aaaaa\n\nlater");
assert(markdown.includes("[[Daily/2030-03-14|Daily/2030-03-14]]"));

// A missing week, leap day, excluded preceding-window history and partial months.
const fictional = ["2024-02-01","2024-02-25","2024-02-29","2024-03-01"].map((date,i) =>
  ({ date, moodScore: [10,2,4,9][i], intensityScore: i === 3 ? null : 1 }));
const bounds = { start: "2024-02-28", end: "2024-03-02" };
const months = core.trendBuckets(fictional, bounds, "month", 7);
assert.deepEqual(months.map(b => b.days), [["2024-02-29"],["2024-03-01"]]);
assert.equal(months[0].metrics.moodScore.rolling, 4);
assert.equal(months[1].metrics.moodScore.rolling, 6.5);
assert.equal(months[1].metrics.intensityScore, undefined);
assert.equal(core.trendDate(months[0].start), bounds.start);
assert.equal(core.trendDate(months[1].end), bounds.end);
assert.deepEqual(core.trendBuckets([], bounds, "week", 30), []);
const full = core.trendBuckets(fictional, {start:"2024-02-01",end:"2024-03-31"}, "week", 0);
assert.equal(full.length, 3);
assert.equal(full[2].metrics.moodScore.low, 5.25);
assert.equal(full[2].metrics.moodScore.high, 7.75);
const long = Array.from({length: 10000}, (_, i) => ({date: core.trendDate(core.trendTime("2000-01-01") + i * core.TREND_DAY), energyScore: 6}));
const history = core.trendBuckets(long, { start:long[0].date,end:long.at(-1).date }, "month", 30);
assert(history.length < 330);
assert.equal(history.reduce((n,b) => n + b.metrics.energyScore.count, 0), long.length);
