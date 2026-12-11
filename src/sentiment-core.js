const { PROVIDERS } = require("./providers");
const { SentimentIntensityAnalyzer } = require("./vendor/vaderSentiment.bundle");

const ALLOWED_EMOTIONS = [
  "affectionate",
  "amused",
  "angry",
  "anxious",
  "bored",
  "confused",
  "content",
  "curious",
  "depressed",
  "disappointed",
  "disgusted",
  "dismayed",
  "disillusioned",
  "eager",
  "excited",
  "fearful",
  "frustrated",
  "guilty",
  "helpless",
  "hopeful",
  "hurt",
  "insecure",
  "isolated",
  "irritated",
  "lonely",
  "loving",
  "moved",
  "optimistic",
  "peaceful",
  "pleased",
  "powerless",
  "proud",
  "regretful",
  "relieved",
  "sad",
  "satisfied",
  "scared",
  "shameful",
  "stressed",
  "surprised",
  "worried"
];

const SCORE_MAX = 10;
const SCORE_FIELDS = ["moodScore", "energyScore", "connectionScore", "intensityScore"];

const TREND_DAY = 86400000;
const trendTime = date => Date.parse(date + "T00:00:00Z");
const trendDate = time => new Date(time).toISOString().slice(0, 10);

function trendPeriod(time, unit) {
  const date = new Date(time);
  if (unit === "week") {
    const start = time - ((date.getUTCDay() + 6) % 7) * TREND_DAY;
    return [start, start + 6 * TREND_DAY];
  }
  if (unit === "month") {
    date.setUTCDate(1);
    const start = date.getTime();
    date.setUTCMonth(date.getUTCMonth() + 1);
    return [start, date.getTime() - TREND_DAY];
  }
  return [time, time];
}

function trendDefaults(days) {
  return { unit: !days || days > 365 ? "month" : days > 90 ? "week" : "day",
    rolling: days > 180 && days <= 365 ? 30 : days > 30 && days <= 90 ? 7 : 0 };
}

// Sorted, filtered observations. Bucket statistics and rolling windows use
// only observations inside the selected dates.
function trendBuckets(records, bounds, unit, rolling) {
  const first = trendTime(bounds.start), last = trendTime(bounds.end);
  const queues = new Map(SCORE_FIELDS.map(field => [field, []]));
  const buckets = [];
  for (const record of records) {
    const time = trendTime(record.date);
    if (time > last) break;
    if (time < first) continue;
    const [start, end] = trendPeriod(time, unit);
    let bucket = buckets[buckets.length - 1];
    if (bucket?.start !== Math.max(start, first)) {
      bucket = { start: Math.max(start, first), end: Math.min(end, last), days: [], metrics: {} };
      buckets.push(bucket);
    }
    bucket.days.push(record.date);
    for (const field of SCORE_FIELDS) {
      const value = record[field];
      if (!Number.isFinite(value)) continue;
      const queue = queues.get(field);
      if (rolling) {
        while (queue.length && queue[0].time <= time - rolling * TREND_DAY) queue.shift();
        queue.push({ time, value });
      }
      const metric = bucket.metrics[field] ||= { points: [] };
      metric.points.push({ time, value });
      if (rolling) metric.rolling = queue.reduce((sum, point) => sum + point.value, 0) / queue.length;
    }
  }
  for (const bucket of buckets) for (const metric of Object.values(bucket.metrics)) {
    const points = metric.points.sort((a, b) => a.value - b.value);
    const values = points.map(point => point.value);
    const quantile = fraction => {
      const pos = (values.length - 1) * fraction, index = Math.floor(pos);
      return values[index] + (pos - index) * (values[Math.ceil(pos)] - values[index]);
    };
    metric.count = values.length;
    metric.mean = values.reduce((a,b) => a+b, 0) / values.length;
    metric.low = quantile(.25);
    metric.high = quantile(.75);
    const fence = 1.5 * (metric.high - metric.low);
    // Keep both ends of the recorded range visible alongside the middle 50%.
    // Retain other outliers beyond the usual 1.5-IQR fences at their real dates.
    metric.extremes = points.filter((point, index) =>
      (point.value < metric.low && (index === 0 || point.value < metric.low - fence)) ||
      (point.value > metric.high && (index === points.length - 1 || point.value > metric.high + fence)));
    delete metric.points;
  }
  return buckets;
}

