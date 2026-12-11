const assert = require("node:assert/strict");
const { fixture, date, valid, TFile } = require("./reliability-fixture");
const { boundedSourceText } = require("../src/sentiment-core");
const prose = "I feel happy after a long walk with a friend today.";
async function run() {
  for (const comment of ["%% hidden %%", "<!-- hidden -->", "%% hidden\n\nhidden %%", "<!-- hidden", "%% hidden"]) {
    const {p, disk, source} = fixture();
    disk.files.set(source.path, prose + " " + comment);
    let outbound;
    p.analyzeWithGroq = async (_, text) => { outbound = text; return valid; };
    await p.analyzeDate(date);
    assert.equal(outbound, prose);
  }
  for (const property of [false, true]) {
    const {p, disk, files} = fixture();
    const file = new TFile("Private/Sub/Diary.md");
    files.set(file.path, file);
    disk.files.set(file.path, (property ? "---\nmood-local-only: true\n---\n" : "") + prose);
    if (!property) p.settings.localFolders = ["Private"];
    await p.analyzeDate(date, {force:true});
    assert.equal(p.records[date].localOnly, true);
    assert.equal(p.getDayComparison(date).paths.length, 2);
    await p.analyzeDate(date, {forceGroq:true, onlyFallbacks:true});
    assert.equal(p.providerCalls, 0);
    assert.equal(p.runtime.pendingDates?.[date], undefined);
    assert.equal(p.fallbackRecords().length, 0);
  }
  const {p, disk, source} = fixture();
  disk.files.set(source.path, "%% " + prose + " %%");
  await p.analyzeDate(date);
  assert.equal(p.providerCalls, 0);
  assert.equal(p.records[date].status, "insufficient");
  disk.files.set(source.path, "The table is made of wood. The chair is made of metal.");
  p.settings.enableGroq = false;
  await p.analyzeDate(date);
  assert.equal(p.records[date].moodScore, null);
  p.settings.enableGroq = true;
  await p.analyzeDate(date, {onlyFallbacks:true, forceGroq:true});
  assert.equal(p.providerCalls, 1);
  const review = fixture();
  await review.p.analyzeDate(date);
  delete review.p.records[date].textPipeline;
  review.p.settings.autoAnalyze = true;
  review.disk.files.set(review.source.path, prose + " %% hidden %%");
  await review.p.analyzeDate(date, {background:true});
  assert.equal(review.p.providerCalls, 1);
  await review.p.updateSetting("personalRatings", {[date]: 7});
  await review.p.analyzeDate(date);
  assert.equal(review.p.providerCalls, 2);
  assert.equal(review.p.getDayComparison(date).personal, 7);
  assert.equal(review.p.records[date].moodScore, valid.moodScore);
  const coverage = {};
  const sampled = boundedSourceText(["start" + "a".repeat(70) + "middle" + "b".repeat(70) + "end"], 48, coverage, true);
  assert.match(sampled, /^start.*middle.*end$/);
  assert.equal(sampled.length, 48);
  assert.equal(coverage.sampled, true);
  console.log("Privacy, mixed dates, recovery, evidence and sampling passed");
}
run().catch(error => { console.error(error); process.exitCode = 1; });
