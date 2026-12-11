// The bundled Morning Pages module supplies its built-in word lists and matcher.
const { analyzeWriting, GROUPS } = require("./vendor/morning-pages-analysis");
const { moodToValence } = require("./sentiment-core");

const MORNING_PAGES_ANALYZER_VERSION = "morning-pages-feelings-topics-v3";

function morningPagesSentiment(text, topic = "") {
  // Pass explicit empty customizations so this copy always uses the published
  // defaults, independent of another plugin's process-local settings.
  const { feelings, topics, words, evidence } = analyzeWriting(text, {}, {});
  // Repeated cues carry less weight than independent terms.
  const weight = key => (evidence[key] || []).reduce((sum, [, n]) => sum + Math.min(2, Math.sqrt(n)), 0);
  const positive = weight("love") + weight("joy") + weight("pride");
  const negative = weight("anxiety") + weight("anger") + weight("sadness");
  const scale = Math.max(1, Math.sqrt(words / 150));
  const balancedScore = (up, down) => Math.round(5.5 + 4.5 * Math.tanh((up - down) / (3.5 * scale)));
  const moodScore = balancedScore(positive, negative);
  const energyScore = balancedScore(weight("joy") + weight("pride"), weight("sadness"));
  const loneliness = evidence.sadness?.find(([word]) => word === "lonely")?.[1] || 0;
  const connectionScore = balancedScore(weight("love"), Math.min(2, Math.sqrt(loneliness)));
  const totalFeelings = Object.values(feelings).reduce((sum, value) => sum + value, 0);
  const intensityScore = Math.min(10, 1 + Math.round(2 * Math.sqrt((positive + negative + weight("surprise")) / scale)));
  const ranked = (group, counts) => GROUPS[group]
    .map(item => ({ label: item.label.toLowerCase(), count: counts[item.key] }))
    .filter(item => item.count > 0).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
  const emotions = ranked("feelings", feelings).slice(0, 6).map(item => item.label);
  const topicLabels = ranked("topics", topics).slice(0, 3).map(item => item.label);
  const drivers = [
    `Weighted cues: ${positive.toFixed(1)} positive, ${negative.toFixed(1)} negative.`,
    topicLabels.length ? `Topic categories: ${topicLabels.join(", ")}.` : "No topic categories matched."
  ];
  return {
    moodScore, energyScore, connectionScore, intensityScore,
    valence: moodToValence(moodScore),
    emotions,
    summary: topic || `Morning Pages word-list estimate${topicLabels.length ? `; topics: ${topicLabels.join(", ")}` : ""}.`,
    drivers,
    confidence: "low",
    confidenceReason: !totalFeelings ? "No assessable emotional evidence in the local word lists." :
      "Word cues can miss quotation, attribution and negation." +
      (!positive && !negative ? " Mood has no directional cues." : "") +
      (!feelings.joy && !feelings.pride && !feelings.sadness ? " Energy uses a midpoint estimate." : "") +
      (!feelings.love && !loneliness ? " Connection uses a midpoint estimate." : "")
  };
}

module.exports = { morningPagesSentiment, MORNING_PAGES_ANALYZER_VERSION };