function trendDomain(buckets, fields, latest, fullScale) {
  if (fullScale) return [1, SCORE_MAX];
  let min = Infinity, max = -Infinity;
  const include = value => {
    if (Number.isFinite(value)) {
      min = Math.min(min, value);
      max = Math.max(max, value);
    }
  };
  for (const field of fields) {
    for (const bucket of buckets) {
      const metric = bucket.metrics[field];
      if (!metric) continue;
      include(metric.mean);
      include(metric.rolling);
      include(metric.low);
      include(metric.high);
      for (const point of metric.extremes) include(point.value);
    }
    include(latest?.[field]);
  }
  if (!Number.isFinite(min)) return [1, SCORE_MAX];
  const padding = Math.max(.25, (max - min) * .05);
  return [Math.max(1, Math.floor(min - padding)), Math.min(SCORE_MAX, Math.ceil(max + padding))];
}

function displayScores(record) {
  if (record.scoreScale === SCORE_MAX) return record;
  const scaled = { ...record, scoreScale: SCORE_MAX, originalScores: Object.fromEntries(SCORE_FIELDS.map(key => [key, record[key]])), originalScale: 5 };
  for (const field of SCORE_FIELDS) {
    const value = record[field];
    scaled[field] = Number.isInteger(value) && value >= 1 && value <= 5
      ? Math.round(1 + (value - 1) * (SCORE_MAX - 1) / 4) : null;
  }
  return scaled;
}

const ANALYSIS_SCHEMA = {
  type: "object",
  additionalProperties: false,
  properties: {
    moodScore: { type: "integer", minimum: 1, maximum: SCORE_MAX },
    energyScore: { type: "integer", minimum: 1, maximum: SCORE_MAX },
    connectionScore: { type: "integer", minimum: 1, maximum: SCORE_MAX },
    intensityScore: { type: "integer", minimum: 1, maximum: SCORE_MAX },
    valence: {
      type: "string",
      enum: ["very_negative", "negative", "mixed", "positive", "very_positive"]
    },
    emotions: {
      type: "array",
      minItems: 1,
      maxItems: 6,
      items: { type: "string", minLength: 1, maxLength: 48 }
    },
    summary: { type: "string" },
    drivers: {
      type: "array",
      minItems: 1,
      maxItems: 4,
      items: { type: "string" }
    },
    confidence: { type: "string", enum: ["low", "medium", "high"] },
    confidenceReason: { type: "string" }
  },
  required: [
    "moodScore",
    "energyScore",
    "connectionScore",
    "intensityScore",
    "valence",
    "emotions",
    "summary",
    "drivers",
    "confidence",
    "confidenceReason"
  ]
};

const EMOTION_LEXICON = {
  affectionate: ["affection", "affectionate", "care", "caring", "tender", "fond"],
  amused: ["amused", "funny", "laugh", "laughing", "joke", "playful"],
  angry: ["angry", "anger", "furious", "rage", "pissed", "mad"],
  anxious: ["anxious", "anxiety", "panic", "panicking", "nervous", "worry", "worried"],
  bored: ["bored", "boring", "stagnant", "sameness", "nothing happens"],
  confused: ["confused", "confusing", "uncertain", "don't understand", "cannot understand"],
  content: ["content", "comfortable", "at ease", "satisfied"],
  curious: ["curious", "curiosity", "wonder", "question", "discover"],
  depressed: ["depressed", "depression", "bleak", "hopeless", "misery", "miserable"],
  disappointed: ["disappointed", "disappointment", "let down", "failed"],
  disgusted: ["disgusted", "disgusting", "grotesque", "repulsed"],
  dismayed: ["dismayed", "shocked", "horrified", "appalled"],
  disillusioned: ["disillusioned", "illusion", "false", "lie", "betrayal"],
  eager: ["eager", "hungry for", "can't wait", "want to"],
  excited: ["excited", "excitement", "alive", "electric", "thrilled"],
  fearful: ["fear", "fearful", "afraid", "dread", "scared"],
  frustrated: ["frustrated", "frustration", "stuck", "blocked", "trapped"],
  guilty: ["guilty", "guilt", "responsible for", "my fault"],
  helpless: ["helpless", "can't do anything", "cannot do anything", "no control"],
  hopeful: ["hope", "hopeful", "possibility", "future", "better"],
  hurt: ["hurt", "painful", "pain", "wounded"],
  insecure: ["insecure", "rejected", "unwanted", "not enough"],
  isolated: ["isolated", "withdrawal", "alone", "closed system", "cut off"],
  irritated: ["irritated", "annoyed", "bothering", "snapped"],
  lonely: ["lonely", "loneliness", "nobody", "no one", "unseen"],
  loving: ["love", "loving", "devotion", "loyalty"],
  moved: ["moved", "touched", "meaningful", "matters to me"],
  optimistic: ["optimistic", "confident", "will improve", "can improve"],
  peaceful: ["peace", "peaceful", "calm", "relaxed"],
  pleased: ["pleased", "glad", "happy", "delighted", "joy"],
  powerless: ["powerless", "dependent", "no money", "no resources", "cannot leave"],
  proud: ["proud", "accomplished", "achievement", "stronger"],
  regretful: ["regret", "regretful", "wish i had", "should have"],
  relieved: ["relieved", "relief", "finally free", "weight lifted"],
  sad: ["sad", "sadness", "sorrow", "cry", "grief", "unhappy"],
  satisfied: ["satisfied", "fulfilled", "enough", "gratified"],
  scared: ["scared", "terrified", "frightened", "spooked"],
  shameful: ["shame", "ashamed", "embarrassed", "humiliated"],
  stressed: ["stressed", "stress", "exhausted", "overwhelmed", "drained", "burned out"],
  surprised: ["surprised", "unexpected", "astonished", "amazed"],
  worried: ["worried", "worry", "concerned", "what if"]
};

const POSITIVE_WORDS = [
  "love", "joy", "happy", "hope", "hopeful", "alive", "excited", "playful",
  "connection", "connected", "affection", "grateful", "stronger", "better",
  "curious", "freedom", "possibility", "fun", "calm", "peace", "proud"
];

const NEGATIVE_WORDS = [
  "hate", "angry", "sad", "miserable", "depressed", "hopeless", "trapped",
  "stuck", "exhausted", "drained", "resent", "lonely", "isolated", "fear",
  "afraid", "guilty", "shame", "disgust", "bleak", "dead", "death", "hurt",
  "pain", "frustrated", "unwanted", "rejected", "powerless", "nothing"
];

const ENERGY_UP = [
  "energy", "move", "movement", "run", "travel", "create", "build", "want",
  "desire", "ambition", "excited", "alive", "initiative", "action", "play"
];

const ENERGY_DOWN = [
  "tired", "exhausted", "drained", "stuck", "passive", "stagnant", "nothing",
  "bored", "sleep", "flat", "heavy", "burned out", "no energy"
];

const CONNECTION_UP = [
  "connection", "connected", "friend", "friends", "together", "love", "care",
  "affection", "community", "family", "share", "conversation", "understand"
];

const CONNECTION_DOWN = [
  "alone", "lonely", "isolated", "withdrawal", "unseen", "unwanted", "absent",
  "disconnect", "wall", "closed system", "nobody", "no one", "rejected"
];

const TERM_PATTERNS = new Map(Array.from(new Set([
  ...POSITIVE_WORDS, ...NEGATIVE_WORDS, ...ENERGY_UP, ...ENERGY_DOWN,
  ...CONNECTION_UP, ...CONNECTION_DOWN, ...Object.values(EMOTION_LEXICON).flat()
])).map((term) => [term, new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "gi")]));

function countTerms(text, terms, counts) {
  return terms.reduce((total, term) => {
    if (!counts.has(term)) {
      const matches = text.match(TERM_PATTERNS.get(term));
      counts.set(term, matches ? matches.length : 0);
    }
    return total + counts.get(term);
  }, 0);
}

function stripFrontmatter(text) {
  return text.replace(/^\uFEFF?---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, "");
}

function visibleBody(text) {
  // Remove comments before splitting paragraphs, including unfinished comments.
  return stripFrontmatter(text).replace(/%%[\s\S]*?(?:%%|$)|<!--[\s\S]*?(?:-->|$)/g, " ");
}

function textForAnalysis(text) {
  return visibleBody(text)
    .replace(/!\[\[[^\]]+\]\]/g, " ")
    .replace(/!\[[^\]]*\]\([^\n]*?\)/g, " ")
    .replace(/!\[[^\]]*\]\[[^\]]*\]/g, " ")
    .replace(/<img\b[^>]*>/gi, " ")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/^#.*$/gm, " ")
    .replace(/^\s*[-*]\s*$/gm, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function deduplicateParagraphs(sourceTexts, seen = new Set()) {
  const paragraphs = [];
  for (const source of sourceTexts) {
    for (const raw of visibleBody(source).split(/\r?\n\s*\r?\n/g)) {
      const paragraph = raw.trim();
      const normalized = paragraph.replace(/\s+/g, " ").toLowerCase();
      if (!paragraph || seen.has(normalized)) continue;
      seen.add(normalized);
      paragraphs.push(paragraph);
    }
  }
  return paragraphs.join("\n\n");
}

function sha256(text) {
  const rightRotate = (value, amount) => (value >>> amount) | (value << (32 - amount));
  const bytes = new TextEncoder().encode(text);
  const words = [];
  const bitLength = bytes.length * 8;
  const paddedLength = (((bytes.length + 9 + 63) >> 6) << 6);
  const padded = new Uint8Array(paddedLength);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLength - 4, bitLength >>> 0, false);
  view.setUint32(paddedLength - 8, Math.floor(bitLength / 0x100000000), false);

  const constants = [];
  const initial = [];
  const isComposite = {};
  for (let candidate = 2, count = 0; count < 64; candidate += 1) {
    if (isComposite[candidate]) continue;
    for (let multiple = candidate * candidate; multiple < 312; multiple += candidate) isComposite[multiple] = true;
    if (count < 8) initial[count] = (Math.pow(candidate, 0.5) * 0x100000000) | 0;
    constants[count] = (Math.pow(candidate, 1 / 3) * 0x100000000) | 0;
    count += 1;
  }

  const hash = initial.slice();
  for (let offset = 0; offset < paddedLength; offset += 64) {
    for (let index = 0; index < 16; index += 1) words[index] = view.getInt32(offset + index * 4, false);
    for (let index = 16; index < 64; index += 1) {
      const w15 = words[index - 15];
      const w2 = words[index - 2];
      const s0 = rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3);
      const s1 = rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10);
      words[index] = (words[index - 16] + s0 + words[index - 7] + s1) | 0;
    }
    let [a, b, c, d, e, f, g, h] = hash;
    for (let index = 0; index < 64; index += 1) {
      const sigma1 = rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25);
      const choose = (e & f) ^ (~e & g);
      const temp1 = (h + sigma1 + choose + constants[index] + words[index]) | 0;
      const sigma0 = rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22);
      const majority = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (sigma0 + majority) | 0;
      h = g; g = f; f = e; e = (d + temp1) | 0;
      d = c; c = b; b = a; a = (temp1 + temp2) | 0;
    }
    hash[0] = (hash[0] + a) | 0;
    hash[1] = (hash[1] + b) | 0;
    hash[2] = (hash[2] + c) | 0;
    hash[3] = (hash[3] + d) | 0;
    hash[4] = (hash[4] + e) | 0;
    hash[5] = (hash[5] + f) | 0;
    hash[6] = (hash[6] + g) | 0;
    hash[7] = (hash[7] + h) | 0;
  }

  return hash.map((value) => (value >>> 0).toString(16).padStart(8, "0")).join("");
}

function clampScore(value) {
  return Math.max(1, Math.min(SCORE_MAX, Math.round(Number(value) || 6)));
}

function moodToValence(score) {
  return ["very_negative", "negative", "mixed", "positive", "very_positive"][Math.floor((clampScore(score) - 1) / 2)];
}


/** Exempt only categorical "no emotional evidence" conclusions in generated analysis. */
function hasNoEmotionalEvidence(analysis) {
  if (!analysis || typeof analysis !== "object") return false;
  const narratives = [analysis.summary, analysis.confidenceReason, ...(Array.isArray(analysis.drivers) ? analysis.drivers : [])];
  return narratives.some((value) => {
    if (typeof value !== "string") return false;
    const statement = value.replace(/\s+/g, " ").trim();
    return /\b(?:no|without|lacks?|lacking|absence of|insufficient|not enough)\b.{0,65}\b(?:explicit\s+)?(?:emotional\s+(?:content|evidence|expression|information|signals?|cues?|indicators?|language)|emotions?\s+(?:expressed|described)|affective\s+(?:content|evidence))\b/i.test(statement)
      || /\bno\s+(?:(?:meaningful|readable|analyzable|written|source)\s+)?(?:content|text|input|writing|notes?|material)\s+(?:(?:was|were|is|has been)\s+)?(?:provided|available|supplied|included|present|for analysis)\b/i.test(statement)
      || /\b(?:emotional state|mood|feelings?)\b.{0,65}\b(?:cannot|can't|could not|unable to|impossible to)\s+(?:be\s+)?(?:determin\w*|assess\w*|infer\w*|evaluat\w*|estimat\w*)/i.test(statement)
      || /\b(?:insufficient|no|not enough)\s+(?:evidence|information|context)\s+to\s+(?:assess|infer|determine)\s+(?:emotion\w*|mood|feelings?)\b/i.test(statement);
  });
}
function exemptUnscorableAssessment(analysis) {
  if (!hasNoEmotionalEvidence(analysis)) return analysis;
  return { ...analysis, status: "insufficient",
    moodScore: null, energyScore: null, connectionScore: null, intensityScore: null,
    valence: "unknown", emotions: [], drivers: [], confidence: "none" };
}

function validateAnalysis(input) {
  const moodScore = clampScore(input.moodScore);
  const emotions = Array.from(new Set((input.emotions || [])
    .filter((value) => typeof value === "string")
    .map((value) => value.trim().toLowerCase())
    .filter((value) => /^[\p{L}][\p{L}\p{M} -]{0,47}$/u.test(value)))).slice(0, 6);
  return {
    moodScore,
    energyScore: clampScore(input.energyScore),
    connectionScore: clampScore(input.connectionScore),
    intensityScore: clampScore(input.intensityScore),
    valence: ["very_negative", "negative", "mixed", "positive", "very_positive"].includes(input.valence)
      ? input.valence
      : moodToValence(moodScore),
    emotions: emotions.length ? emotions : [moodScore < 5 ? "sad" : moodScore > 6 ? "hopeful" : "confused"],
    summary: String(input.summary || "Sentiment inferred from the notes created that day.").slice(0, 500),
    drivers: (input.drivers || []).map(value => String(value).slice(0, 250)).filter(Boolean).slice(0, 4),
    confidence: ["low", "medium", "high"].includes(input.confidence) ? input.confidence : "low",
    confidenceReason: String(input.confidenceReason || "Limited or mixed evidence in the source text.").slice(0, 500)
  };
}

function localSentiment(text, topic = "") {
  const normalized = text.toLowerCase();
  // Many words participate in both scores and emotion labels. Count each
  // distinct term once per analysis, without retaining sensitive source text.
  const counts = new Map();
  const count = (terms) => countTerms(normalized, terms, counts);
  const positive = count(POSITIVE_WORDS);
  const negative = count(NEGATIVE_WORDS);
  const total = positive + negative;
  // VADER handles negation and emphasis, but does not know who owns the feelings.
  const vader = SentimentIntensityAnalyzer.polarity_scores(text);
  const compound = Number.isFinite(vader.compound) ? vader.compound : 0;
  const moodScore = clampScore(5.5 + 4.5 * compound);

  const energyUp = count(ENERGY_UP);
  const energyDown = count(ENERGY_DOWN);
  const energyScore = clampScore(5.5 + (energyUp - energyDown) * 0.75);

  const connected = count(CONNECTION_UP);
  const disconnected = count(CONNECTION_DOWN);
  const connectionScore = clampScore(5.5 + (connected - disconnected) * 1.3);

  const profanity = (normalized.match(/\b(fuck|fucking|bitch|shit|damn)\b/g) || []).length;
  const exclamations = (text.match(/!/g) || []).length;
  const emotionDensity = Math.min(20, total + profanity + exclamations);
  const intensityScore = clampScore(1 + emotionDensity * 0.75);

  const ranked = Object.entries(EMOTION_LEXICON)
    .map(([emotion, terms]) => [emotion, count(terms)])
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([emotion]) => emotion);

  const drivers = [`VADER estimates textual polarity at ${compound.toFixed(2)}; speaker attribution remains uncertain.`];
  if (negative > positive) drivers.push("Negative emotional language outweighs positive language.");
  if (positive > negative) drivers.push("Positive and possibility-oriented language outweighs negative language.");
  if (disconnected > connected) drivers.push("Isolation or disconnection language is prominent.");
  if (connected > disconnected) drivers.push("Connection, care, or relationship language is prominent.");
  if (energyDown > energyUp) drivers.push("Depletion and stagnation language lowers the inferred energy score.");
  if (energyUp > energyDown) drivers.push("Movement and desire language raises the inferred energy score.");

  return validateAnalysis({
    moodScore,
    energyScore,
    connectionScore,
    intensityScore,
    valence: moodToValence(moodScore),
    emotions: ranked,
    summary: topic || "Local sentiment estimate from the day's writing.",
    drivers: drivers.slice(0, 4),
    confidence: "low",
    confidenceReason: "VADER measures wording, while local keyword rules estimate the other axes. Quoted, negated or attributed feelings may still be misread."
  });
}

function escapeYaml(value) {
  return JSON.stringify(String(value));
}

function plainNarrative(value, maximum = 500) {
  // Keep narrative as readable text. Entity tokens protect punctuation from
  // Markdown links, embeds, HTML, formatting and automatic URL recognition.
  return String(value || "").slice(0, maximum).replace(/[\x00-\x1f\x7f\s]+/g, " ").trim()
    .replace(/[\\`*_{}\[\]()<>#+\-.!|~^:$@%&/]/g, character => `&#${character.codePointAt(0)};`);
}

function buildEntryMarkdown(record) {
  const scale = record.scoreScale === SCORE_MAX ? SCORE_MAX : 5;
  const shownScore = value => scale === SCORE_MAX && !Number.isFinite(value) ? "—" : `${value}/${scale}`;
  const lines = [
    "---",
    'type: "automatic-mood-entry"',
    "automatic_mood_history: true",
    `date: ${escapeYaml(record.date)}`,
    `date_basis: ${escapeYaml(record.dateBasis || "legacy-note-date")}`,
    `status: ${escapeYaml(record.status)}`,
    `analysis_source: ${escapeYaml(record.analysisSource)}`,
    `confidence: ${escapeYaml(record.confidence || "none")}`,
    ...(scale === SCORE_MAX ? [`score_scale: ${scale}`] : []),
    `mood: ${record.moodScore ?? "null"}`,
    `energy: ${record.energyScore ?? "null"}`,
    `connection: ${record.connectionScore ?? "null"}`,
    `intensity: ${record.intensityScore ?? "null"}`,
    `valence: ${escapeYaml(record.valence || "unknown")}`,
    "emotions:"
  ];
  if (record.emotions?.length) {
    for (const emotion of record.emotions) lines.push(`  - ${escapeYaml(emotion)}`);
  } else {
    lines[lines.length - 1] = "emotions: []";
  }
  lines.push("source_notes:");
  for (const path of record.sourcePaths || []) {
    lines.push(`  - ${escapeYaml(`[[${path.replace(/\.md$/i, "")}]]`)}`);
  }
  lines.push(
    `analyzed_at: ${escapeYaml(record.analyzedAt)}`,
    `model: ${escapeYaml(record.model || "none")}`,
    "---",
    "",
    `# Mood — ${record.date}`,
    "",
    "> [!info] Automatic inference",
    `> ${PROVIDERS.has(record.analysisSource) ? `${PROVIDERS.get(record.analysisSource).name} analyzed` : record.analysisSource === "reviewed-backfill" ? "A reviewed backfill analyzed" : record.analysisSource === "local" ? "Local scoring analyzed" : record.analysisSource === "morning-pages-fallback" ? "Morning Pages fallback analyzed" : "A local fallback analyzed"} this day’s writing. This is a reading of the text, not a diagnosis or a statement of objective truth.`,
    "",
    "## Snapshot",
    ""
  );
  if (record.status === "insufficient") {
    lines.push("There was not enough written text to infer a mood reliably.");
  } else {
    lines.push(
      `- **Mood:** ${shownScore(record.moodScore)}`,
      `- **Energy:** ${shownScore(record.energyScore)}`,
      `- **Connection:** ${shownScore(record.connectionScore)}`,
      `- **Intensity:** ${shownScore(record.intensityScore)}`,
      `- **Emotions:** ${plainNarrative((record.emotions || []).join(", ") || "none")}`,
      `- **Confidence:** ${plainNarrative(record.confidence)}`,
      "",
      plainNarrative(record.summary)
    );
  }
  if (record.drivers?.length) {
    lines.push("", "## Signals", "");
    for (const driver of record.drivers.slice(0, 4)) lines.push(`- ${plainNarrative(driver, 250)}`);
  }
  if (record.providerIssue?.message) {
    lines.push("", record.providerIssue.provider ? `## ${PROVIDERS.get(record.providerIssue.provider)?.name || "Provider"} status` : "## Groq status", "", plainNarrative(record.providerIssue.message));
  }
  lines.push("", "## Sources", "");
  for (const path of record.sourcePaths || []) {
    lines.push(`- [[${path.replace(/\.md$/i, "")}|${path.replace(/\.md$/i, "")}]]`);
  }
  lines.push("", `_${plainNarrative(record.confidenceReason)}_`, "");
  return lines.join("\n");
}

function boundedSourceText(sources, limit, coverage = {}, sample = false) {
  const seen = new Set();
  const texts = sources.map(source => textForAnalysis(deduplicateParagraphs([source], seen))).filter(Boolean);
  const combined = texts.join("\n\n");
  coverage.available = combined.length;
  coverage.sampled = sample && combined.length > limit;
  if (combined.length <= limit) return combined;
  // Allocate short notes first so unused space goes to longer notes.
  const separator = limit >= texts.length * 3 ? "\n\n" : "";
  let remaining = limit - separator.length * (texts.length - 1);
  const portions = new Array(texts.length);
  const order = texts.map((_, index) => index).sort((a, b) => texts[a].length - texts[b].length);
  for (const [position, index] of order.entries()) {
    const size = Math.min(texts[index].length, Math.ceil(remaining / (order.length - position)));
    const text = texts[index];
    if (sample && size >= 30 && size < text.length) {
      const third = Math.floor((size - 6) / 3);
      const mid = Math.floor((text.length - third) / 2);
      portions[index] = [text.slice(0, third), text.slice(mid, mid + third), text.slice(-(size - 6 - 2 * third))].join(" … ");
    } else portions[index] = text.slice(0, size);
    remaining -= size;
  }
  return portions.join(separator);
}

// Monthly notes are portable exports, including lossless recovery data. They
// contain analysis records only, never plugin settings, keys or source text.
const monthlyHeader = month => ["---", 'type: "automatic-mood-month"', "automatic_mood_history: true", `month: "${month}"`, "---", ""].join("\n");
const monthlyRecoveryHeading = [
  "## Recovery data", "",
  "Full saved records for this month. Keep these with your vault backups; plugin data remains the live history.",
  "", "```json", ""
].join("\n");

function readMonthlyRecords(markdown, month) {
  const text = markdown.replace(/\r\n/g, "\n");
  if (!text.startsWith(monthlyHeader(month))) return null;
  const start = text.lastIndexOf("\n" + monthlyRecoveryHeading);
  if (start < 0) return null;
  const body = start + monthlyRecoveryHeading.length + 1;
  const end = text.indexOf("\n```", body);
  if (end < 0) return null;
  try {
    const data = JSON.parse(text.slice(body, end));
    if (data?.format !== "automatic-mood-history-month" || data.version !== 1 ||
        data.month !== month || !data.records || typeof data.records !== "object" || Array.isArray(data.records)) return null;
    return data.records;
  } catch {
    return null;
  }
}

function buildMonthlyMarkdown(month, records, { originalScale = false } = {}) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw new Error("Invalid export month.");
  const selected = Object.fromEntries(Object.entries(records)
    .filter(([, record]) => record.date?.slice(0, 7) === month)
    .sort(([a, left], [b, right]) => left.date.localeCompare(right.date) || a.localeCompare(b)));
  const lines = [monthlyHeader(month), `# Mood History — ${month}`, "",
    "Generated from saved history; no analysis is rerun. Scores are text inferences, not diagnoses.",
    "This export is maintained automatically. Keep personal additions in a separate note; edited exports are preserved rather than overwritten.", ""];
  for (const record of Object.values(selected)) {
    lines.push(`## ${record.date} (${record.dateBasis || "legacy-note-date"})`, "");
    const body = buildEntryMarkdown(originalScale ? record : displayScores(record)).replace(/^---\n[\s\S]*?\n---\n/, "").replace(/^# Mood[^\n]*\n/m, "");
    lines.push(body.replace(/^## /gm, "### "), "");
  }
  lines.push(monthlyRecoveryHeading + JSON.stringify({ format: "automatic-mood-history-month", version: 1, month, records: selected }, null, 2), "```", "");
  return lines.join("\n");
}

module.exports = { trendBuckets, trendDefaults, trendDomain, trendPeriod, trendTime, trendDate, TREND_DAY,
  ALLOWED_EMOTIONS,
  ANALYSIS_SCHEMA,
  SCORE_FIELDS,
  SCORE_MAX,
  buildEntryMarkdown,
  buildMonthlyMarkdown,
  boundedSourceText,
  deduplicateParagraphs,
  displayScores,
  exemptUnscorableAssessment,
  hasNoEmotionalEvidence,
  localSentiment,
  moodToValence,
  plainNarrative,
  readMonthlyRecords,
  sha256,
  stripFrontmatter,
  textForAnalysis,
  validateAnalysis
};
