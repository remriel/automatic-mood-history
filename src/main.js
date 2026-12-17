const { PROVIDERS, providerRequest, providerResponse } = require("./providers");
const {
  Modal,
  Component,
  Notice,
  Plugin,
  PluginSettingTab,
  Setting,
  TFile,
  TFolder,
  moment,
  requestUrl,
  setIcon
} = require("obsidian");

const {
  ANALYSIS_SCHEMA,
  trendBuckets, trendDefaults, trendDomain, trendPeriod, trendTime, trendDate, TREND_DAY,
  SCORE_FIELDS,
  SCORE_MAX,
  buildEntryMarkdown,
  buildMonthlyMarkdown,
  boundedSourceText,
  displayScores,
  exemptUnscorableAssessment,
  hasNoEmotionalEvidence,
  readMonthlyRecords,
  sha256,
  textForAnalysis,
  validateAnalysis
} = require("./sentiment-core");
const { morningPagesSentiment, MORNING_PAGES_ANALYZER_VERSION } = require("./morning-pages-fallback");

const validModel = value => typeof value === "string" && /^[a-zA-Z0-9][a-zA-Z0-9/_.-]{0,199}$/.test(value.trim());
const NUMERIC_DATE_ORDERS = ["skip", "mdy", "dmy", "ymd"];
const AUTO_DATE_FORMATS = ["YYYY-MM-DD", "YYYY.MM.DD", "YYYY_MM_DD", "YYYYMMDD", "DD-MM-YYYY", "MM-DD-YYYY", "D MMM YYYY", "MMMM D, YYYY", "MMMM D YYYY", "D MMMM YYYY", "MMM D YYYY", "MMM D, YYYY"];

const CURRENT_DATE_BASIS = "detected-note-date";
const HISTORICAL_DATE_BASIS = "created-at-local-date";
const LEGACY_DATE_BASIS = "legacy-note-date";
const HISTORY_KEY_PREFIXES = new Map([
  [CURRENT_DATE_BASIS, "detected"],
  [HISTORICAL_DATE_BASIS, "created"],
  [LEGACY_DATE_BASIS, "legacy"]
]);
const GROQ_PROMPT_VERSION = "detected-date-goemotions-v4";
const TEXT_PIPELINE_VERSION = "markdown-text-v3";
const GOEMOTIONS_LABELS = Object.freeze(["admiration","amusement","anger","annoyance","approval","caring","confusion","curiosity","desire","disappointment","disapproval","disgust","embarrassment","excitement","fear","gratitude","grief","joy","love","nervousness","optimism","pride","realization","relief","remorse","sadness","surprise","neutral"]);
// Colors are tied to the emotion, so filtering or reranking cannot change them.
const EMOTION_COLORS = new Map(Object.entries({
  admiration: "#d6a9dc", amusement: "#ffc969", anger: "#e6676f", annoyance: "#f48a72",
  anxiety: "#b79ae3", approval: "#95c4ae", calm: "#8dd0ca", caring: "#eab6c2",
  confused: "#bbc6e5", confusion: "#a4b4d9", curiosity: "#5cbeb0", desire: "#d479a4",
  disappointment: "#93a6c0", disapproval: "#ab8f83", disgust: "#a7aa55",
  embarrassment: "#efaab5", excitement: "#ffa052", fear: "#8d74bd", frustration: "#e6945e",
  gratitude: "#8bc896", grief: "#657da9", hopeful: "#bad681", joy: "#f3ce53", love: "#e88eb3",
  nervousness: "#ceb5eb", neutral: "#c3bbb2", optimism: "#b7d46b", pride: "#c17cc8",
  realization: "#79c6d6", relief: "#a1d7b2", remorse: "#ad91a3", sad: "#9abfe8",
  sadness: "#69acd3", surprise: "#e4a4ea"
}));
const COMPOSITION_EMOTION_LIMIT = 10;
const DASHBOARD_RANGES = [["7 days", 7], ["14 days", 14], ["30 days", 30], ["60 days", 60], ["90 days", 90], ["180 days", 180], ["1 year", 365], ["All", 0]];
const DASHBOARD_RANGE_DAYS = DASHBOARD_RANGES.map(([, days]) => days);
const DEFAULT_HIDDEN_CHART_SERIES = Object.freeze(["connectionScore", "intensityScore"]);

const DASHBOARD_CHOICES = {
  trendScale: { detail: "Shared Detail", full: "Full scale (1–10)" },
  trendGrouping: { auto: "Automatic", day: "Day", week: "Week", month: "Month" },
  trendRolling: { off: "Off", auto: "Automatic", days7: "7 days", days30: "30 days" },
  trendHeight: { compact: "Compact", standard: "Standard", tall: "Tall" }
};
const DASHBOARD_SECTIONS = {
  showSummary: "Summary cards", showEmotionRanking: "Emotion ranking",
  showEmotionComposition: "Emotion composition", showDayExplorer: "Recorded-day explorer",
  showHistory: "Day-by-day history"
};
const ANALYSIS_LIMITS = {
  debounceMilliseconds: [250, 60000],
  minimumCharacters: [1, 10000],
  maxCharactersPerDay: [100, 200000]
};

const DEFAULT_SETTINGS = {
  trendScale: "detail",
  trendGrouping: "auto",
  trendRolling: "auto",
  trendHeight: "standard",
  provider: "groq",
  enableGroq: false,
  defaultRange: null,
  model: PROVIDERS.get("groq").model,
  outputFolder: "Mood History",
  entryOutput: "monthly",
  numericDateOrder: "skip",
  folderScope: "all",
  includeFolders: [],
  excludeFolders: [],
  localFolders: [],
  sampleLongNotes: false,
  hideFallbacks: false,
  personalRatings: {},
  autoAnalyze: false,
  analyzeOnStartup: false,
  debounceMilliseconds: 5000,
  minimumCharacters: 40,
  maxCharactersPerDay: 60000
};

const isObject = value => value !== null && typeof value === "object" && !Array.isArray(value);
function validDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T12:00:00Z`);
  return Number.isFinite(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === value;
}

const dateFromKey = key => typeof key === "string" && /^(?:created:|detected:|legacy:)?\d{4}-\d{2}-\d{2}$/.test(key) ? key.slice(-10) : "";

function vaultPath(value) {
  if (typeof value !== "string" || !value.trim()) throw new Error("Use a nonempty vault-relative path.");
  const path = value.trim().replace(/\\/g, "/").replace(/\/{2,}/g, "/").replace(/\/$/, "");
  if (path.startsWith("/") || /[\x00-\x1f\x7f<>:"|?*]/.test(path) || path.split("/").some(part =>
    !part || part === "." || part === ".." || /[. ]$/.test(part) || /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(part))) {
    throw new Error("Use a vault-relative path without dot segments, drive letters or invalid filename characters.");
  }
  return path;
}

function checkedFolderList(value) {
  if (value === undefined) return [];
  if (!Array.isArray(value) && typeof value !== "string") throw new Error("Folder rules must be a list or one folder per line.");
  const entries = Array.isArray(value) ? value : value.split(/\r?\n/);
  if (entries.some(entry => typeof entry !== "string")) throw new Error("Every folder rule must be text.");
  return Array.from(new Set(entries.filter(entry => entry.trim()).map(entry => entry.trim() === "/" ? "/" : vaultPath(entry))));
}


function normalizeFolderList(value) {
  const entries = Array.isArray(value) ? value : typeof value === "string" ? value.split(/\r?\n/) : [];
  return Array.from(new Set(entries
    .filter((entry) => typeof entry === "string")
    .map((entry) => entry.trim().replace(/\\/g, "/").replace(/\/{2,}/g, "/"))
    .map((entry) => entry === "/" ? "/" : entry.replace(/^\/+|\/+$/g, ""))
    .filter((entry) => entry && !entry.split("/").some((part) => part === "." || part === ".."))));
}

function folderContainsPath(folder, path) {
  if (folder === "/") return !path.includes("/");
  return path.startsWith(folder + "/");
}

class AutomaticMoodHistoryPlugin extends Plugin {
  get providerId() { return this.settings.provider ?? "groq"; }
  get provider() { return PROVIDERS.get(this.providerId); }

  async onload() {
    this.unloaded = false;
    let loaded;
    try { loaded = await this.loadData(); } catch { loaded = {}; this.storageReadFailed = true; }
    loaded = isObject(loaded) ? loaded : {};
    if (this.unloaded) return;
    this.settings = this.validateSettings(loaded.settings);
    delete this.settings.dailyFolder;
    delete this.settings.includeOutsideDailyFolder;
    this.watchSettings();
    // Save which existing scored entries need their generated Markdown refreshed.
    this.exemptEntryKeys = Object.entries(isObject(loaded.records) ? loaded.records : {})
      .filter(([, record]) => record?.status === "complete" && hasNoEmotionalEvidence(record))
      .map(([key]) => key);
    this.records = this.validateRecords(loaded.records);
    this.exemptEntryKeys = this.exemptEntryKeys.filter(key => this.records[key]?.status === "insufficient");
    for (const record of Object.values(this.records)) {
      if (record?.analysisSource === "assistant-backfill") record.analysisSource = "reviewed-backfill";
      if (record && !record.dateBasis) record.dateBasis = LEGACY_DATE_BASIS;
    }
    this.runtime = this.validateRuntime(loaded.runtime);
    // Older pending writes were prepared for daily notes. Preserve their mode
    // when upgrading an installation that has no explicit output setting.
    const savedOutput = loaded.settings?.entryOutput;
    const pending = Object.values(this.runtime.pendingWrites || {});
    if (!["daily", "monthly", "none"].includes(savedOutput) && pending.length) {
      const mode = pending[0].entryOutput || "daily";
      if (["daily", "monthly", "none"].includes(mode)) this.settings.entryOutput = mode;
    }
    this.runtime.historySchemaVersion = 3;
    // Old queued requests belong to the archived creation-date scope. Prepared
    // writes remain recoverable, but never reanalyze their old groups as new ones.
    for (const key of Object.keys(this.runtime.pendingDates || {})) {
      if (this.records[key]?.dateBasis === HISTORICAL_DATE_BASIS || key.startsWith("created:")) delete this.runtime.pendingDates[key];
    }
    if (!this.runtime.lastGroqIssue) delete this.runtime.lastGroqError;
    this.runtime.lastLoadedAt = new Date().toISOString();
    this.runtime.version = this.manifest.version;
    this.runtime.apiKeyDetected = Boolean(this.apiKey());
    this.runtime.lastLoadStatus = "loaded";
    this.debounceTimers = new Map();
    this.renderContainers = new Set();
    this.chartObservers = new Map();
    const savedRetryAt = Date.parse(this.runtime.nextGroqRetryAt || "");
    this.groqBlockedUntil = Number.isFinite(savedRetryAt) ? savedRetryAt : 0;
    this.lastGroqError = this.runtime.lastGroqIssue?.message || "";
    this.analysisQueue = Promise.resolve();

    try { if (this.storageReadFailed) throw new Error("Storage could not be read"); await this.savePluginData(); } catch {
      this.runtime.lastLoadStatus = "loaded-with-storage-error";
      new Notice("Automatic Mood History: settings storage is unavailable; commands remain available. Check vault sync.");
    }
    if (this.unloaded) return;
    if (this.folderScopeNeedsReview) new Notice("Automatic Mood History: review Analysis scope to choose which notes can be analyzed.", 9000);
    if (this.settingsValidationError) new Notice(`Automatic Mood History: ${this.settingsValidationError}`, 9000);

    this.addRibbonIcon("activity", "Open Automatic Mood History", () => this.openDashboard());
    this.addCommand({
      id: "open-dashboard",
      name: "Open mood history dashboard",
      callback: () => this.openDashboard()
    });
    this.addCommand({
      id: "analyze-changed-daily-notes",
      name: "Analyze changed notes",
      callback: () => this.analyzeAll({ force: false, forceGroq: false })
    });
    this.addCommand({
      id: "reanalyze-all-with-groq",
      name: "Reanalyze all notes with selected provider",
      callback: () => this.retryAllWithGroq()
    });
    this.addCommand({
      id: "check-groq-connection",
      name: "Check selected provider connection with sample text",
      callback: () => this.checkGroqConnection()
    });
    this.addCommand({
      id: "recover-fallback-entries",
      name: "Retry fallback entries with selected provider",
      callback: () => this.recoverFallbacksWithGroq()
    });
    this.addCommand({
      id: "restore-monthly-history",
      name: "Restore history from monthly notes",
      callback: () => this.restoreMonthlyHistoryWithNotice()
    });
    this.addCommand({
      id: "analyze-active-note",
      name: "Analyze the active note",
      callback: async () => {
        const file = this.app.workspace.getActiveFile();
        const date = file ? this.getCreationDateForFile(file) : null;
        if (!date) {
          new Notice("Automatic Mood History: choose an included Markdown note with a recognized filename date or a valid creation date.");
          return;
        }
        const updated = await this.analyzeDate(date, { force: true, forceGroq: false });
        new Notice(updated ? `Automatic Mood History: analyzed ${date}.` : `Automatic Mood History: ${date} was not updated. Check pending status on the dashboard.`);
      }
    });

    this.registerMarkdownCodeBlockProcessor("automatic-mood-history", (_source, element, context) => {
      this.renderContainers.add(element);
      const child = new Component();
      child.onunload = () => {
        this.disposeDashboard(element);
        this.renderContainers.delete(element);
      };
      context.addChild(child);
      this.renderDashboard(element);
    });

    this.addSettingTab(new AutomaticMoodHistorySettingTab(this.app, this));

    this.app.workspace.onLayoutReady(async () => {
      if (this.unloaded) return;
      this.registerSourceEvents();
      const recoveryTimer = window.setInterval(() => { void this.runAutomaticRecovery(); }, 60000);
      this.register(() => window.clearInterval(recoveryTimer));
      try {
        if (!Object.keys(this.records).length && !this.storageReadFailed && !this.settingsValidationError) {
          await this.restoreMonthlyHistory({ automatic: true });
        }
        if (this.unloaded) return;
        await this.ensureSupportFiles();
        if (this.unloaded) return;
        await this.recoverPendingWrites();
        if (this.unloaded) return;
        if (this.entryOutput === "monthly" && Object.keys(this.runtime.monthlyExportConflicts || {}).length) {
          await this.exportMonthlyHistory({ reconcile: true });
        }
        await this.syncExemptEntryNotes();
        if (this.unloaded) return;
        await this.savePluginData();
      } catch (error) {
        if (this.unloaded || error.code === "analysis_cancelled") return;
        console.error("Automatic Mood History could not prepare its history files", error);
        new Notice(`Automatic Mood History loaded, but could not prepare its history files: ${error.message}`, 9000);
      }
      if (this.settings.analyzeOnStartup || this.settings.autoAnalyze) {
        const startupTimer = window.setTimeout(() => {
          if (this.unloaded) return;
          void this.analyzeAll({ force: false, forceGroq: false, background: true, startup: true, silent: true }).catch(() => {
            new Notice("Automatic Mood History: startup catch-up could not finish. Check vault sync; automatic recovery will retry.");
          });
        }, 1800);
        this.register(() => window.clearTimeout(startupTimer));
      }
    });
  }

  onunload() {
    this.unloaded = true;
    this.analysisEpoch = (this.analysisEpoch || 0) + 1;
    for (const timer of this.debounceTimers?.values() || []) window.clearTimeout(timer);
    this.debounceTimers?.clear();
    this.disposeDashboard();
    this.renderContainers?.clear();
  }

  watchSettings() {
    const analysisKeys = new Set(["sampleLongNotes", "folderScope", "includeFolders", "excludeFolders", "localFolders", "outputFolder", "entryOutput", "numericDateOrder", "provider", "enableGroq", "model", "minimumCharacters", "maxCharactersPerDay", "autoAnalyze", "analyzeOnStartup"]);
    this.analysisEpoch ||= 0;
    this.settings = new Proxy(this.settings, { set: (target, key, value) => {
      if (analysisKeys.has(key) && JSON.stringify(target[key]) !== JSON.stringify(value)) this.analysisEpoch++;
      target[key] = ["includeFolders", "excludeFolders", "localFolders"].includes(key) && Array.isArray(value) ? Object.freeze(value.slice()) : value;
      return true;
    } });
  }

  validateSettings(saved) {
    const settings = { ...DEFAULT_SETTINGS, providerModels: {}, includeFolders: [], excludeFolders: [] };
    if (!isObject(saved)) return settings;
    settings.hideFallbacks = saved.hideFallbacks === true;
    settings.personalRatings = Object.fromEntries(Object.entries(isObject(saved.personalRatings) ? saved.personalRatings : {})
      .filter(([day, rating]) => validDate(day) && Number.isInteger(rating) && rating >= 1 && rating <= SCORE_MAX));
    if (["daily", "monthly", "none"].includes(saved.entryOutput)) settings.entryOutput = saved.entryOutput;
    if (saved.defaultRange === null || DASHBOARD_RANGE_DAYS.includes(saved.defaultRange)) settings.defaultRange = saved.defaultRange;
    if (NUMERIC_DATE_ORDERS.includes(saved.numericDateOrder)) settings.numericDateOrder = saved.numericDateOrder;
    for (const key of ["enableGroq", "autoAnalyze", "analyzeOnStartup", "sampleLongNotes"]) settings[key] = saved[key] === true;
    for (const [key, choices] of Object.entries(DASHBOARD_CHOICES)) {
      if (Object.hasOwn(choices, saved[key])) settings[key] = saved[key];
    }
    for (const key of Object.keys(DASHBOARD_SECTIONS)) settings[key] = saved[key] !== false;
    for (const [key, [minimum, maximum]] of Object.entries(ANALYSIS_LIMITS)) {
      if (typeof saved[key] === "number" && Number.isFinite(saved[key])) settings[key] = Math.max(minimum, Math.min(maximum, Math.round(saved[key])));
    }
    if (PROVIDERS.has(saved.provider)) settings.provider = saved.provider;
    if (saved.provider !== undefined && saved.provider !== "groq") {
      settings.enableGroq = PROVIDERS.has(saved.provider) && saved.enabledProvider === saved.provider;
    }
    for (const id of PROVIDERS.keys()) {
      const model = saved.providerModels?.[id];
      if (validModel(model)) settings.providerModels[id] = model.trim();
    }
    settings.model = validModel(saved.model) ? saved.model.trim() : PROVIDERS.get(settings.provider).model;
    // Validate any stored rules before falling back to the vault-wide default.
    // Explicit modes from earlier installs always take precedence.
    settings.folderScope = saved.folderScope === "all" ? "all" : "include";
    let legacyExclusionsChecked = false;
    try {
      settings.localFolders = checkedFolderList(saved.localFolders);
      settings.excludeFolders = checkedFolderList(saved.excludeFolders);
      legacyExclusionsChecked = true;
      settings.includeFolders = checkedFolderList(saved.includeFolders);
      if (saved.folderScope === undefined) {
        // An old exclusion within an included tree cannot be represented by a single include rule.
        // Set aside that tree until the user can review their scope.
        const includes = settings.includeFolders;
        if (!includes.length) settings.folderScope = DEFAULT_SETTINGS.folderScope;
        settings.includeFolders = includes.filter(folder => !settings.excludeFolders.some(excluded => {
          if (folder === "/" || excluded === "/") return folder === excluded;
          return folder === excluded || folderContainsPath(folder, excluded) || folderContainsPath(excluded, folder);
        }));
        this.folderScopeNeedsReview = settings.includeFolders.length !== includes.length;
      }
    } catch (error) {
      // Fail closed if even one privacy rule cannot be parsed.
      settings.enableGroq = false;
      // Keep invalid raw rules visible and block analysis until explicitly fixed.
      this.settingsValidationError = `${error.message} Fix folder settings before analyzing.`;
      settings.includeFolders = Array.isArray(saved.includeFolders) ? saved.includeFolders.filter(value => typeof value === "string") : typeof saved.includeFolders === "string" ? saved.includeFolders.split(/\r?\n/) : [];
      settings.excludeFolders = Array.isArray(saved.excludeFolders) ? saved.excludeFolders.filter(value => typeof value === "string") : typeof saved.excludeFolders === "string" ? saved.excludeFolders.split(/\r?\n/) : [];
      if (!legacyExclusionsChecked && saved.folderScope !== "include") {
        settings.folderScope = "include";
        settings.includeFolders = [];
      }
      if (saved.folderScope === undefined && (!legacyExclusionsChecked || settings.excludeFolders.some(value => value.trim()))) settings.includeFolders = [];
    }
    try {
      settings.outputFolder = saved.outputFolder === undefined ? DEFAULT_SETTINGS.outputFolder : vaultPath(saved.outputFolder);
      if (settings.outputFolder === ".obsidian" || settings.outputFolder.startsWith(".obsidian/") || settings.outputFolder === ".trash" || settings.outputFolder.startsWith(".trash/")) throw new Error("Choose an output folder outside Obsidian configuration and trash.");
    } catch (error) {
      this.settingsValidationError = `${error.message} Fix folder settings before analyzing.`;
      settings.outputFolder = saved.outputFolder;
    }
    settings.hiddenChartSeries = Array.isArray(saved.hiddenChartSeries)
      ? Array.from(new Set(saved.hiddenChartSeries.filter(value => SCORE_FIELDS.includes(value))))
      : [...DEFAULT_HIDDEN_CHART_SERIES];
    return settings;
  }

  validateRecords(saved) {
    const records = {};
    if (!isObject(saved)) return records;
    for (const [key, record] of Object.entries(saved)) {
      if (!isObject(record) || !validDate(record.date) || !validDate(dateFromKey(key)) || !["complete", "insufficient"].includes(record.status)) continue;
      if (record.date !== dateFromKey(key) || key.startsWith("created:") && ![HISTORICAL_DATE_BASIS, CURRENT_DATE_BASIS].includes(record.dateBasis) || key.startsWith("detected:") && record.dateBasis !== CURRENT_DATE_BASIS || key.startsWith("legacy:") && record.dateBasis !== LEGACY_DATE_BASIS) continue;
      if (record.sourcePaths !== undefined && (!Array.isArray(record.sourcePaths) || record.sourcePaths.some(path => typeof path !== "string"))) record.sourcePathsInvalid = true;
      if (record.sourcePaths !== undefined) record.sourcePaths = Array.isArray(record.sourcePaths) ? record.sourcePaths.filter(path => typeof path === "string") : [];
      if (record.emotions !== undefined) record.emotions = Array.isArray(record.emotions) ? record.emotions.filter(value => typeof value === "string").slice(0, 6) : [];
      if (record.drivers !== undefined) record.drivers = Array.isArray(record.drivers) ? record.drivers.filter(value => typeof value === "string").slice(0, 4) : [];
      for (const field of ["summary", "confidenceReason", "model", "contentHash", "analysisSource"]) if (record[field] !== undefined && typeof record[field] !== "string") delete record[field];
      const limit = record.scoreScale === SCORE_MAX ? SCORE_MAX : 5;
      for (const field of SCORE_FIELDS) if (!Number.isInteger(record[field]) || record[field] < 1 || record[field] > limit) record[field] = null;
      // Preserve unknown historical sidecars in saved records without running them.
      Object.assign(record, exemptUnscorableAssessment(record));
      records[key] = record;
    }
    return records;
  }

  validateRuntime(saved) {
    const runtime = isObject(saved) ? { ...saved } : {};
    const lastRange = runtime.lastDashboardRange;
    if (isObject(lastRange) && isObject(lastRange.custom) && validDate(lastRange.custom.start) && validDate(lastRange.custom.end) && lastRange.custom.start <= lastRange.custom.end) {
      runtime.lastDashboardRange = { custom: { start: lastRange.custom.start, end: lastRange.custom.end } };
    } else if (isObject(lastRange) && DASHBOARD_RANGE_DAYS.includes(lastRange.days)) {
      runtime.lastDashboardRange = { days: lastRange.days };
    } else delete runtime.lastDashboardRange;
    runtime.pendingDates = isObject(runtime.pendingDates) ? Object.fromEntries(Object.entries(runtime.pendingDates).filter(([key, value]) => validDate(dateFromKey(key)) && isObject(value) && Number.isFinite(Date.parse(value.retryAt))).map(([key, value]) => [key, { kind: ["source", "storage", "output", "paused", "configuration", "authentication", "rate-limit", "request", "service", "connection"].includes(value.kind) ? value.kind : "storage", attempts: Math.max(1, Math.min(10, Math.round(Number(value.attempts) || 1))), retryAt: new Date(Date.parse(value.retryAt)).toISOString(), legacySources: value.legacySources === true }])) : {};
    runtime.pendingWrites = isObject(runtime.pendingWrites) ? Object.fromEntries(Object.entries(runtime.pendingWrites).filter(([key, value]) => validDate(dateFromKey(key)) && isObject(value) && value.version === 1 && this.validateRecords({ [key]: value.record })[key] && typeof value.outputFolder === "string" && (value.expectedHash === null || typeof value.expectedHash === "string" && /^[a-f0-9]{64}$/.test(value.expectedHash)))) : {};
    runtime.monthlyExportConflicts = isObject(runtime.monthlyExportConflicts) ? Object.fromEntries(Object.entries(runtime.monthlyExportConflicts).filter(([path, value]) => typeof path === "string" && /^\S.*\/Months\/\d{4}-(?:0[1-9]|1[0-2])\.md$/.test(path) && typeof value === "string" && /^[a-f0-9]{64}$/.test(value))) : {};
    if (!isObject(runtime.lastGroqIssue) || typeof runtime.lastGroqIssue.message !== "string") delete runtime.lastGroqIssue;
    return runtime;
  }

  async syncExemptEntryNotes() {
    // Reuse the existing checkpointed, conflict-aware writer. Never touch source notes.
    for (const key of this.exemptEntryKeys || []) {
      const record = this.records[key];
      if (!record || record.status !== "insufficient") continue;
      try {
        const assertCurrent = this.analysisGuard();
        const pending = await this.prepareRecord(key, record, assertCurrent);
        await this.commitPreparedRecord(key, pending, assertCurrent);
      } catch (error) {
        if (error.code === "analysis_cancelled") throw error;
        console.warn("Automatic Mood History: could not refresh an exempt generated entry.", error);
      }
    }
    this.exemptEntryKeys = [];
  }

  async savePluginData({ commit, commits = commit ? [commit] : [], restored, resetAt } = {}) {
    const task = (this.storageQueue || Promise.resolve()).then(async () => {
      if (this.unloaded) this.cancelAnalysis();
      if (this.storageReadFailed) throw new Error("Plugin storage could not be read; reload after restoring storage access.");
      const settings = Object.assign({}, this.settings);
      delete settings.apiKeyEnvironmentVariable;
      // An older plugin must never interpret consent to a different host as Groq consent.
      settings.enabledProvider = settings.enableGroq ? this.providerId : null;
      settings.enableGroq = settings.enableGroq && this.providerId === "groq";
      const snapshot = JSON.parse(JSON.stringify({ settings, records: this.records, runtime: this.runtime }));
      if (resetAt) {
        snapshot.records = {};
        Object.assign(snapshot.runtime, { pendingDates: {}, pendingWrites: {}, historyResetAt: resetAt });
      }
      if (restored) Object.assign(snapshot.records, JSON.parse(JSON.stringify(restored)));
      for (const commit of commits) {
        snapshot.records[commit.key] = commit.record;
        delete snapshot.runtime.pendingWrites?.[commit.key];
        if (!(this.settings.enableGroq && !commit.record.localOnly && commit.record.analysisSource === "morning-pages-fallback" &&
          !["source", "storage"].includes(snapshot.runtime.pendingDates?.[commit.key]?.kind))) delete snapshot.runtime.pendingDates?.[commit.key];
      }
      await this.saveData(snapshot);
      if (resetAt) {
        this.records = {};
        Object.assign(this.runtime, { pendingDates: {}, pendingWrites: {}, historyResetAt: resetAt });
      }
      for (const commit of commits) this.publishCommittedRecord(commit.key, commit.record);
      if (restored) Object.assign(this.records, restored);
    });
    this.storageQueue = task.catch(() => {});
    return task;
  }

  publishCommittedRecord(key, record) {
    this.records[key] = record;
    delete this.runtime.pendingWrites?.[key];
    if (!(this.settings.enableGroq && !record.localOnly && record.analysisSource === "morning-pages-fallback" &&
      !["source", "storage"].includes(this.runtime.pendingDates?.[key]?.kind))) delete this.runtime.pendingDates?.[key];
  }

  async commitPreparedRecord(key, pending, assertCurrent = this.analysisGuard()) {
    assertCurrent();
    if (pending.outputFolder !== this.outputFolder) throw new Error("Restore the pending entry's output folder before recovering it.");
    const mode = pending.entryOutput || "daily";
    if (mode !== this.entryOutput) throw new Error("Restore the pending result's Markdown output mode before recovering it.");
    await this.savePluginData();
    assertCurrent();
    if (mode === "daily") await this.writeEntryNote(pending.record, { pending, key, assertCurrent });
    if (mode === "monthly") {
      const month = pending.record.date.slice(0, 7);
      try {
        await this.writeMonthlyNote(month, { ...this.records, [key]: pending.record }, assertCurrent);
      } catch (error) {
        if (error.code !== "monthly_export_edited") throw error;
        this.runtime.monthlyExportConflicts ||= {};
        this.runtime.monthlyExportConflicts[this.monthlyPath(month)] = error.currentHash;
      }
    }
    assertCurrent();
    await this.savePluginData({ commit: { key, record: pending.record } });
    // Also supports adapters that wrap savePluginData for instrumentation.
    this.publishCommittedRecord(key, pending.record);
    return true;
  }

  async prepareRecord(key, record, assertCurrent) {
    assertCurrent();
    // Keep the committed object intact until the journaled commit succeeds.
    record = { ...record };
    const mode = this.entryOutput;
    const path = mode === "daily" ? await this.resolveEntryPath(record) : null;
    const file = path ? this.app?.vault?.getAbstractFileByPath?.(path) : null;
    const content = file instanceof TFile ? await this.app.vault.cachedRead(file) : null;
    assertCurrent();
    if (path) record.entryPath = path;
    // Preserve edits and orphaned files, including those made before this
    // operation began. Only replace the exact old or projected generated text.
    const prior = this.records[key];
    const normalized = content?.replace(/\r\n/g, "\n");
    const known = content !== null && (normalized === buildEntryMarkdown(record) || prior && normalized === buildEntryMarkdown(prior));
    const pending = { version: 1, entryOutput: mode, outputFolder: this.outputFolder, record, expectedHash: known ? sha256(content) : null };
    this.runtime.pendingWrites ||= {};
    this.runtime.pendingWrites[key] = pending;
    return pending;
  }

  async recoverPendingWrites(options = {}) {
    // Cloud sync can deliver monthly exports after startup. Restore them before
    // replaying the journal, otherwise each single-day export loses its siblings.
    if (this.entryOutput === "monthly" && Object.keys(this.runtime.pendingWrites || {}).length) {
      await this.restoreMonthlyHistory({ automatic: true });
      const task = (this.analysisQueue || Promise.resolve()).then(async () => {
        const assertCurrent = this.analysisGuard();
        const months = new Map();
        for (const [key, pending] of Object.entries(this.runtime.pendingWrites || {})) {
          if (pending.entryOutput !== "monthly" || pending.outputFolder !== this.outputFolder) continue;
          if (options.background && Date.parse(this.runtime.pendingDates?.[key]?.retryAt) > Date.now()) continue;
          const month = pending.record.date.slice(0, 7);
          if (!months.has(month)) months.set(month, []);
          months.get(month).push({ key, record: pending.record });
        }
        if (months.size) await this.savePluginData();
        const completed = [];
        for (const [month, commits] of months) {
          assertCurrent();
          try {
            await this.writeMonthlyNote(month, { ...this.records, ...Object.fromEntries(commits.map(c => [c.key, c.record])) }, assertCurrent);
            assertCurrent();
            completed.push(...commits);
          } catch (error) {
            if (error.code === "analysis_cancelled") throw error;
            if (error.code === "monthly_export_edited") {
              // The computed results are durable in the journal. Publish them
              // to JSON while leaving the user's edited Markdown untouched.
              completed.push(...commits);
              this.runtime.monthlyExportConflicts ||= {};
              this.runtime.monthlyExportConflicts[this.monthlyPath(month)] = error.currentHash;
            } else {
              for (const { key, record } of commits) this.markDatePending(record.date, { recordKey: key }, "storage");
            }
          }
          // Let Obsidian paint and process input between monthly transactions.
          await new Promise(resolve => setTimeout(resolve, 0));
        }
        if (months.size) await this.savePluginData({ commits: completed });
      });
      this.analysisQueue = task.catch(() => {});
      await task;
      this.refreshRenderers();
      return;
    }
    for (const key of Object.keys(this.runtime.pendingWrites || {})) {
      if (this.unloaded) break;
      await this.analyzeDate(this.runtime.pendingWrites[key].record.date, { recoveryOnly: true, recordKey: key });
    }
  }

  registerSourceEvents() {
    if (this.unloaded) return;
    this.registerEvent(this.app.vault.on("create", (file) => this.handleSourceEvent(file)));
    this.registerEvent(this.app.vault.on("modify", (file) => this.handleSourceEvent(file)));
    this.registerEvent(this.app.vault.on("delete", (file) => this.handleSourceEvent(file)));
    this.registerEvent(this.app.vault.on("rename", (file, oldPath) => {
      if (this.unloaded || !this.settings.autoAnalyze || !(file instanceof TFile)) return;
      const affectedDates = new Set([
        this.getCreationDateForFile(file, oldPath),
        this.getCreationDateForFile(file)
      ].filter(Boolean));
      for (const date of affectedDates) this.scheduleDate(date);
    }));
  }

  get outputFolder() {
    const path = vaultPath(this.settings.outputFolder);
    if (path === ".obsidian" || path.startsWith(".obsidian/") || path === ".trash" || path.startsWith(".trash/")) throw new Error("Output must be outside configuration and trash.");
    return path;
  }

  get dashboardPath() {
    return `${this.outputFolder}/Mood History.md`;
  }

  get entriesFolder() {
    return `${this.outputFolder}/Entries`;
  }

  get entryOutput() {
    return ["daily", "monthly", "none"].includes(this.settings.entryOutput) ? this.settings.entryOutput : DEFAULT_SETTINGS.entryOutput;
  }

  monthlyPath(month) {
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw new Error("Invalid export month.");
    return this.assertOutputPath(`${this.outputFolder}/Months/${month}.md`);
  }

  async restoreMonthlyHistory({ automatic = false } = {}) {
    const assertCurrent = this.analysisGuard();
    const task = (this.analysisQueue || Promise.resolve()).then(async () => {
      assertCurrent();
      const folder = `${this.outputFolder}/Months/`;
      const restored = {};
      const identities = new Set(Object.values(this.records).map(record => this.historyIdentity(record)));
      let skippedMonths = 0;
      for (const file of this.app.vault.getMarkdownFiles()) {
        if (!file.path.startsWith(folder)) continue;
        const month = file.path.slice(folder.length).match(/^(\d{4}-(?:0[1-9]|1[0-2]))\.md$/)?.[1];
        if (!month) continue;
        let saved;
        try { saved = readMonthlyRecords(await this.app.vault.cachedRead(file), month); } catch { /* Try unreadable files again on a manual restore. */ }
        assertCurrent();
        if (!saved) { skippedMonths++; continue; }
        for (const [key, record] of Object.entries(this.validateRecords(saved))) {
          if (!record.date.startsWith(month + "-")) continue;
          if (automatic && this.runtime.historyResetAt &&
              !(Date.parse(record.analyzedAt) > Date.parse(this.runtime.historyResetAt))) continue;
          record.dateBasis ||= LEGACY_DATE_BASIS;
          const identity = this.historyIdentity(record);
          if (identities.has(identity)) continue;
          const prefix = HISTORY_KEY_PREFIXES.get(record.dateBasis);
          if (!prefix) continue;
          const target = this.records[key] || restored[key] ? `${prefix}:${record.date}` : key;
          if (this.records[target] || restored[target]) continue;
          if (record.entryPath) {
            try { record.entryPath = this.assertOutputPath(record.entryPath, true); } catch { delete record.entryPath; }
          }
          if (record.sourcePaths) record.sourcePaths = record.sourcePaths.filter(source => {
            try { return vaultPath(source) === source && /\.md$/i.test(source); } catch { return false; }
          });
          restored[target] = record;
          identities.add(identity);
        }
      }
      const count = Object.keys(restored).length;
      if (count) {
        await this.savePluginData({ restored });
        this.refreshRenderers();
      }
      return { count, skippedMonths };
    });
    this.analysisQueue = task.catch(() => {});
    return task;
  }

  historyIdentity(record) {
    return `${record.dateBasis || LEGACY_DATE_BASIS}:${record.date}`;
  }

  async restoreMonthlyHistoryWithNotice() {
    try {
      const { count, skippedMonths } = await this.restoreMonthlyHistory();
      const message = count ? `Restored ${count} saved mood records from monthly notes.` : "No missing records found in monthly notes.";
      new Notice(`Automatic Mood History: ${message}${skippedMonths ? ` Could not read recovery data in ${skippedMonths} monthly notes.` : ""}`);
    } catch (error) {
      if (!this.unloaded) new Notice(error.code === "analysis_cancelled"
        ? "Automatic Mood History: restore unavailable. Check storage and folder settings, then retry."
        : "Automatic Mood History: could not save restored history. Check vault storage, then retry.");
    }
  }

  async writeMonthlyNote(month, records = this.records, assertCurrent = this.analysisGuard()) {
    assertCurrent();
    const path = this.monthlyPath(month);
    const next = buildMonthlyMarkdown(month, records);
    const vault = this.app.vault;
    await this.ensureFolder(`${this.outputFolder}/Months`);
    assertCurrent();
    const file = vault.getAbstractFileByPath(path);
    if (file instanceof TFile) {
      const original = await vault.cachedRead(file);
      assertCurrent();
      const normalized = original.replace(/\r\n/g, "\n");
      if (normalized === next) {
        delete this.runtime.monthlyExportConflicts?.[path];
        return;
      }
      const saved = readMonthlyRecords(normalized, month);
      const conflict = () => {
        const error = new Error("Monthly note needs review. The original was preserved.");
        error.code = "monthly_export_edited";
        error.currentHash = sha256(normalized);
        return error;
      };
      if (!saved) throw conflict();
      const byIdentity = new Map(Object.values(records).filter(record => record.date.startsWith(month + "-"))
        .map(record => [this.historyIdentity(record), record]));
      for (const [key, record] of Object.entries(saved)) {
        if (!isObject(record) || !validDate(record.date) || record.date !== dateFromKey(key) ||
            !record.date.startsWith(month + "-") || !["complete", "insufficient"].includes(record.status)) throw conflict();
        const live = byIdentity.get(this.historyIdentity(record));
        if (!live) {
          const error = conflict();
          error.message = "Monthly export contains missing history. Restore history from monthly notes before refreshing.";
          throw error;
        }
        const savedTime = Date.parse(record.analyzedAt);
        if (Number.isFinite(savedTime) && !(Date.parse(live.analyzedAt) >= savedTime)) throw conflict();
      }
      // Compare with the embedded snapshot, which describes the file when it was generated.
      // The live records can legitimately have newer scores, source paths, or cache metadata.
      if (normalized !== buildMonthlyMarkdown(month, saved) &&
          normalized !== buildMonthlyMarkdown(month, saved, { originalScale: true })) {
        const folder = `${this.outputFolder}/Preserved monthly notes`;
        const backupPath = `${folder}/${month} (${sha256(original)}).md`;
        await this.ensureFolder(folder);
        assertCurrent();
        let backup = vault.getAbstractFileByPath(backupPath);
        if (!backup) backup = await vault.create(backupPath, original);
        if (!(backup instanceof TFile) || await vault.cachedRead(backup) !== original)
          throw new Error("Could not verify the preserved monthly note. The original was kept.");
        new Notice(`Automatic Mood History: saved the previous ${month} note in Preserved monthly notes.`);
      }
      assertCurrent();
      await vault.process(file, current => {
        assertCurrent();
        if (current !== original && current !== next) throw new Error("Monthly note changed during refresh. Retry the export.");
        return next;
      });
    } else {
      await this.app.vault.create(path, next);
    }
    this.runtime.monthlyExportHashes ||= {};
    this.runtime.monthlyExportHashes[path] = sha256(next);
    delete this.runtime.monthlyExportConflicts?.[path];
  }

  async exportMonthlyHistory({ reconcile = false } = {}) {
    const assertCurrent = this.analysisGuard();
    const task = (this.analysisQueue || Promise.resolve()).then(async () => {
      assertCurrent();
      if (this.entryOutput !== "monthly") throw new Error("Select monthly Markdown output first.");
      if (Object.keys(this.runtime.pendingWrites || {}).length) {
        if (reconcile) return;
        throw new Error("Finish pending result recovery before exporting history.");
      }
      let completed = 0;
      const edited = [];
      const months = new Map();
      for (const [key, record] of Object.entries(this.records)) {
        const month = record.date.slice(0, 7);
        if (!months.has(month)) months.set(month, {});
        months.get(month)[key] = record;
      }
      for (const month of [...months.keys()].sort()) {
        try {
          await this.writeMonthlyNote(month, months.get(month), assertCurrent);
          completed++;
        } catch (error) {
          if (error.code !== "monthly_export_edited") throw error;
          const path = this.monthlyPath(month);
          (this.runtime.monthlyExportConflicts ||= {})[path] = error.currentHash;
          edited.push(month + " (" + error.message + ")");
        }
      }
      if (reconcile) return;
      await this.savePluginData();
      await this.ensureSupportFiles();
      this.refreshRenderers();
      const result = completed ? `Months up to date in ${this.settings.outputFolder}/Months: ${completed}.` : "No months exported.";
      if (edited.length) throw new Error(`${result} Monthly notes needing review: ${edited.join(", ")}.`);
      return completed ? result : "No saved history yet. Run Analyze changed notes now first.";
    });
    this.analysisQueue = task.catch(() => {});
    return task;
  }

  async exportDailyHistory() {
    const assertCurrent = this.analysisGuard();
    const task = (this.analysisQueue || Promise.resolve()).then(async () => {
      assertCurrent();
      if (this.entryOutput !== "daily") throw new Error("Select daily Markdown output first.");
      if (Object.keys(this.runtime.pendingWrites || {}).length) throw new Error("Finish pending result recovery before exporting history.");
      for (const [key, record] of Object.entries(this.records)) {
        const pending = await this.prepareRecord(key, record, assertCurrent);
        await this.commitPreparedRecord(key, pending, assertCurrent);
      }
      await this.savePluginData();
      await this.ensureSupportFiles();
      this.refreshRenderers();
    });
    this.analysisQueue = task.catch(() => {});
    return task;
  }

  isIncludedSourcePath(path) {
    if (this.settingsValidationError || this.settingsSaveFailed) return false;
    const normalizedPath = String(path || "").replace(/\\/g, "/").replace(/^\/+/, "");
    let includes, excludes;
    try { ({ includes, excludes } = this.sourceScope()); } catch { return false; }
    return this.settings.folderScope === "all"
      ? !excludes.some((folder) => folderContainsPath(folder, normalizedPath))
      : includes.some((folder) => folderContainsPath(folder, normalizedPath));
  }

  sourceScope() {
    const cached = this.cachedSourceScope;
    if (cached && cached.includeInput === this.settings.includeFolders && cached.excludeInput === this.settings.excludeFolders && cached.outputInput === this.settings.outputFolder && cached.epoch === (this.analysisEpoch || 0)) return cached;
    return this.cachedSourceScope = { includeInput: this.settings.includeFolders, excludeInput: this.settings.excludeFolders, outputInput: this.settings.outputFolder, epoch: this.analysisEpoch || 0,
      includes: checkedFolderList(this.settings.includeFolders), excludes: checkedFolderList(this.settings.excludeFolders), outputFolder: this.outputFolder };
  }

  async updateFolderFilter(key, value) {
    if (key !== "includeFolders" && key !== "excludeFolders") return;
    return this.updateSetting(key, value);
  }

  async updateSetting(key, value) {
    try {
      if (key === "provider" && !PROVIDERS.has(value)) throw new Error("Choose a supported API provider.");
      if (key === "model" && !validModel(value)) throw new Error("Enter a valid model ID.");
      if (key === "entryOutput") {
        if (!["daily", "monthly", "none"].includes(value)) throw new Error("Choose a valid Markdown output mode.");
        if (Object.keys(this.runtime.pendingWrites || {}).length) throw new Error("Finish pending result recovery before changing Markdown output.");
      }
      if (key === "folderScope" && !["include", "all"].includes(value)) throw new Error("Choose a valid analysis scope.");
      if (key === "numericDateOrder" && !NUMERIC_DATE_ORDERS.includes(value)) throw new Error("Choose a valid numeric date order.");
      if (key === "defaultRange" && value !== null && !DASHBOARD_RANGE_DAYS.includes(value)) throw new Error("Choose a valid dashboard range.");
      if (Object.hasOwn(DASHBOARD_CHOICES, key) && !Object.hasOwn(DASHBOARD_CHOICES[key], value)) throw new Error("Choose a listed chart preference.");
      if (Object.hasOwn(ANALYSIS_LIMITS, key)) {
        const [min, max] = ANALYSIS_LIMITS[key];
        if (!Number.isInteger(value) || value < min || value > max) throw new Error("Enter a whole number from " + min + " to " + max + ".");
      }
      if (["includeFolders", "excludeFolders", "localFolders"].includes(key)) value = checkedFolderList(value);
      if (key === "outputFolder") value = vaultPath(value);
    } catch (error) {
      new Notice(`Automatic Mood History: ${error.message} The previous source scope is still active.`, 9000);
      return false;
    }
    const switching = key === "provider" && this.providerId !== value;
    if (switching) {
      this.settings.providerModels = { ...this.settings.providerModels, [this.providerId]: this.settings.model };
      this.settings.enableGroq = false;
      this.settings.model = this.settings.providerModels[value] || PROVIDERS.get(value).model;
      delete this.runtime.lastGroqSuccessAt;
      delete this.runtime.lastGroqModel;
      delete this.runtime.lastGroqFailureAt;
    }
    this.settings[key] = value;
    if (switching || ["enableGroq", "model"].includes(key)) this.clearGroqPause();
    if (switching || key === "enableGroq" && !value) {
      for (const [date, pending] of Object.entries(this.runtime.pendingDates || {})) {
        if (!["source", "storage"].includes(pending.kind)) delete this.runtime.pendingDates[date];
      }
    }
    try {
      checkedFolderList(this.settings.includeFolders); checkedFolderList(this.settings.excludeFolders); checkedFolderList(this.settings.localFolders); void this.outputFolder;
      this.settingsValidationError = "";
      await this.savePluginData();
      this.settingsSaveFailed = false;
      this.refreshRenderers();
      return true;
    } catch {
      this.settingsSaveFailed = true;
      this.analysisEpoch = (this.analysisEpoch || 0) + 1;
      new Notice("Automatic Mood History: settings could not be saved. Analysis is paused; save settings again or reload after restoring storage access. Disabled consent remains disabled.", 9000);
      this.refreshRenderers();
      return false;
    }
  }

  getCreationDateForFile(file, path = file?.path) {
    if (this.settingsValidationError || this.settingsSaveFailed || this.storageReadFailed) return null;
    if (!(file instanceof TFile) || file.extension.toLowerCase() !== "md") return null;
    const normalizedPath = String(path || "").replace(/\\/g, "/").replace(/^\/+/, "");
    let outputFolder;
    try { outputFolder = this.sourceScope().outputFolder; } catch { return null; }
    if ((outputFolder && (normalizedPath === outputFolder || normalizedPath.startsWith(`${outputFolder}/`))) ||
      normalizedPath === ".trash" || normalizedPath.startsWith(".trash/") ||
      !this.isIncludedSourcePath(normalizedPath)) return null;

    const name = normalizedPath.split("/").pop().replace(/\.md$/i, "");
    const detected = this.detectFilenameDate(name);
    if (detected.date) return detected.date;
    if (detected.ambiguous) return null;

    const timestamp = file.stat?.ctime;
    if (!Number.isFinite(timestamp) || timestamp <= 0) return null;
    const createdAt = new Date(timestamp);
    if (Number.isNaN(createdAt.valueOf())) return null;
    const year = createdAt.getFullYear();
    const month = String(createdAt.getMonth() + 1).padStart(2, "0");
    const day = String(createdAt.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  detectFilenameDate(name) {
    // Filename parsing is independent of note contents. Reuse it across scans,
    // dashboard renders and unchanged-note events, including undated names.
    const dailyFormat = this.app.internalPlugins?.getPluginById?.("daily-notes")?.instance?.options?.format;
    const key = JSON.stringify([name, dailyFormat, this.settings.numericDateOrder, typeof moment?.locale === "function" ? moment.locale() : ""]);
    this.filenameDateCache ||= new Map();
    if (this.filenameDateCache.has(key)) return this.filenameDateCache.get(key);
    const result = this.parseFilenameDate(name);
    if (this.filenameDateCache.size >= 20000) this.filenameDateCache.delete(this.filenameDateCache.keys().next().value);
    this.filenameDateCache.set(key, result);
    return result;
  }

  parseFilenameDate(name) {
    const dailyFormat = this.app.internalPlugins?.getPluginById?.("daily-notes")?.instance?.options?.format;
    const formats = [...new Set([dailyFormat, ...AUTO_DATE_FORMATS,
      "YYYY-M-D", "YYYY.M.D", "YYYY_M_D", "M-D-YYYY", "D-M-YYYY", "M.D.YYYY", "D.M.YYYY", "M_D_YYYY", "D_M_YYYY",
      "D MMM, YYYY", "D MMMM, YYYY", "Do MMM YYYY", "Do MMMM YYYY", "MMM Do, YYYY", "MMMM Do, YYYY", "MMM Do YYYY", "MMMM Do YYYY"
    ].filter(Boolean))];
    const order = this.settings.numericDateOrder;
    const parse = text => {
      const matches = new Set();
      const iso = (year, month, day) => `${year}-${String(Number(month)).padStart(2, "0")}-${String(Number(day)).padStart(2, "0")}`;
      const yearFirst = text.match(/^(\d{4})([-._])(\d{1,2})\2(\d{1,2})$/)
        || (order === "ymd" && text.match(/^(\d{2})([-._])(\d{1,2})\2(\d{1,2})$/));
      if (yearFirst) {
        const [year, , month, day] = yearFirst.slice(1);
        // Match Moment's default two-digit year window (1969–2068).
        const fullYear = year.length === 4 ? year : (Number(year) < 69 ? "20" : "19") + year;
        const date = iso(fullYear, month, day);
        if (validDate(date)) matches.add(date);
        return matches;
      }
      const numeric = text.match(/^(\d{1,2})([-._])(\d{1,2})\2(\d{4})$/);
      if (numeric) {
        const mdy = iso(numeric[4], numeric[1], numeric[3]);
        const dmy = iso(numeric[4], numeric[3], numeric[1]);
        for (const date of [mdy, dmy]) if (validDate(date)) matches.add(date);
        if (matches.size > 1 && ["mdy", "dmy"].includes(order)) return new Set([order === "mdy" ? mdy : dmy]);
        return matches;
      }
      if (typeof moment !== "function") return matches;
      for (const format of formats) {
        // Every built-in format requires a numeric year. Avoid dozens of
        // expensive failed parses for ordinary undated note titles. A user's
        // Daily Notes format can differ and must still be tried.
        if (format !== dailyFormat && !/\p{N}/u.test(text)) continue;
        const parsed = moment(text, format, true);
        if (parsed.isValid()) matches.add(parsed.format("YYYY-MM-DD"));
      }
      return matches;
    };
    const exact = parse(name);
    if (exact.size) return { date: exact.size === 1 ? [...exact][0] : null, ambiguous: exact.size > 1 };
    // Importers commonly add duplicate counters or a title to a dated name.
    // Extract complete tokens. Short years require the explicit year-first option.
    const candidates = new Set();
    const tokenName = name.replace(/_/g, " ");
    const tokenPatterns = [
      /(?:^|[^A-Za-z0-9])(\d{4}([-._])\d{1,2}\2\d{1,2})(?!\d)/g,
      /(?:^|[^A-Za-z0-9])(\d{1,2}([-._])\d{1,2}\2\d{4})(?!\d)/g,
      /(?:^|[^A-Za-z0-9])(\d{8})(?!\d)/g,
      /(?:^|[^A-Za-z0-9])(\d{1,2}(?:st|nd|rd|th)? [A-Za-z]+,? \d{4})(?!\d)/g,
      /(?:^|[^A-Za-z0-9])([A-Za-z]+ \d{1,2}(?:st|nd|rd|th)?,? \d{4})(?!\d)/g
    ];
    if (order === "ymd") tokenPatterns.push(/(?:^|[^A-Za-z0-9])(?<!\d{4}[-._])(\d{2}([-._])\d{1,2}\2\d{1,2})(?!\d)/g);
    for (const pattern of tokenPatterns) {
      for (const match of name.matchAll(pattern)) candidates.add(match[1]);
      for (const match of tokenName.matchAll(pattern)) candidates.add(match[1]);
    }
    const dates = new Set();
    for (const candidate of candidates) for (const date of parse(candidate)) dates.add(date);
    return { date: dates.size === 1 ? [...dates][0] : null, ambiguous: dates.size > 1 };
  }

  topicForFile(file) {
    const cache = this.app.metadataCache.getFileCache(file);
    const topic = cache?.frontmatter?.topic;
    return typeof topic === "string" ? topic.trim() : "";
  }

  buildDateIndex() {
    const index = new Map();
    const paths = new Map();
    for (const file of this.app.vault.getMarkdownFiles()) {
      const date = this.getCreationDateForFile(file);
      if (!date) continue;
      if (!index.has(date)) index.set(date, []);
      index.get(date).push(file);
      paths.set(file, file.path);
    }
    for (const files of index.values()) files.sort((a, b) => a.path.localeCompare(b.path));
    return { filesByDate: index, paths, assertCurrent: this.analysisGuard() };
  }

  getAllDates(index) {
    if (index) { index.assertCurrent(); return Array.from(index.filesByDate.keys()).sort(); }
    return Array.from(new Set(
      this.app.vault.getMarkdownFiles().map((file) => this.getCreationDateForFile(file)).filter(Boolean)
    )).sort();
  }

  filesForDate(date, index) {
    if (index) {
      index.assertCurrent();
      const files = index.filesByDate.get(date) || [];
      if (files.some(file => file.path !== index.paths.get(file) || this.app.vault.getAbstractFileByPath(file.path) !== file || this.getCreationDateForFile(file) !== date)) this.cancelAnalysis();
      return files;
    }
    return this.app.vault.getMarkdownFiles()
      .filter((file) => this.getCreationDateForFile(file) === date)
      .sort((a, b) => a.path.localeCompare(b.path));
  }

  async gatherDate(date, index) {
    return this.gatherFiles(date, this.filesForDate(date, index));
  }

  sourceRevision(date, index) {
    if (!this.app?.vault?.getMarkdownFiles) return null;
    const files = this.filesForDate(date, index);
    if (!files.length || files.some(file => !Number.isFinite(file.stat?.mtime) || !Number.isFinite(file.stat?.size))) return null;
    return sha256(JSON.stringify({ version: 1, pipeline: TEXT_PIPELINE_VERSION,
      settings: [this.settings.localFolders, this.settings.sampleLongNotes, this.settings.minimumCharacters, this.settings.maxCharactersPerDay, this.settings.enableGroq,
        this.settings.model, MORNING_PAGES_ANALYZER_VERSION, ...(this.providerId === "groq" ? [] : [this.providerId])],
      files: files.map(file => [file.path, file.stat.ctime, file.stat.mtime, file.stat.size, this.topicForFile(file)]) }));
  }

  async gatherLegacyDate(date, key = this.recordKey(date, true)) {
    const previous = this.records[key];
    const paths = Array.from(new Set(previous?.sourcePaths || []));
    if (!paths.length || previous.sourcePathsInvalid || previous.dateBasis !== LEGACY_DATE_BASIS) return null;
    const files = paths.map((path) => typeof path === "string" ? this.app.vault.getAbstractFileByPath(path) : null);
    // Never substitute unrelated creation-date notes or silently score a
    // partial set when a legacy record's original sources are unavailable.
    if (files.some((file) => !this.getCreationDateForFile(file))) return null;
    return this.gatherFiles(date, files.sort((a, b) => a.path.localeCompare(b.path)));
  }

  async gatherFiles(date, files) {
    const assertCurrent = this.analysisGuard();
    const sourceTexts = [];
    let hasComments = false;
    const topics = [];
    // Excluded notes must never be read or sent to a remote provider.
    const scopedFiles = files.filter((file) => this.getCreationDateForFile(file));
    const sourcePaths = scopedFiles.map((file) => file.path);
    const localRules = checkedFolderList(this.settings.localFolders);
    let localOnly = sourcePaths.some(path => localRules.some(folder => folderContainsPath(folder.toLowerCase(), path.toLowerCase())));
    const identities = scopedFiles.map(file => ({ file, ctime: file.stat?.ctime, mtime: file.stat?.mtime, size: file.stat?.size }));
    const assertSourcesCurrent = () => {
      assertCurrent();
      if (scopedFiles.some((file, index) => file.path !== sourcePaths[index] || !this.getCreationDateForFile(file) ||
        this.app.vault.getAbstractFileByPath && this.app.vault.getAbstractFileByPath(file.path) !== file ||
        ["ctime", "mtime", "size"].some(key => file.stat?.[key] !== identities[index][key]))) this.cancelAnalysis();
    };
    for (const file of scopedFiles) {
      assertSourcesCurrent();
      if (!this.getCreationDateForFile(file)) this.cancelAnalysis();
      let content;
      try { content = await this.app.vault.cachedRead(file); } catch {
        const error = new Error("A source note is not readable. Make cloud files available locally and check vault sync.");
        error.code = "source_read";
        throw error;
      }
      assertSourcesCurrent();
      hasComments ||= content.includes("%%") || content.includes("<!--");
      const properties = content.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[1];
      if (properties && /^\s*["']?mood-local-only["']?\s*:\s*["']?(true|yes|on|1)\b/im.test(properties)) localOnly = true;
      if (textForAnalysis(content).length > 0) sourceTexts.push(content);
      const topic = this.topicForFile(file);
      if (topic) topics.push(topic);
    }
    const coverage = {};
    const analysisText = boundedSourceText(sourceTexts, this.settings.maxCharactersPerDay, coverage, this.settings.sampleLongNotes);
    const coverageLabel = analysisText.length + " / " + coverage.available + " characters after filtering and deduplication" +
      (coverage.sampled ? " · sampled" : analysisText.length < coverage.available ? " · truncated" : "");
    assertSourcesCurrent();
    return {
      date,
      sourcePaths,
      analysisText, localOnly, coverageLabel, hasComments,
      topic: Array.from(new Set(topics)).join(" / "),
      assertCurrent: assertSourcesCurrent,
      contentHash: sha256(JSON.stringify({ sourcePaths, analysisText }))
    };
  }

  analysisFingerprint(gathered, dateBasis, enableGroq = this.settings.enableGroq) {
    const insufficient = gathered.analysisText.length < this.settings.minimumCharacters;
    return sha256(JSON.stringify({ version: 1, sourceHash: gathered.contentHash, dateBasis,
      textPipeline: TEXT_PIPELINE_VERSION, minimumCharacters: this.settings.minimumCharacters,
      maxCharactersPerDay: this.settings.maxCharactersPerDay, analyzer: insufficient ? "none" : enableGroq ? this.providerId : MORNING_PAGES_ANALYZER_VERSION,
      model: enableGroq && !insufficient ? this.settings.model : null,
      prompt: enableGroq && !insufficient ? GROQ_PROMPT_VERSION : null,
      topic: enableGroq || insufficient ? null : gathered.topic || "" }));
  }

  cancelAnalysis() {
    const error = new Error("Analysis cancelled because its settings or source scope changed.");
    error.code = "analysis_cancelled";
    throw error;
  }

  analysisGuard(options = {}) {
    // Compare values, not array identity: settings can change while awaiting
    // source reads or provider replies. Never retry with stale consent/scope.
    const signature = () => JSON.stringify([
      this.settings.folderScope, this.settings.includeFolders, this.settings.excludeFolders, this.settings.localFolders, this.settings.sampleLongNotes,
      this.settings.outputFolder, this.settings.entryOutput, this.settings.numericDateOrder, this.settings.provider, this.settings.enableGroq, this.settings.model,
      this.settings.minimumCharacters, this.settings.maxCharactersPerDay,
      ...(options.background ? [this.settings.autoAnalyze, this.settings.analyzeOnStartup] : [])
    ]);
    const initial = signature();
    const epoch = this.analysisEpoch || 0;
    return () => {
      if (this.unloaded || this.storageReadFailed || this.settingsValidationError || this.settingsSaveFailed || (this.analysisEpoch || 0) !== epoch || signature() !== initial ||
        options.background && !this.settings.autoAnalyze && !(options.startup && this.settings.analyzeOnStartup)) this.cancelAnalysis();
    };
  }

  fallbackRecords() {
    return Object.values(this.records || {}).filter((record) => !record.localOnly && ["complete", "insufficient"].includes(record.status) && ["local-fallback", "morning-pages-fallback"].includes(record.analysisSource) && record.dateBasis !== HISTORICAL_DATE_BASIS);
  }

  legacyRecords() {
    return Object.values(this.records || {}).filter((record) => record.dateBasis === LEGACY_DATE_BASIS);
  }

  recordKey(date, legacySources = false) {
    const basis = legacySources ? LEGACY_DATE_BASIS : CURRENT_DATE_BASIS;
    for (const key of [date, `${legacySources ? "legacy" : "detected"}:${date}`]) {
      const record = this.records?.[key];
      if (record && (record.dateBasis || LEGACY_DATE_BASIS) === basis) return key;
    }
    return this.records?.[date] ? `${legacySources ? "legacy" : "detected"}:${date}` : date;
  }

  getAnalysisTargets(options = {}) {
    const targets = new Map();
    if (!options.onlyFallbacks) {
      for (const date of this.getAllDates(options.dateIndex)) {
        const recordKey = this.recordKey(date);
        targets.set(recordKey, { date, recordKey, legacySources: false });
      }
    }
    if (this.settings.enableGroq && this.apiKey()) {
      const recordsToRetry = options.onlyFallbacks ? this.fallbackRecords() : this.legacyRecords();
      for (const record of recordsToRetry) {
        // Retain the original legacy source set and date even if a current
        // creation-date group happens to use the same date key.
        const legacySources = record.dateBasis === LEGACY_DATE_BASIS;
        const recordKey = this.recordKey(record.date, legacySources);
        targets.set(recordKey, { date: record.date, recordKey, legacySources });
      }
    }
    return Array.from(targets.values()).sort((a, b) => a.date.localeCompare(b.date));
  }

  handleSourceEvent(file) {
    if (this.unloaded || !this.settings.autoAnalyze || !(file instanceof TFile)) return;
    const date = this.getCreationDateForFile(file);
    if (date) {
      // A delivered event wins even if a sync provider preserves file stats.
      const record = this.records[this.recordKey(date)];
      if (record) delete record.sourceRevision;
      this.scheduleDate(date);
    }
  }

  scheduleDate(date) {
    if (this.unloaded || !this.settings.autoAnalyze) return;
    const existing = this.debounceTimers.get(date);
    if (existing) window.clearTimeout(existing);
    const timer = window.setTimeout(async () => {
      this.debounceTimers.delete(date);
      if (this.unloaded || !this.settings.autoAnalyze) return;
      try {
        await this.analyzeDate(date, { force: false, forceGroq: false, background: true });
      } catch (error) {
        console.error("Automatic Mood History failed to analyze a changed note", error);
        new Notice(`Automatic Mood History could not analyze ${date}: ${error.message}`);
      }
    }, this.settings.debounceMilliseconds);
    this.debounceTimers.set(date, timer);
  }

  apiKey() {
    const value = globalThis.process?.env?.[this.provider.env];
    if (typeof value === "string" && value.trim()) return value.trim();
    // A fixed secret ID prevents synced settings from selecting unrelated secrets.
    try {
      const secret = this.app?.secretStorage?.getSecret(`automatic-mood-history-${this.providerId}`);
      return typeof secret === "string" ? secret.trim() : "";
    } catch { return ""; }
  }

  setGroqKey(value) {
    if (this.unloaded) return false;
    const storage = this.app?.secretStorage;
    if (typeof storage?.setSecret !== "function") {
      new Notice(`Automatic Mood History: update to Obsidian 1.11.4 or newer to save a ${this.provider.name} key on this device. Local analysis remains available.`, 9000);
      return false;
    }
    try {
      storage.setSecret(`automatic-mood-history-${this.providerId}`, value.trim());
    } catch {
      new Notice(`Automatic Mood History: Obsidian could not save the ${this.provider.name} key. The key was not added to plugin settings.`, 9000);
      return false;
    }
    this.analysisEpoch = (this.analysisEpoch || 0) + 1;
    this.clearGroqPause();
    this.runtime.apiKeyDetected = Boolean(this.apiKey());
    this.refreshRenderers();
    return true;
  }

  async requestGroq(payload) {
    const id = this.providerId;
    let response;
    try {
      response = await requestUrl(providerRequest(id, this.apiKey(), payload));
    } catch {
      // Network failures use connection backoff.
      const error = new Error(`${this.provider.name} could not be reached.`);
      error.code = "connection";
      throw error;
    }
    let json;
    try { json = response.json; } catch { json = null; }
    if (response.status < 200 || response.status >= 300) {
      // Error bodies can include generated note text or account identifiers.
      // Keep provider status and safe error codes, never the response body.
      const code = String(json?.error?.code || "").replace(/[^a-z0-9_-]/gi, "").slice(0, 80);
      const error = new Error(`${this.provider.name} HTTP ${response.status}${code ? ` (${code})` : ""}.`);
      error.status = response.status;
      error.code = code || "http_error";
      const headers = Object.fromEntries(Object.entries(response.headers || {}).map(([key, value]) => [key.toLowerCase(), value]));
      const retryAfter = headers["retry-after"];
      const seconds = Number(retryAfter);
      const delay = Number.isFinite(seconds) ? seconds * 1000 : Date.parse(retryAfter) - Date.now();
      if (retryAfter && Number.isFinite(delay) && delay > 0) error.retryAfterMilliseconds = delay;
      throw error;
    }
    return providerResponse(id, json);
  }

  clearGroqPause() {
    this.groqBlockedUntil = 0;
    this.lastGroqError = "";
    this.runtime.lastGroqError = "";
    delete this.runtime.lastGroqIssue;
    delete this.runtime.nextGroqRetryAt;
  }

  recordGroqSuccess() {
    this.clearGroqPause();
    this.runtime.lastGroqSuccessAt = new Date().toISOString();
    this.runtime.lastGroqModel = this.settings.model;
  }

  recordGroqFailure(error) {
    const status = error.status;
    let kind = "connection";
    let message = `${this.provider.name} could not be reached.`;
    let delay = 60 * 1000;
    if (error.code === "missing_key") {
      kind = "configuration";
      message = `No ${this.provider.name} API key is available. Add a key in Automatic Mood History settings.`;
      delay = 5 * 60 * 1000;
    } else if (status === 401 || status === 403) {
      kind = "authentication";
      message = `${this.provider.name} rejected the API key or access (HTTP ${status}).`;
      delay = 5 * 60 * 1000;
    } else if (status === 429) {
      kind = "rate-limit";
      const retryDelay = error.retryAfterMilliseconds;
      if (retryDelay > 0 && Number.isFinite(new Date(Date.now() + retryDelay).getTime())) delay = retryDelay;
      message = `${this.provider.name} reached its rate limit (HTTP 429). Retry after the pause.`;
    } else if (status === 400 || status === 404 || status === 413) {
      kind = "request";
      message = `${this.provider.name} rejected this model or request (HTTP ${status}). Check the selected model.`;
      delay = 5 * 60 * 1000;
    } else if (status === 422) {
      kind = "output";
      message = `${this.provider.name} returned incomplete or invalid analysis.`;
    } else if (status >= 500) {
      kind = "service";
      message = `${this.provider.name} returned a service error (HTTP ${status}).`;
    }
    const retryAt = new Date(Date.now() + delay).toISOString();
    const issue = { kind, message, retryAt, provider: this.providerId };
    // Invalid output or a date-specific oversized request must not block other dates.
    this.groqBlockedUntil = ["output", "request"].includes(kind) && status !== 404 ? 0 : Date.parse(retryAt);
    this.lastGroqError = message;
    this.runtime.lastGroqError = message;
    this.runtime.lastGroqIssue = issue;
    if (this.groqBlockedUntil) this.runtime.nextGroqRetryAt = retryAt;
    else delete this.runtime.nextGroqRetryAt;
    this.runtime.lastGroqFailureAt = new Date().toISOString();
    return issue;
  }

  parseGroqAnalysis(response) {
    const choice = response?.choices?.[0];
    if (choice?.finish_reason === "length") {
      const error = new Error(`${this.provider.name} reached the completion limit before finishing the analysis.`);
      error.code = "completion_limit";
      throw error;
    }
    const raw = choice?.message?.content;
    if (typeof raw !== "string" || !raw.trim()) throw new Error(`${this.provider.name} returned no analysis content.`);
    if (raw.length > 100000) throw new Error(`${this.provider.name} returned an oversized analysis response.`);
    // Do not accept JSON in a reasoning section as a final answer.
    const finalText = raw.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();
    const start = finalText.indexOf("{");
    const end = finalText.lastIndexOf("}");
    if (start < 0 || end <= start) throw new Error(`${this.provider.name} returned no JSON object.`);
    let parsed;
    try { parsed = JSON.parse(finalText.slice(start, end + 1)); } catch {
      throw new Error(`${this.provider.name} returned malformed JSON.`);
    }
    if (!parsed || Array.isArray(parsed) || ANALYSIS_SCHEMA.required.some((key) => !Object.hasOwn(parsed, key))) {
      throw new Error(`${this.provider.name} omitted required analysis fields.`);
    }
    // An explicit abstention has no scores or valence to validate. Keep
    // only the final narratives and construct the canonical unscored record.
    if (typeof parsed.summary === "string" && parsed.summary.trim() &&
        typeof parsed.confidenceReason === "string" && parsed.confidenceReason.trim()) {
      const narrative = { summary: parsed.summary.trim(), confidenceReason: parsed.confidenceReason.trim() };
      if (hasNoEmotionalEvidence(narrative)) return exemptUnscorableAssessment(narrative);
    }
    for (const key of SCORE_FIELDS) {
      if (!Number.isInteger(parsed[key]) || parsed[key] < 1 || parsed[key] > SCORE_MAX) throw new Error(`${this.provider.name} returned an invalid score.`);
    }
    if (!Array.isArray(parsed.emotions) || !parsed.emotions.length ||
      parsed.emotions.length > 6 || parsed.emotions.some((value) => typeof value !== "string" || !/^[\p{L}][\p{L}\p{M} -]{0,47}$/u.test(value.trim())) ||
      !Array.isArray(parsed.drivers) || !parsed.drivers.length || parsed.drivers.length > 4 || parsed.drivers.some((value) => typeof value !== "string" || !value.trim()) ||
      typeof parsed.summary !== "string" || !parsed.summary.trim() ||
      typeof parsed.confidenceReason !== "string" || !parsed.confidenceReason.trim() ||
      !ANALYSIS_SCHEMA.properties.valence.enum.includes(parsed.valence) ||
      !ANALYSIS_SCHEMA.properties.confidence.enum.includes(parsed.confidence)) {
      throw new Error(`${this.provider.name} returned invalid analysis fields.`);
    }
    return exemptUnscorableAssessment(validateAnalysis(parsed));
  }

  groqPrompt(date, text) {
    return [
      `Entry date: ${date}`,
      "Analyze the emotional state expressed across the Markdown notes assigned to this date.",
      "Distinguish the author's emotions from emotions attributed to other people, quoted material, abstract analysis, hypotheticals, and negated feelings.",
      `Use the GoEmotions taxonomy as the preferred vocabulary for the author's evidenced emotions: ${GOEMOTIONS_LABELS.join(", ")}.`,
      "This taxonomy is a vocabulary guide, not a separate classifier. Analyze the entire context; do not assign feelings based on keywords or a topic's emotional connotations.",
      "Use neutral only for an evidenced neutral state. If no personal emotional evidence is assessable, explicitly state 'No assessable emotional evidence' in the summary or confidence reason.",
      "Do not diagnose mental illness. Score only evidence present in the writing.",
      "If no assessable emotional content exists, say so explicitly in the summary or confidence reason; these dates are exempt from scoring.",
      "Use the full 1–10 integer scale for each metric. Mood: 1–2 strongly negative, 3–4 negative, 5–6 mixed or neutral, 7–8 positive, 9–10 strongly positive.",
      "Energy: 1 depleted/inert through 10 highly activated. Negative agitation may have high intensity but is not automatically high healthy energy.",
      "Connection: 1 isolated/unseen through 10 deeply connected/supported.",
      "Intensity: 1 emotionally muted through 10 extremely forceful or emotionally charged.",
      "Keep the summary under 60 words and each driver under 24 words.",
      "",
      text
    ].join("\n");
  }

  async analyzeWithGroq(date, text, options = {}) {
    const request = (payload) => {
      if (this.unloaded || !this.settings.enableGroq) this.cancelAnalysis();
      options.assertCurrent?.();
      return this.requestGroq(payload);
    };
    if (!this.apiKey()) {
      const error = new Error(`No ${this.provider.name} API key is available. Add a key in Automatic Mood History settings.`);
      error.code = "missing_key";
      throw error;
    }
    if (!options.forceGroq && Date.now() < this.groqBlockedUntil) throw new Error(this.lastGroqError || `${this.provider.name} retry is temporarily paused.`);

    const schemaInstruction = `Return one JSON object matching this schema exactly: ${JSON.stringify(ANALYSIS_SCHEMA)}. Use distinct emotions. Output raw JSON only, with no Markdown fence, preface, or explanation.`;
    const base = {
      model: this.settings.model,
      messages: [
        {
          role: "system",
          content: `You are a precise journal sentiment analyst. Never infer a diagnosis. ${schemaInstruction}`
        },
        { role: "user", content: this.groqPrompt(date, text) }
      ],
      max_completion_tokens: 4096
    };
    if (this.providerId === "groq") base.temperature = 0.1;
    if (this.providerId === "groq" && /^openai\/gpt-oss-(20b|120b)$/.test(this.settings.model)) {
      base.reasoning_effort = "low";
      base.include_reasoning = false;
    }
    const attempts = [
      {
        name: "strict structured output",
        payload: {
          ...base,
          response_format: {
            type: "json_schema",
            json_schema: {
              name: "daily_mood_analysis",
              strict: true,
              schema: ANALYSIS_SCHEMA
            }
          }
        }
      },
      {
        name: "JSON object mode",
        payload: {
          ...base,
          response_format: { type: "json_object" }
        }
      },
      {
        name: "plain JSON fallback",
        payload: {
          ...base,
        }
      }
    ];

    const failures = [];
    let lastFailure;
    let retriedCompletionLimit = false;
    for (const attempt of attempts) {
      const format = attempt.payload.response_format?.type;
      if (this.providerId === "deepseek" && format === "json_schema") continue;
      if (this.providerId === "anthropic" && format === "json_object") continue;
      try {
        try {
          return this.parseGroqAnalysis(await request(attempt.payload));
        } catch (error) {
          if (error.code !== "completion_limit" || retriedCompletionLimit) throw error;
          retriedCompletionLimit = true;
          return this.parseGroqAnalysis(await request({ ...attempt.payload, max_completion_tokens: 8192 }));
        }
      } catch (error) {
        if (error.code === "analysis_cancelled") throw error;
        lastFailure = error;
        failures.push({ mode: attempt.name, status: error.status || 422, code: error.code || "invalid_output" });
        if (error.code === "connection" || error.status && ![400, 422].includes(error.status)) throw error;
      }
    }
    const error = new Error(`${this.provider.name} could not produce a complete valid analysis after structured-output retries.`);
    error.status = lastFailure?.status === 400 && lastFailure.code !== "json_validate_failed" ? 400 : 422;
    error.code = lastFailure?.code || "invalid_output";
    error.attempts = failures;
    throw error;
  }

  async analyzeDate(date, options = {}) {
    options = { ...options, recordKey: options.recordKey || this.recordKey(date, options.legacySources) };
    const assertQueuedCurrent = options.assertCurrent || this.analysisGuard(options);
    // Serialize scans, active-note commands, and debounced note events.
    const task = (this.analysisQueue || Promise.resolve()).then(async () => {
      const pending = this.runtime?.pendingDates?.[options.recordKey];
      const waiting = options.background && pending && Date.parse(pending.retryAt) > Date.now();
      const providerPending = pending && !["source", "storage"].includes(pending.kind);
      const providerDeferred = options.deferProvider || waiting && providerPending && this.settings.enableGroq;
      if (waiting && !providerPending) {
        if (options.runStats) options.runStats.pending += 1;
        return false;
      }
      try { assertQueuedCurrent(); return await this.analyzeDateNow(date, { ...options, providerDeferred }); } catch (error) {
        if (this.unloaded || error.code === "analysis_cancelled") {
          if (options.runStats) options.runStats.cancelled += 1;
          return false;
        }
        this.markDatePending(date, options, error.code === "source_read" ? "source" : "storage");
        if (options.runStats) { options.runStats.failures += 1; options.runStats.pending += 1; }
        try { await this.savePluginData(); } catch { /* Keep in memory until storage recovers. */ }
        this.refreshRenderers();
        return false;
      }
    });
    this.analysisQueue = task.catch(() => {});
    return task;
  }

  markDatePending(date, options = {}, kind = "output") {
    this.runtime ||= {};
    this.runtime.pendingDates ||= {};
    const key = options.recordKey || this.recordKey(date, options.legacySources);
    const attempts = Math.min(10, (this.runtime.pendingDates[key]?.attempts || 0) + 1);
    const retryAt = new Date(Math.max(Date.now() + Math.min(3600000, 60000 * 2 ** (attempts - 1)), this.groqBlockedUntil || 0)).toISOString();
    this.runtime.pendingDates[key] = { kind, attempts, retryAt, legacySources: Boolean(options.legacySources) };
  }

  async clearDatePending(date) {
    if (this.runtime?.pendingDates?.[date]) {
      delete this.runtime.pendingDates[date];
      await this.savePluginData();
    }
  }

  async runAutomaticRecovery() {
    if (this.unloaded || !this.settings.autoAnalyze || this.activeScan || this.checkingGroq || this.automaticRecoveryRunning) return;
    this.automaticRecoveryRunning = true;
    try {
      if (Object.entries(this.runtime.pendingWrites || {}).some(([key]) => !this.runtime.pendingDates?.[key] || Date.parse(this.runtime.pendingDates[key].retryAt) <= Date.now())) await this.recoverPendingWrites({ background: true });
      // Periodic reconciliation catches edits made while closed, missed events, and sync recovery.
      if (!this.lastAutomaticReconcileAt || Date.now() - this.lastAutomaticReconcileAt >= 300000) {
        this.lastAutomaticReconcileAt = Date.now();
        await this.analyzeAll({ background: true, silent: true });
      } else {
        let retries = 0;
        for (const [key, pending] of Object.entries(this.runtime.pendingDates || {})) {
          if (this.unloaded || !this.settings.autoAnalyze) break;
          if (Date.parse(pending.retryAt) <= Date.now() && !this.runtime.pendingWrites?.[key]) {
            await this.analyzeDate(dateFromKey(key), { background: true, legacySources: pending.legacySources, recordKey: key });
            if (++retries >= 5) break;
          }
        }
      }
    } catch { /* Retain pending work; next scheduled pass can recover storage/network errors. */ }
    finally { this.automaticRecoveryRunning = false; }
  }

  async analyzeDateNow(date, options = {}) {
    const assertCurrent = this.analysisGuard(options);
    assertCurrent();
    let key = options.recordKey || this.recordKey(date, options.legacySources);
    const prepared = this.runtime.pendingWrites?.[key];
    if (prepared) {
      await this.commitPreparedRecord(key, prepared, assertCurrent);
      this.refreshRenderers();
      return true;
    }
    if (options.recoveryOnly) return false;
    // A stale persisted queue or caller must not overwrite historical records.
    if (this.records[key]?.dateBasis === HISTORICAL_DATE_BASIS || key.startsWith("created:")) key = this.recordKey(date, options.legacySources);
    const previous = this.records[key];
    const sourceRevision = !options.legacySources ? this.sourceRevision(date, options.dateIndex) : null;
    const revisionAge = Date.now() - Date.parse(previous?.sourceRevisionCheckedAt);
    if (!options.force && !options.forceGroq && !options.onlyFallbacks && !this.runtime.pendingDates?.[key] &&
      sourceRevision && previous?.sourceRevision === sourceRevision &&
      revisionAge >= 0 && revisionAge < 86400000) {
      await this.clearDatePending(key);
      return false;
    }
    const recovering = Boolean(options.onlyFallbacks || options.legacySources);
    const dateBasis = options.legacySources ? LEGACY_DATE_BASIS : CURRENT_DATE_BASIS;
    const skipRecovery = (pending = false) => {
      if (options.runStats) {
        options.runStats.skipped += 1;
        if (pending) options.runStats.pending += 1;
      }
      return false;
    };
    if (recovering && (!this.settings.enableGroq || !this.apiKey() || options.providerDeferred || !options.forceGroq && Date.now() < this.groqBlockedUntil)) {
      const needsGroq = options.force || !previous || previous.status === "complete" && !PROVIDERS.has(previous.analysisSource);
      return skipRecovery(Boolean(this.settings.enableGroq && needsGroq && (!this.apiKey() || options.providerDeferred || !options.forceGroq && Date.now() < this.groqBlockedUntil)));
    }
    const gathered = options.legacySources ? await this.gatherLegacyDate(date, key) : await this.gatherDate(date, options.dateIndex);
    assertCurrent();
    const assertGatheredCurrent = () => { assertCurrent(); gathered?.assertCurrent?.(); };
    // A deleted/moved/excluded last source is not an empty source note.
    // Preserve history, matching scans which no longer discover this date.
    if (gathered && !gathered.sourcePaths.length) {
      await this.clearDatePending(key);
      return skipRecovery();
    }
    if (!gathered || recovering && gathered.analysisText.length < this.settings.minimumCharacters) {
      return skipRecovery(Boolean(recovering && this.settings.enableGroq && previous?.status === "complete" && !PROVIDERS.has(previous.analysisSource)));
    }
    if (recovering && gathered.localOnly) {
      await this.clearDatePending(key);
      return skipRecovery();
    }
    // An upgraded comment filter can change an otherwise unchanged day's hash.
    // Require a manual scan before replacing these historical cloud results.
    if (options.background && previous && !previous.textPipeline && gathered.hasComments &&
        previous.contentHash !== gathered.contentHash && !gathered.localOnly && this.settings.enableGroq) {
      if (!this.commentNotice) {
        this.commentNotice = true;
        new Notice("Some older days contain comments. Preview the filtered text, then run Analyze changed to refresh them.", 10000);
      }
      return skipRecovery();
    }
    const fingerprint = this.analysisFingerprint(gathered, dateBasis, this.settings.enableGroq && !gathered.localOnly);
    // Changing the default analyzer or disabling cloud analysis must not silently
    // replace an unchanged, previously saved score. Re-evaluate the current
    // local analyzer (and too-short inputs) when its settings change.
    const localSemanticsChanged = previous?.analysisFingerprint && previous.analysisFingerprint !== fingerprint && (
      previous.analysisSource === "none" ||
      !this.settings.enableGroq && previous.scoreScale === SCORE_MAX && previous.analysisSource === "morning-pages-fallback" &&
      previous.analysisFingerprint !== this.analysisFingerprint(gathered, dateBasis, true));
    const retryNonGroqResult = !gathered.localOnly && (options.force || options.forceGroq || options.onlyFallbacks || this.runtime.pendingDates?.[key]) && this.settings.enableGroq && (previous?.status === "complete" || previous?.analysisSource === "morning-pages-fallback") && !PROVIDERS.has(previous?.analysisSource) &&
      (dateBasis === LEGACY_DATE_BASIS || ["local", "local-fallback", "morning-pages-fallback"].includes(previous?.analysisSource)) &&
      !options.providerDeferred && (options.forceGroq || Date.now() >= this.groqBlockedUntil);
    if (!options.force && !retryNonGroqResult && !localSemanticsChanged && previous?.contentHash === gathered.contentHash) {
      if (previous.dateBasis === dateBasis) {
        if (sourceRevision) {
          previous.sourceRevision = sourceRevision;
          previous.sourceRevisionCheckedAt = new Date().toISOString();
        }
        if (!options.providerDeferred) await this.clearDatePending(key);
        return false;
      }
      const promoted = { ...previous, dateBasis };
      const pending = await this.prepareRecord(key, promoted, assertGatheredCurrent);
      await this.commitPreparedRecord(key, pending, assertGatheredCurrent);
      this.refreshRenderers();
      return true;
    }

    let record;
    if (gathered.analysisText.length < this.settings.minimumCharacters) {
      record = {
        date,
        status: "insufficient",
        analysisSource: "none",
        model: "none",
        moodScore: null,
        energyScore: null,
        connectionScore: null,
        intensityScore: null,
        valence: "unknown",
        emotions: [],
        summary: "Not enough written text to infer a mood reliably.",
        drivers: [],
        confidence: "none",
        confidenceReason: "Notes assigned to this date were empty or contained only non-text material."
      };
    } else {
      let analysis;
      let analysisSource;
      let model;
      let providerIssue;
      const canTryGroq = !gathered.localOnly && this.settings.enableGroq && !options.providerDeferred && (options.forceGroq || Date.now() >= this.groqBlockedUntil);
      if (canTryGroq) {
        try {
          analysis = await this.analyzeWithGroq(date, gathered.analysisText, { ...options, assertCurrent: assertGatheredCurrent });
          assertGatheredCurrent();
          analysisSource = this.providerId;
          model = this.settings.model;
          this.recordGroqSuccess();
        } catch (error) {
          if (error.code === "analysis_cancelled") throw error;
          assertGatheredCurrent();
          const issue = this.recordGroqFailure(error);
          this.markDatePending(date, options, issue.kind);
          if (options.runStats) {
            options.runStats.failures += 1;
            options.runStats.pending += 1;
          }
          // Provider failure is not new evidence. Preserve any unchanged saved
          // score, including older local engines, on automatic and manual retries.
          if (recovering || previous?.status === "complete" && previous.contentHash === gathered.contentHash) {
            await this.savePluginData();
            this.refreshRenderers();
            return false;
          }
          providerIssue = issue;
        }
      }
      if (!analysis) {
        if (!gathered.localOnly && this.settings.enableGroq && !providerIssue) {
          providerIssue = this.runtime.lastGroqIssue || { kind: "paused", provider: this.providerId, message: `${this.provider.name} retry is temporarily paused.` };
          if (!this.runtime.pendingDates?.[key]) this.markDatePending(date, options, "paused");
          if (options.runStats) options.runStats.pending += 1;
        }
        analysis = morningPagesSentiment(gathered.analysisText, gathered.topic);
        analysisSource = "morning-pages-fallback";
        model = MORNING_PAGES_ANALYZER_VERSION;
      }
      record = exemptUnscorableAssessment({
        date,
        status: "complete",
        analysisSource,
        model,
        ...analysis,
        ...(providerIssue ? { providerIssue } : {})
      });
    }

    Object.assign(record, {
      scoreScale: SCORE_MAX,
      dateBasis,
      recordIdentity: `v2:${dateBasis}:${date}`,
      analysisFingerprint: fingerprint,
      ...(sourceRevision ? { sourceRevision } : {}),
      ...(sourceRevision ? { sourceRevisionCheckedAt: new Date().toISOString() } : {}),
      contentHash: gathered.contentHash,
      sourcePaths: gathered.sourcePaths,
      textPipeline: TEXT_PIPELINE_VERSION,
      coverageLabel: gathered.coverageLabel,
      localOnly: Boolean(gathered.localOnly),
      analyzedAt: new Date().toISOString(),
      ...(previous?.entryPath ? { entryPath: previous.entryPath } : {})
    });
    assertGatheredCurrent();
    const pending = await this.prepareRecord(key, record, assertGatheredCurrent);
    await this.commitPreparedRecord(key, pending, assertGatheredCurrent);
    this.refreshRenderers();
    if (options.runStats) {
      options.runStats[record.status === "insufficient" ? "insufficient" : PROVIDERS.has(record.analysisSource) ? "groq" : record.analysisSource === "local" ? "local" : "fallback"] += 1;
    }
    return true;
  }

  async analyzeAll(options = {}) {
    if (this.unloaded) return;
    if (this.checkingGroq) {
      new Notice(`Automatic Mood History: wait for the ${this.provider.name} connection check to finish.`);
      return;
    }
    if (this.activeScan) {
      new Notice("Automatic Mood History: an analysis is already running.");
      return this.activeScan;
    }
    const task = this.analyzeAllNow(options);
    this.activeScan = task;
    this.refreshRenderers();
    try { return await task; } finally {
      this.activeScan = null;
      this.refreshRenderers();
    }
  }

  async analyzeAllNow(options) {
    if (options.resetHistory) {
      const assertCurrent = this.analysisGuard();
      const reset = (this.analysisQueue || Promise.resolve()).then(async () => {
        assertCurrent();
        await this.savePluginData({ resetAt: new Date().toISOString() });
        this.refreshRenderers();
      });
      this.analysisQueue = reset.catch(() => {});
      await reset;
      assertCurrent();
    }
    if (Object.keys(this.runtime.pendingWrites || {}).length) await this.recoverPendingWrites(options);
    if (options.background) this.lastAutomaticReconcileAt = Date.now();
    // An explicit retry bypasses an old pause once. A new rate limit pauses
    // the remaining dates in the same run instead of hammering the provider.
    if (options.forceGroq) this.clearGroqPause();
    const assertCurrent = this.analysisGuard(options);
    const runStats = { groq: 0, local: 0, fallback: 0, insufficient: 0, failures: 0, pending: 0, skipped: 0, cancelled: 0 };
    const dateIndex = this.app?.vault?.getMarkdownFiles ? this.buildDateIndex() : undefined;
    const dateOptions = { ...options, forceGroq: false, runStats, assertCurrent, dateIndex };
    const targets = this.getAnalysisTargets({ ...options, dateIndex });
    if (!options.silent && targets.length) new Notice(`Automatic Mood History: checking ${targets.length} history groups (${targets.filter((target) => target.legacySources).length} saved legacy sources)…`);
    let changed = 0;
    let providerRetries = 0;
    for (const [index, target] of targets.entries()) {
      try { assertCurrent(); } catch { runStats.cancelled += targets.length - index; break; }
      if (this.runtime.pendingWrites?.[target.recordKey]) { runStats.pending++; continue; }
      const pending = this.runtime.pendingDates?.[target.recordKey];
      const isProviderRetry = pending && !["source", "storage"].includes(pending.kind) && Date.parse(pending.retryAt) <= Date.now();
      const deferProvider = options.background && isProviderRetry && providerRetries >= 5;
      if (isProviderRetry && !deferProvider) providerRetries++;
      if (await this.analyzeDate(target.date, { ...dateOptions, deferProvider, legacySources: target.legacySources, recordKey: target.recordKey })) changed += 1;
      if (index % 20 === 19) await new Promise(resolve => setTimeout(resolve, 0));
    }
    try {
      assertCurrent();
      if (this.entryOutput === "monthly") await this.exportMonthlyHistory({ reconcile: true });
      assertCurrent();
      await this.ensureSupportFiles();
      assertCurrent();
      await this.savePluginData();
    } catch (error) { if (error.code !== "analysis_cancelled") throw error; }
    const suffix = runStats.pending ? ` ${runStats.pending} groups await recovery; available fallback scores are shown on the dashboard.` : runStats.groq ? ` ${runStats.groq} used ${this.provider.name}.` : "";
    const pendingFallbacks = this.fallbackRecords().length;
    const pending = this.settings.enableGroq && pendingFallbacks ? ` ${pendingFallbacks} saved fallback entries still await a successful ${this.provider.name} result.` : "";
    if (!options.silent && !this.unloaded && !targets.length && !options.onlyFallbacks &&
        !this.settingsValidationError && !this.settingsSaveFailed && !this.storageReadFailed) {
      const message = this.settings.folderScope === "include" && !this.settings.includeFolders?.length
        ? "Add a folder under Settings → Automatic Mood History → Include folders to start analysis."
        : "No eligible notes were found. Check Analysis scope in Settings.";
      new Notice("Automatic Mood History: " + message, 9000);
    } else if (!options.silent && !this.unloaded) new Notice(`Automatic Mood History: ${changed} history groups updated.${runStats.cancelled ? ` ${runStats.cancelled} groups cancelled; run again with your current settings.` : ""}${suffix}${pending}`, 9000);
    return { updated: changed, ...runStats, pendingFallbacks };
  }

  async checkGroqConnection() {
    if (this.unloaded) return false;
    if (!this.settings.enableGroq || !this.apiKey()) {
      new Notice(`Automatic Mood History: enable ${this.provider.name} analysis and add a ${this.provider.name} API key before checking the connection.`);
      return false;
    }
    if (this.activeScan || this.checkingGroq) {
      new Notice("Automatic Mood History: wait for the current analysis or connection check to finish.");
      return false;
    }
    this.checkingGroq = true;
    const assertCurrent = this.analysisGuard();
    const initialPause = this.groqBlockedUntil;
    this.refreshRenderers();
    new Notice(`Automatic Mood History: checking ${this.provider.name} with sample text…`);
    const task = (this.analysisQueue || Promise.resolve()).then(async () => {
      try {
      assertCurrent();
      if (this.groqBlockedUntil !== initialPause && Date.now() < this.groqBlockedUntil) this.cancelAnalysis();
      await this.analyzeWithGroq("2030-03-14", "This is a fictional connection-check sample. The writer feels calm, hopeful, and supported after a friendly conversation.", { forceGroq: true, assertCurrent });
      assertCurrent();
      this.recordGroqSuccess();
      new Notice(`Automatic Mood History: ${this.provider.name} connection works. No vault notes were sent.`);
      return true;
    } catch (error) {
      if (this.unloaded || error.code === "analysis_cancelled") return false;
      try { assertCurrent(); } catch { return false; }
      const issue = this.recordGroqFailure(error);
      new Notice(`Automatic Mood History: connection check failed. ${issue.message}`, 9000);
      return false;
    } finally {
      this.checkingGroq = false;
      if (!this.unloaded) {
        try { assertCurrent(); await this.savePluginData(); } catch { /* Cancellation/storage cannot keep the provider queue stuck. */ }
      }
      this.refreshRenderers();
    }
    });
    this.analysisQueue = task.catch(() => {});
    return task;
  }

  async retryAllWithGroq() {
    if (!this.settings.enableGroq || !this.apiKey()) {
      new Notice(`Automatic Mood History: enable ${this.provider.name} analysis and add a ${this.provider.name} API key before reanalyzing history.`);
      return;
    }
    await this.analyzeAll({ force: true, forceGroq: true });
  }

  async recoverFallbacksWithGroq() {
    if (!this.settings.enableGroq || !this.apiKey()) {
      new Notice(`Automatic Mood History: enable ${this.provider.name} analysis and add a ${this.provider.name} API key in settings before retrying fallbacks.`);
      return;
    }
    return this.analyzeAll({ onlyFallbacks: true, forceGroq: true });
  }

  groqStatus() {
    if (this.settingsValidationError || this.settingsSaveFailed || this.storageReadFailed) return { kind: "warning", text: this.settingsValidationError || "Analysis paused: restore plugin storage and save settings or reload." };
    const conflictCount = Object.keys(this.runtime.monthlyExportConflicts || {}).length;
    if (conflictCount) return { kind: "warning", text: `${conflictCount} monthly export(s) need review. Check for newer or unreadable recovery data before refreshing from saved history.` };
    const pendingCount = Object.keys(this.runtime.pendingDates || {}).length;
    if (pendingCount) return { kind: "warning", text: `${pendingCount} date groups await recovery. Available Morning Pages fallback scores are shown. ${this.settings.autoAnalyze ? "Automatic recovery is enabled with retry backoff." : "Automatic analysis is off; use Analyze changed to retry."} ${Object.values(this.runtime.pendingDates).some(p => p.kind === "source") ? "Some source notes are unreadable; make cloud files available locally and check vault sync." : ""}` };
    if (!this.settings.enableGroq) return { kind: "local", text: `MORNING PAGES FALLBACK · ${this.provider.name} is disabled. Analysis stays on this device.` };
    if (!this.apiKey()) return { kind: "warning", text: `${this.provider.name.toUpperCase()} KEY MISSING · Add a ${this.provider.name} API key in Automatic Mood History settings (Obsidian 1.11.4+), or set ${this.provider.env} on desktop.` };
    if (this.checkingGroq) return { kind: "ready", text: `CHECKING ${this.provider.name.toUpperCase()} · Sending fictional sample text.` };
    if (this.activeScan) return { kind: "ready", text: "ANALYZING · Notes are grouped by detected filename date or creation date." };
    const issue = this.runtime.lastGroqIssue;
    if (issue) {
      const remaining = Math.max(0, Math.ceil((this.groqBlockedUntil - Date.now()) / 1000));
      return { kind: "warning", text: `${issue.message}${remaining ? ` Retry pause: ${remaining}s; Morning Pages fallback is used for new or changed writing.` : ` Run Analyze changed to retry with ${this.provider.name}.`}` };
    }
    if (this.runtime.lastGroqSuccessAt && this.runtime.lastGroqModel === this.settings.model) {
      const pending = this.fallbackRecords().length;
      return { kind: "ready", text: `${this.provider.name.toUpperCase()} CONNECTED · ${this.settings.model} · Last valid response ${new Date(this.runtime.lastGroqSuccessAt).toLocaleString()}.${pending ? ` ${pending} saved fallback entries await reanalysis. Use Retry fallback entries.` : ""}` };
    }
    return { kind: "ready", text: `${this.provider.name.toUpperCase()} READY TO CHECK · ${this.settings.model} · Use Check ${this.provider.name} to test with sample text.` };
  }

  async ensureFolder(path) {
    const assertCurrent = this.analysisGuard();
    assertCurrent();
    const normalized = vaultPath(path);
    this.assertOutputPath(normalized);

    const folderExists = async (folderPath) => {
      const abstractFile = this.app.vault.getAbstractFileByPath(folderPath);
      if (abstractFile) {
        if (!(abstractFile instanceof TFolder)) {
          throw new Error(`Expected a folder at "${folderPath}".`);
        }
        return true;
      }

      // The adapter can see folders on disk before Obsidian's abstract-file
      // cache indexes them. Check it before creating folders during startup.
      const stat = await this.app.vault.adapter.stat(folderPath);
      if (!stat) return false;
      if (stat.type !== "folder") throw new Error(`Expected a folder at "${folderPath}".`);
      return true;
    };

    const parts = normalized.split("/");
    let current = "";
    for (const part of parts) {
      assertCurrent();
      current = current ? `${current}/${part}` : part;
      if (await folderExists(current)) continue;
      assertCurrent();
      try {
        await this.app.vault.createFolder(current);
      } catch (error) {
        // Another startup task may create the same directory between the
        // existence check and createFolder. Ignore only a confirmed folder.
        if (await folderExists(current)) continue;
        throw error;
      }
    }
  }

  async writeTextFile(path, content, overwrite = false) {
    this.analysisGuard()();
    this.assertOutputPath(path);
    const existing = this.app.vault.getAbstractFileByPath(path);
    if (existing instanceof TFile) {
      if (overwrite) await this.app.vault.modify(existing, content);
      return existing;
    }
    return this.app.vault.create(path, content);
  }

  async writeEntryNote(record, options = {}) {
    const assertCurrent = options.assertCurrent || this.analysisGuard();
    assertCurrent();
    if (this.entryOutput === "daily") await this.ensureFolder(this.entriesFolder);
    assertCurrent();
    let path = options.pending ? record.entryPath : await this.resolveEntryPath(record);
    this.assertOutputPath(path, true);
    const content = buildEntryMarkdown(record);
    let existing = this.app.vault.getAbstractFileByPath(path);
    if (options.pending && existing instanceof TFile) {
      const current = await this.app.vault.cachedRead(existing);
      assertCurrent();
      if (current === content) return;
      if (sha256(current) !== options.pending.expectedHash) {
        path = await this.unusedEntryPath(record);
        assertCurrent();
        record.entryPath = path;
        options.pending.expectedHash = null;
        await this.savePluginData();
        existing = null;
      }
    }
    assertCurrent();
    if (existing instanceof TFile) {
      await this.app.vault.process(existing, (current) => {
        assertCurrent();
        if (options.pending && current === content) return current;
        if (options.pending && sha256(current) !== options.pending.expectedHash) {
          throw new Error("Entry changed during recovery; existing text was preserved.");
        }
        if (!this.isOwnedEntryContent(current, record.date, record.dateBasis)) {
          throw new Error("Entry ownership changed before writing; existing text was preserved.");
        }
        return content;
      });
    } else {
      // create fails safely if another file appears at this path meanwhile.
      await this.app.vault.create(path, content);
    }
    record.entryPath = path;
  }

  async unusedEntryPath(record) {
    for (let suffix = 1; suffix <= 1000; suffix += 1) {
      const candidate = `${this.entriesFolder}/${record.date} (Recovered ${suffix}).md`;
      if (!this.app.vault.getAbstractFileByPath(candidate)) return candidate;
    }
    throw new Error("Could not find an unused entry path for recovery.");
  }

  async isOwnedEntry(file, date, dateBasis) {
    if (!(file instanceof TFile)) return false;
    const content = await this.app.vault.cachedRead(file);
    return this.isOwnedEntryContent(content, date, dateBasis);
  }

  isOwnedEntryContent(content, date, dateBasis) {
    const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
    if (!match) return false;
    const fields = new Set(match[1].split(/\r?\n/).map((line) => line.trim()));
    if (dateBasis && !(fields.has(`date_basis: ${JSON.stringify(dateBasis)}`) || dateBasis === LEGACY_DATE_BASIS && !Array.from(fields).some(field => field.startsWith("date_basis: ")))) return false;
    const hasPluginType = fields.has(`type: ${JSON.stringify("automatic-mood-entry")}`);
    const hasDate = fields.has(`date: ${JSON.stringify(date)}`);
    const hasOwnershipMarker = fields.has("automatic_mood_history: true");
    const isLegacyPluginEntry = hasPluginType && Array.from(fields).some((field) => field.startsWith("analysis_source: "));
    return hasDate && (hasOwnershipMarker || isLegacyPluginEntry);
  }

  async resolveEntryPath(record) {
    if (!validDate(record.date)) throw new Error("Entry date is invalid.");
    const defaultPath = `${this.entriesFolder}/${record.date}.md`;
    let storedPath = defaultPath;
    if (typeof record.entryPath === "string") {
      try { storedPath = this.assertOutputPath(record.entryPath, true); } catch { /* Never follow unsafe stored paths. */ }
    }
    const existing = this.app.vault.getAbstractFileByPath(storedPath);
    if (!existing || await this.isOwnedEntry(existing, record.date, record.dateBasis)) return storedPath;

    for (let suffix = 1; suffix <= 1000; suffix += 1) {
      const label = suffix === 1 ? "" : " " + suffix;
      const candidate = `${this.entriesFolder}/${record.date} (Automatic Mood History${label}).md`;
      const candidateFile = this.app.vault.getAbstractFileByPath(candidate);
      if (!candidateFile || await this.isOwnedEntry(candidateFile, record.date, record.dateBasis)) return candidate;
    }
    throw new Error(`Could not find a safe entry filename for ${record.date}.`);
  }

  assertOutputPath(value, entry = false) {
    const path = vaultPath(value);
    const folder = entry ? this.entriesFolder : this.outputFolder;
    if (!(path === folder && !entry || path.startsWith(`${folder}/`)) || entry && !/\.md$/i.test(path)) throw new Error("Write path is outside the configured history folder.");
    return path;
  }

  async ensureSupportFiles() {
    const assertCurrent = this.analysisGuard();
    assertCurrent();
    await this.ensureFolder(this.outputFolder);
    assertCurrent();
    if (this.entryOutput === "daily") await this.ensureFolder(this.entriesFolder);
    assertCurrent();
    const dashboard = `---\ntype: "mood-history-dashboard"\naliases:\n  - "Mood Tracker"\n---\n\n# Mood History\n\nThis dashboard groups eligible Markdown notes by their detected filename date, or by their local creation date when the name has no recognized date. The Analysis scope setting controls which notes are analyzed. Generated Mood History files and the Obsidian trash folder are excluded. Scores are text inferences, not diagnoses.\n\n\`\`\`automatic-mood-history\n\`\`\`\n\n## Optional Base view\n\n[[${this.outputFolder}/Mood History.base|Open the optional Base table]]\n\nThe complete history is shown above without horizontal scrolling. The separate native Base is available for custom table views.\n\n## How it works\n\n- [[${this.outputFolder}/Methodology|Methodology and scoring]]\n- Use the command **Automatic Mood History: Reanalyze all notes with selected provider** to retry cloud analysis or refresh every date group.\n`;
    const base = `filters:\n  and:\n    - file.inFolder("${this.entriesFolder}")\n    - type == "automatic-mood-entry"\nproperties:\n  mood:\n    displayName: Mood\n  energy:\n    displayName: Energy\n  connection:\n    displayName: Connection\n  intensity:\n    displayName: Intensity\n  score_scale:\n    displayName: Score scale\n  analysis_source:\n    displayName: Analyzer\nviews:\n  - type: table\n    name: Mood history\n    order:\n      - date\n      - mood\n      - energy\n      - connection\n      - intensity\n      - score_scale\n      - emotions\n      - confidence\n      - analysis_source\n      - source_notes\n`;
    const legacyScoreGuide = `- **Mood:** 1 strongly negative or severe distress; 3 mixed or neutral; 5 strongly positive.\n- **Energy:** 1 depleted or inert; 5 highly activated.\n- **Connection:** 1 isolated or unseen; 5 deeply connected or supported.\n- **Intensity:** 1 emotionally muted; 5 extremely forceful or emotionally charged.`;
    const scoreGuide = `- **Mood:** 1 strongly negative or severe distress, 5–6 mixed or neutral, 10 strongly positive.\n- **Energy:** 1 depleted or inert to 10 highly activated.\n- **Connection:** 1 isolated or unseen to 10 deeply connected or supported.\n- **Intensity:** 1 emotionally muted to 10 extremely forceful or emotionally charged.\n\nThe dashboard converts older 1–5 results for comparison without reanalysis. Older daily exports keep their original values. In daily note properties, a missing score_scale indicates 1–5.`;
    const methodology = `---\ntype: "guide"\n---\n\n# Mood History methodology\n\n[[${this.outputFolder}/Mood History|Back to Mood History]]\n\n## Date grouping\n\nEligible Markdown notes use an unambiguous date detected in their filename, using the Daily Notes format and common date formats. Undated names use the local calendar day of their Obsidian creation timestamp. Ambiguous numeric dates are skipped by default. Use Ambiguous numeric dates in settings to choose a convention. Include/exclude folder settings determine eligibility; frontmatter dates and aliases do not change the group. Generated Mood History files and notes in the Obsidian trash folder are excluded. Undated notes without a valid creation timestamp are skipped. Records created by earlier filename/frontmatter-based versions are preserved and labeled as legacy in the dashboard. Legacy records are retried with their original saved source notes, while keeping their legacy date.\n\n## Scores\n\n${scoreGuide}\n\n## Evidence rules\n\nThe analyzer consolidates allowed Markdown notes assigned to the same date, removes duplicate paragraphs, and hashes the result. It runs again only when that day's source changes. Empty and image-only dates are recorded as insufficient evidence.\n\nThe prompt distinguishes the author's feelings from quoted text, abstract analysis, negation, and feelings attributed to other people. The result is still an inference. It is not a medical assessment or an objective fact.\n\n## Cloud analysis and fallback\n\nWhen cloud analysis is disabled, unavailable, paused, or returns an unusable response, new or changed writing is scored locally with Morning Pages Analytics built-in feelings and topics word lists and marked Morning Pages fallback. Counts determine mood, energy, connection, and intensity; the result is a low-confidence estimate using short negation rules and reduced weighting for repeated words. Provider retries respect the existing retry pause; an unchanged saved result is preserved if its retry fails. The API key comes from the selected provider’s desktop environment variable or Obsidian secret storage (1.11.4+). It is never written to plugin data or generated notes. Every completed entry records its analyzer.\n`;
    await this.writeTextFile(this.dashboardPath, this.entryOutput === "daily" ? dashboard : this.compactDashboardText(dashboard), false);
    assertCurrent();
    await this.upgradeDashboardLayout();
    assertCurrent();
    if (this.entryOutput === "daily") await this.writeTextFile(`${this.outputFolder}/Mood History.base`, base, false);
    assertCurrent();
    const guideFile = await this.writeTextFile(`${this.outputFolder}/Methodology.md`, methodology, false);
    if (guideFile instanceof TFile) {
      const guide = await this.app.vault.cachedRead(guideFile);
      const newline = guide.includes("\r\n") ? "\r\n" : "\n";
      const oldBlock = legacyScoreGuide.replace(/\n/g, newline);
      if (guide.includes(oldBlock)) {
        await this.app.vault.process(guideFile, current => {
          assertCurrent();
          return current.replace(oldBlock, scoreGuide.replace(/\n/g, newline));
        });
      }
    }
  }

  async upgradeDashboardLayout() {
    const assertCurrent = this.analysisGuard();
    assertCurrent();
    const file = this.app.vault.getAbstractFileByPath(this.dashboardPath);
    if (!(file instanceof TFile)) return;
    const embed = `![[${this.outputFolder}/Mood History.base]]`;
    const isOwnedDashboard = (text) => {
      const frontmatter = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
      return Boolean(frontmatter && /^type:\s*["']?mood-history-dashboard["']?\s*$/m.test(frontmatter[1]));
    };
    const content = await this.app.vault.cachedRead(file);
    assertCurrent();
    if (this.entryOutput !== "daily") {
      if (isOwnedDashboard(content) && this.compactDashboardText(content) !== content) {
        await this.app.vault.process(file, current => {
          assertCurrent();
          return isOwnedDashboard(current) ? this.compactDashboardText(current) : current;
        });
      }
      return;
    }
    const compactNotice = "Daily Markdown exports are disabled. Browse daily details in the dashboard above.";
    if (isOwnedDashboard(content) && content.includes(compactNotice)) {
      await this.app.vault.process(file, current => {
        assertCurrent();
        if (!isOwnedDashboard(current)) return current;
        return current.replace(compactNotice, `[[${this.outputFolder}/Mood History.base|Open the optional Base table]]`)
          .replace("Monthly exports, when enabled, are saved in the Months folder. The native Base table requires daily Markdown exports.", "The complete history is shown above without horizontal scrolling. The separate native Base is available for custom table views.");
      });
      return;
    }
    if (!isOwnedDashboard(content) || !content.includes(embed)) return;
    // Only migrate this exact plugin-created embed. Atomic processing keeps
    // concurrent edits and every other line of the dashboard intact.
    await this.app.vault.process(file, (current) => {
      assertCurrent();
      if (!isOwnedDashboard(current)) return current;
      return current.replace(embed, `[[${this.outputFolder}/Mood History.base|Open the optional Base table]]\n\nThe complete history is shown above without horizontal scrolling. The separate native Base is available for custom table views.`);
    });
  }

  compactDashboardText(text) {
    return text.replace(`![[${this.outputFolder}/Mood History.base]]`, "Daily Markdown exports are disabled. Browse daily details in the dashboard above.")
      .replace(`[[${this.outputFolder}/Mood History.base|Open the optional Base table]]`, "Daily Markdown exports are disabled. Browse daily details in the dashboard above.")
      .replace("The complete history is shown above without horizontal scrolling. The separate native Base is available for custom table views.", "Monthly exports, when enabled, are saved in the Months folder. The native Base table requires daily Markdown exports.");
  }

  async openDashboard() {
    if (this.unloaded) return;
    // Startup/settings own migrations; an existing dashboard opens without I/O.
    if (!(this.app.vault.getAbstractFileByPath(this.dashboardPath) instanceof TFile)) await this.ensureSupportFiles();
    if (this.unloaded) return;
    const file = this.app.vault.getAbstractFileByPath(this.dashboardPath);
    if (!(file instanceof TFile)) return;
    const leaf = this.app.workspace.getLeaf(false);
    await leaf.openFile(file);
    await leaf.setViewState({ type: "markdown", state: { file: file.path, mode: "preview" } });
  }

  refreshRenderers() {
    if (this.unloaded) return;
    // A scan may commit hundreds of records. Render its final snapshot once.
    if (this.activeScan) return;
    // Markdown renderers may be detached temporarily while Obsidian builds or
    // moves a view. Their Component unload callback owns deregistration.
    for (const element of Array.from(this.renderContainers)) this.renderDashboard(element);
  }

  rememberDashboardRange(rangeState) {
    this.runtime ||= {};
    const next = rangeState.custom ? { custom: { start: rangeState.custom.start, end: rangeState.custom.end } } : { days: rangeState.days };
    if (JSON.stringify(this.runtime.lastDashboardRange) === JSON.stringify(next)) return;
    this.runtime.lastDashboardRange = next;
    void this.savePluginData().catch(() => new Notice("Automatic Mood History: could not save the last dashboard range."));
  }

  disposeDashboard(element) {
    for (const [svg] of this.chartSeriesViews || []) {
      if (!element || element.contains(svg)) this.chartSeriesViews.delete(svg);
    }
    for (const [svg, observer] of this.chartObservers || []) {
      if (!element || element.contains(svg)) {
        observer.disconnect();
        this.chartObservers.delete(svg);
      }
    }
  }

  average(records, property) {
    const values = records.map((record) => record[property]).filter((value) => Number.isFinite(value));
    return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null;
  }

  partitionHistory(records = Object.values(this.records || {})) {
    // Compare source membership, not scores. Renames and deletions must not
    // leave a result on the current chart under its former day.
    const index = this.app?.vault?.getMarkdownFiles ? this.buildDateIndex().filesByDate : null;
    const current = [], previous = [], legacy = [];
    for (const record of records) {
      if (record.dateBasis === HISTORICAL_DATE_BASIS) { previous.push(record); continue; }
      if (record.dateBasis !== CURRENT_DATE_BASIS) { legacy.push(record); continue; }
      const expected = index?.get(record.date)?.map(file => file.path).sort() || [];
      const saved = Array.isArray(record.sourcePaths) ? [...new Set(record.sourcePaths)].sort() : null;
      if (index && (!saved || JSON.stringify(saved) !== JSON.stringify(expected) || !expected.length)) previous.push(record);
      else current.push(record);
    }
    return { current, previous, legacy };
  }

  renderDashboard(element) {
    this.disposeDashboard(element);
    element.empty();
    element.classList.add("auto-mood-render-root");
    const wrapper = element.createDiv({ cls: "auto-mood-dashboard" });
    const records = Object.values(this.records).sort((a, b) => a.date.localeCompare(b.date));
    const partitions = this.partitionHistory(records);
    // A saved detected-date result remains useful when another source for
    // that day changes. Show its original score with explicit provenance.
    const savedDays = partitions.previous.filter(record => record.dateBasis === CURRENT_DATE_BASIS);
    const timestampRecords = [...partitions.current, ...savedDays].map(displayScores).sort((a, b) => a.date.localeCompare(b.date));
    if (savedDays.length) wrapper.createEl("p", { text: `Showing saved scores for ${savedDays.length} days whose source notes have changed. Analyze changed refreshes these results.` });
    const complete = timestampRecords.filter((record) => record.status === "complete" && !hasNoEmotionalEvidence(record) && Number.isFinite(record.moodScore));
    const toolbar = wrapper.createDiv({ cls: "auto-mood-toolbar" });
    toolbar.createEl("strong", { text: "AUTOMATIC MOOD HISTORY" });
    const actions = toolbar.createDiv({ cls: "auto-mood-actions" });
    const changedButton = actions.createEl("button", { text: "Analyze changed" });
    changedButton.addEventListener("click", () => void this.analyzeAll({ force: false, forceGroq: false }));
    const checkButton = actions.createEl("button", { text: `Check ${this.provider.name}` });
    checkButton.addEventListener("click", () => void this.checkGroqConnection());
    const fallbackButton = actions.createEl("button", { text: "Retry fallback entries" });
    fallbackButton.addEventListener("click", () => void this.recoverFallbacksWithGroq());
    checkButton.disabled = !this.settings.enableGroq || Boolean(this.activeScan) || Boolean(this.checkingGroq);
    fallbackButton.disabled = checkButton.disabled || !this.fallbackRecords().length;
    changedButton.disabled = Boolean(this.activeScan) || Boolean(this.checkingGroq);
    wrapper.createEl("p", { cls: "auto-mood-provenance", text: this.settings.autoAnalyze
      ? "Automatic analysis: ON · changed notes, startup catch-up, and pending retries."
      : "Automatic analysis: OFF · use Analyze changed, or enable automatic analysis in settings." });
    const status = this.groqStatus();
    const statusElement = wrapper.createDiv({ cls: "auto-mood-provider-status", text: status.text });
    statusElement.dataset.kind = status.kind;
    statusElement.setAttribute("role", "status");
    if (this.settingsValidationError || this.storageReadFailed) return;

    if (!records.length) {
      const needsFolders = this.settings.folderScope === "include" && !this.settings.includeFolders?.length;
      const welcome = wrapper.createDiv({ cls: "auto-mood-empty" });
      welcome.createEl("strong", { text: "No history yet" });
      welcome.createDiv({ text: needsFolders
        ? "Choose folders in Settings → Notes & analysis, then select Analyze changed above."
        : "Review your folders in Settings → Notes & analysis, then select Analyze changed above." });
      welcome.createDiv({ text: "Notes from the same date appear together. Select a day on the chart to open its notes." });
      if (this.app?.vault?.getMarkdownFiles) {
        const restoreActions = wrapper.createDiv({ cls: "auto-mood-actions" });
        const restoreButton = restoreActions.createEl("button", { text: "Restore from monthly notes", attr: { type: "button" } });
        restoreButton.addEventListener("click", () => void this.restoreMonthlyHistoryWithNotice());
      }
      return;
    }

    const cards = wrapper.createDiv({ cls: "auto-mood-cards" });
    const cardMetrics = [
      ["DAYS SCORED", null],
      ["AVG MOOD", "moodScore"],
      ["AVG ENERGY", "energyScore"],
      ["AVG CONNECTION", "connectionScore"],
      ["AVG INTENSITY", "intensityScore"]
    ];
    const cardValues = cardMetrics.map(([label, property]) => {
      const card = cards.createDiv({ cls: "auto-mood-card" });
      card.createDiv({ cls: "auto-mood-card-label", text: label });
      return { property, element: card.createDiv({ cls: "auto-mood-card-value" }) };
    });
    cards.hidden = this.settings.showSummary === false;
    const emotionHost = wrapper.createDiv({ cls: "auto-mood-range-emotions" });
    const updateSummaryCards = (visibleRecords, range) => {
      for (const { property, element } of cardValues) {
        element.setText(property ? this.average(visibleRecords, property)?.toFixed(1) || "—" : String(visibleRecords.length));
      }
      this.disposeDashboard(emotionHost);
      emotionHost.empty();
      const ranked = this.rankEmotions(visibleRecords);
      const palette = new Map(ranked.slice(0, COMPOSITION_EMOTION_LIMIT).map(([label]) => [label, this.emotionColor(label)]));
      if (this.settings.showEmotionRanking !== false) this.renderEmotionBars(emotionHost, ranked.slice(0, 8), palette);
      if (this.settings.showEmotionComposition !== false) this.renderEmotionComposition(emotionHost, visibleRecords, palette, range);
    };
    this.dashboardRangeStates ||= new WeakMap();
    let rangeState = this.dashboardRangeStates.get(element);
    if (!rangeState) {
      const last = this.settings.defaultRange == null ? this.runtime?.lastDashboardRange : { days: this.settings.defaultRange };
      rangeState = last?.custom ? { custom: { ...last.custom } } : { days: last?.days ?? 14 };
      this.dashboardRangeStates.set(element, rangeState);
    }
    const plotted = this.settings.hideFallbacks ? complete.filter(record => !["local-fallback", "morning-pages-fallback"].includes(record.analysisSource)) : complete;
    if (this.settings.hideFallbacks) wrapper.createEl("p", { text: "Fallback scores are hidden in charts and summary cards." });
    if (timestampRecords.length) this.renderTrendChart(wrapper, plotted, updateSummaryCards, rangeState, timestampRecords);
    else updateSummaryCards(complete);
    wrapper.appendChild(emotionHost);
    if (this.settings.showHistory !== false) this.renderHistoryCards(wrapper, [...timestampRecords, ...partitions.legacy.map(displayScores)]);
    const historical = partitions.previous.filter(record => record.dateBasis !== CURRENT_DATE_BASIS);
    if (historical.length && this.settings.showHistory !== false) {
      const archive = wrapper.createEl("details", { cls: "auto-mood-historical" });
      archive.createEl("summary", { text: `Previous grouping history (${historical.length})` });
      archive.createEl("p", { text: "These saved results use the previous creation-date grouping and are excluded from charts and averages. Analyze changed builds separate entries using detected dates." });
      this.renderHistoryCards(archive, historical.map(displayScores));
    }

    const provenance = wrapper.createDiv({ cls: "auto-mood-provenance" });
    const providerCounts = [...PROVIDERS].map(([id, provider]) => {
      const count = complete.filter(record => record.analysisSource === id).length;
      return count ? `${count} ${provider.name}` : null;
    }).filter(Boolean);
    const reviewedCount = complete.filter((record) => record.analysisSource === "reviewed-backfill").length;
    const fallbackCount = complete.filter((record) => record.analysisSource === "local-fallback").length;
    const morningPagesCount = complete.filter((record) => record.analysisSource === "morning-pages-fallback").length;
    const localCount = complete.filter((record) => record.analysisSource === "local").length;
    const legacyFallbackCount = records.filter((record) => record.dateBasis === LEGACY_DATE_BASIS && record.analysisSource === "local-fallback").length;
    provenance.setText(`Detected date groups: ${timestampRecords.length} · ${providerCounts.length ? providerCounts.join(" · ") + " · " : ""}${localCount} local · ${reviewedCount} reviewed backfill · ${fallbackCount} local fallback · ${morningPagesCount} Morning Pages fallback · ${timestampRecords.length - complete.length} insufficient evidence. ${records.length - timestampRecords.length} previous-grouping or legacy records appear in history outside the charts.${legacyFallbackCount ? ` ${legacyFallbackCount} legacy fallback entries can be recovered with Retry fallback entries.` : ""}`);
  }

  get hiddenTrendSeries() {
    return this.settings.hiddenChartSeries ?? DEFAULT_HIDDEN_CHART_SERIES;
  }

  installChartSeriesControls(svg, legend, series) {
    const controls = [];
    const empty = legend.parentElement.createEl("p", { cls: "auto-mood-chart-empty", text: "All lines are hidden. Select a series to show it.", attr: { role: "status" } });
    empty.hidden = true;
    Array.from(legend.children).forEach((item, index) => {
      const [label, property] = series[index % series.length];
      const content = Array.from(item.childNodes);
      const button = item.createEl("button", { cls: "auto-mood-series-toggle", attr: { type: "button", "data-series": property } });
      button.append(...content);
      controls.push({ button, label, property });
      button.addEventListener("click", async () => {
        if (this.savingChartVisibility) return;
        this.savingChartVisibility = true;
        const previous = this.settings.hiddenChartSeries;
        const hidden = new Set(this.hiddenTrendSeries);
        if (hidden.has(property)) hidden.delete(property); else hidden.add(property);
        this.settings.hiddenChartSeries = Array.from(hidden);
        this.updateChartSeriesVisibility();
        try { await this.savePluginData(); } catch {
          this.settings.hiddenChartSeries = previous;
          new Notice("Automatic Mood History: could not save chart visibility. Check vault storage and try again.");
        } finally {
          this.savingChartVisibility = false;
          this.updateChartSeriesVisibility();
        }
      });
    });
    this.chartSeriesViews ||= new Map();
    this.chartSeriesViews.set(svg, { controls, empty, series, description: svg.getAttribute("aria-label") });
  }

  updateChartSeriesVisibility() {
    const hidden = new Set(this.hiddenTrendSeries);
    for (const [svg, view] of this.chartSeriesViews || []) {
      for (const { button, label, property } of view.controls) {
        const visible = !hidden.has(property);
        button.setAttribute("aria-pressed", String(visible));
        button.setAttribute("title", `${visible ? "Hide" : "Show"} ${label.toLowerCase()}`);
        button.setAttribute("aria-disabled", String(Boolean(this.savingChartVisibility)));
      }
      for (const mark of svg.querySelectorAll("[data-series]")) {
        mark.style.display = hidden.has(mark.getAttribute("data-series")) ? "none" : "";
      }
      const visibleLabels = view.series.filter(([, property]) => !hidden.has(property)).map(([label]) => label);
      const emptyMessage = visibleLabels.length ? view.noScoreMessage : "All lines are hidden. Select a series to show it.";
      view.empty.setText(emptyMessage || "");
      view.empty.hidden = !emptyMessage;
      svg.setAttribute("aria-label", `${view.description}. Visible series: ${visibleLabels.join(", ") || "none"}.`);
      const signature = visibleLabels.join(",");
      if (view.redraw && view.signature !== signature) {
        view.signature = signature;
        view.redraw();
      }
    }
  }


  renderTrendChart(parent, records, updateSummaryCards, rangeState = { days: 14 }, observed = records) {
    const section = parent.createDiv({ cls: "auto-mood-section" });
    const title = section.createEl("h3", { cls: "auto-mood-trend-title" });
    title.createEl("span", { text: "Trend" });
    const tally = title.createEl("span", { attr: { "aria-live": "polite" } });
    const rangeText = section.createEl("p", { cls: "auto-mood-chart-range" });
    const controls = section.createDiv({ cls: "auto-mood-trend-controls" });
    const filters = controls.createDiv({ cls: "auto-mood-trend-filters" });
    const display = controls.createDiv({ cls: "auto-mood-trend-display" });
    const rangeControls = filters.createDiv({ cls: "auto-mood-range-controls", attr: { role: "group", "aria-label": "Trend time window" } });
    if (!observed.length) { updateSummaryCards([]); return; }
    const first = observed[0].date, end = observed[observed.length - 1].date;
    const maxOffset = days => days ? Math.floor((trendTime(end) - trendTime(first)) / (days * TREND_DAY)) : 0;
    const windowBounds = days => {
      if (!days) return { start: first, end };
      const offset = Math.min(rangeState.offset ?? 0, maxOffset(days));
      const windowEnd = trendTime(end) - offset * days * TREND_DAY;
      return { start: trendDate(Math.max(trendTime("0000-01-01"), windowEnd - (days - 1) * TREND_DAY)), end: trendDate(windowEnd) };
    };
    const method = record => [record.analysisSource || "Unknown analyzer", record.model, "1–" + (record.originalScale || record.scoreScale || SCORE_MAX)].filter(Boolean).join(" · ");
    const options = filters.createDiv({ cls: "auto-mood-trend-options" });
    const choice = (name, choices, cls = "") => {
      const label = options.createEl("label", { text: name, cls });
      const select = label.createEl("select", { attr: { "aria-label": name } });
      for (const [value, text] of choices) select.createEl("option", { text, attr: { value } });
      select.value = choices[0][0];
      return select;
    };
    const aggregation = choice("Group by", [["auto","Automatic"],["day","Day"],["week","Week"],["month","Month"]]);
    const smoothing = choice("Rolling average", [["0","Off"],["auto","Automatic"],["7","7 days"],["30","30 days"]]);
    aggregation.value = rangeState.grouping ?? this.settings.trendGrouping ?? DEFAULT_SETTINGS.trendGrouping;
    const rollingOptions = { off: "0", auto: "auto", days7: "7", days30: "30" };
    smoothing.value = rangeState.rolling ?? rollingOptions[this.settings.trendRolling ?? DEFAULT_SETTINGS.trendRolling];
    const source = choice("Scoring method", [["","All methods"], ...Array.from(new Set(records.map(method))).sort().map(name => [name,name])], "auto-mood-method-field");
    if (rangeState.method && Array.from(source.children).some(option => option.value === rangeState.method)) source.value = rangeState.method;
    let bounds, shown, buckets, unit, rolling, latest;
    const refresh = () => {
      bounds = rangeState.custom || windowBounds(rangeState.days ?? 14);
      const span = (trendTime(bounds.end) - trendTime(bounds.start)) / TREND_DAY + 1;
      const defaults = trendDefaults(rangeState.custom ? span : rangeState.days ?? 14);
      unit = aggregation.value === "auto" ? defaults.unit : aggregation.value;
      rolling = smoothing.value === "auto" ? defaults.rolling : Number(smoothing.value);
      const filtered = source.value ? records.filter(record => method(record) === source.value) : records;
      const inside = record => record.date >= bounds.start && record.date <= bounds.end;
      shown = filtered.filter(inside);
      const latestEligible = filtered[filtered.length - 1];
      latest = latestEligible && inside(latestEligible) ? latestEligible : null;
      const unscoredDates = observed.filter(record => inside(record) && (record.status === "insufficient" || hasNoEmotionalEvidence(record))).map(record => record.date);
      const insufficient = unscoredDates.length;
      // The chart input already omits hidden fallbacks. Count those as filtered, not gaps.
      const excluded = observed.filter(record => inside(record) && record.status === "complete" &&
        !hasNoEmotionalEvidence(record) && Number.isFinite(record.moodScore)).length - shown.length;
      const missing = span - shown.length - insufficient - excluded;
      tally.setText(shown.length + " of " + span + (span === 1 ? " day scored" : " days scored"));
      rangeText.setText([
        bounds.start + " to " + bounds.end, "Grouped by " + unit, rolling && rolling + "-day mean",
        insufficient && insufficient + " insufficient evidence", excluded && excluded + " filtered",
        missing && missing + " missing"
      ].filter(Boolean).join(" · "));
      buckets = trendBuckets(shown, bounds, unit, rolling);
      updateSummaryCards(shown, { ...bounds, unit, unscoredDates });
    };
    refresh();
    const selectDate = (index) => {
      selected = index;
      rangeState.selectedDate = shown[index]?.date;
    };
    let selected = shown.findIndex(record => record.date === rangeState.selectedDate);
    if (selected < 0) selectDate(shown.length - 1);
    const refreshSelection = () => {
      const index = shown.findIndex(record => record.date === rangeState.selectedDate);
      selectDate(index < 0 ? shown.length - 1 : index);
    };
    let redraw = () => {};
    const rangeLabel = rangeControls.createEl("label", { text: "Date range" });
    const rangeSelect = rangeLabel.createEl("select", { cls: "dropdown", attr: { "aria-label": "Date range" } });
    for (const [label, value] of [...DASHBOARD_RANGES, ["Custom", "custom"]]) {
      rangeSelect.createEl("option", { text: label, attr: { value } });
    }
    rangeSelect.value = String(rangeState.custom ? "custom" : rangeState.days ?? 14);
    const navigation = rangeControls.createDiv({ cls: "auto-mood-range-navigation" });
    const previous = navigation.createEl("button", { text: "←", attr: { type: "button", "aria-label": "Previous period", title: "Previous period" } });
    const next = navigation.createEl("button", { text: "→", attr: { type: "button", "aria-label": "Next period", title: "Next period" } });
    const syncNavigation = () => {
      const limit = maxOffset(rangeState.days ?? 14);
      const offset = Math.min(rangeState.offset ?? 0, limit);
      previous.disabled = rangeSelect.value === "custom" || offset >= limit;
      next.disabled = rangeSelect.value === "custom" || offset === 0;
    };
    const updateWindow = () => {
      refresh();
      refreshSelection();
      syncNavigation();
      redraw();
    };
    for (const [button, direction] of [[previous, 1], [next, -1]]) {
      button.addEventListener("click", () => {
        if (button.disabled) return;
        rangeState.offset = Math.min(rangeState.offset ?? 0, maxOffset(rangeState.days ?? 14)) + direction;
        updateWindow();
      });
    }
    syncNavigation();
    const customForm = filters.createEl("form", { cls: "auto-mood-custom-range" });
    customForm.hidden = !rangeState.custom;
    const inputDate = (text, value) => {
      const label = customForm.createEl("label", { text });
      return label.createEl("input", { attr: { type: "date", value, required: "", "aria-label": text } });
    };
    const startDate = inputDate("Start date", rangeState.custom?.start || first);
    const endDate = inputDate("End date", rangeState.custom?.end || end);
    customForm.createEl("button", { text: "Apply range", attr: { type: "submit" } });
    const rangeError = customForm.createEl("p", { cls: "auto-mood-range-error", attr: { role: "status", "aria-live": "polite" } });
    rangeSelect.addEventListener("change", () => {
      customForm.hidden = rangeSelect.value !== "custom";
      if (!customForm.hidden) {
        syncNavigation();
        return;
      }
      rangeError.setText("");
      rangeState.days = Number(rangeSelect.value);
      rangeState.offset = 0;
      delete rangeState.custom;
      this.rememberDashboardRange(rangeState);
      updateWindow();
    });
    customForm.addEventListener("submit", event => {
      event.preventDefault();
      if (!validDate(startDate.value) || !validDate(endDate.value) || startDate.value > endDate.value) {
        rangeError.setText("Choose valid dates with the start on or before the end.");
        return;
      }
      rangeError.setText("");
      rangeState.custom = { start: startDate.value, end: endDate.value };
      rangeState.offset = 0;
      this.rememberDashboardRange(rangeState);
      updateWindow();
    });
    const series = [
      ["Mood", "moodScore", "var(--amh-series-mood)"],
      ["Energy", "energyScore", "var(--amh-series-energy)"],
      ["Connection", "connectionScore", "var(--amh-series-connection)"],
      ["Intensity", "intensityScore", "var(--amh-series-intensity)"]
    ];
    const displayHeader = display.createDiv({ cls: "auto-mood-trend-display-header" });
    displayHeader.createEl("span", { cls: "auto-mood-trend-field-label", text: "Score scale" });
    const scaleControls = displayHeader.createDiv({ cls: "auto-mood-scale-controls", attr: { role: "group", "aria-label": "Trend score scale" } });
    const scaleButtons = [[false, "Shared Detail"], [true, "Full scale (1–10)"]].map(([fullScale, text]) => {
      const button = scaleControls.createEl("button", { text, attr: { type: "button" } });
      button.addEventListener("click", () => { rangeState.fullScale = fullScale; redraw(); });
      return { button, fullScale };
    });
    const legend = display.createEl("ul", { cls: "auto-mood-chart-legend", attr: { "aria-label": "Chart series" } });
    for (const [label, , color] of series) {
      const item = legend.createEl("li");
      const swatch = item.createEl("span", { cls: "auto-mood-legend-swatch", attr: { "aria-hidden": "true" } });
      swatch.style.borderTopColor = color;
      swatch.dataset.series = label.toLowerCase();
      item.createEl("span", { text: label });
    }
    const scaleDescription = display.createEl("p", { cls: "auto-mood-chart-range" });

    const chart = section.createDiv({ cls: "auto-mood-chart" });
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "260");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Mood, energy, connection, and intensity scores by date");
    svg.classList.add("auto-mood-svg");
    chart.appendChild(svg);
    const tooltip = chart.createDiv({ cls: "auto-mood-trend-tooltip", attr: { "aria-hidden": "true" } });
    tooltip.hidden = true;
    const tooltipDate = tooltip.createEl("strong");
    const tooltipScores = tooltip.createEl("div");
    const tooltipPeriod = tooltip.createEl("div", { cls: "auto-mood-tooltip-period" });
    // Compare recorded days, not group means. Jump targets stay valid only for this
    // pane's exact filtered records and metric. Keep the controls mounted for focus.
    const jumps = section.createDiv({ cls: "auto-mood-jumps", attr: { role: "group", "aria-label": "Explore daily scores in this range" } });
    const choose = jumps.createEl("label", { text: "Jump to a day" });
    const metric = choose.createEl("select", { cls: "auto-mood-jump-metric", attr: { "aria-label": "Explore metric" } });
    const help = section.createEl("p", { cls: "auto-mood-jump-help" });
    let chosenJump;
    const targets = ["high", "low", "shift", "latest"].map(kind => {
      const button = jumps.createEl("button", { attr: { type: "button", "data-jump": kind } });
      const caption = button.createEl("span");
      const value = button.createEl("strong");
      const date = button.createEl("span", { cls: "auto-mood-jump-date" });
      const target = { button, caption, value, date };
      button.addEventListener("click", () => {
        if (target.index == null) return;
        chosenJump = target;
        selectDate(target.index);
        redraw();
      });
      return target;
    });
    metric.addEventListener("change", () => { rangeState.jumpMetric = metric.value; redraw(); });
    let cachedRecords, cachedMetric, cachedSeries;
    const syncJumps = active => {
      jumps.hidden = !active.length || !shown.length || this.settings.showDayExplorer === false;
      help.hidden = jumps.hidden;
      if (jumps.hidden) return;
      const signature = active.map(([, key]) => key).join(",");
      const [label, key, color] = active.find(([, key]) => key === rangeState.jumpMetric) || active[0];
      if (signature !== cachedSeries) {
        metric.empty();
        for (const [name, id] of active) metric.createEl("option", { text: name, attr: { value: id } });
        cachedSeries = signature;
      }
      metric.value = key;
      if (shown !== cachedRecords || key !== cachedMetric) {
        chosenJump = null;
        cachedRecords = shown;
        cachedMetric = key;
        jumps.style.setProperty("--jump-color", color);
        let high, low, shift, last, largest = 0;
        shown.forEach((record, index) => {
          const score = record[key];
          if (!Number.isFinite(score)) return;
          last = index;
          if (high == null || score >= shown[high][key]) high = index;
          if (low == null || score <= shown[low][key]) low = index;
          const prior = shown[index - 1];
          if (!Number.isFinite(prior?.[key]) || !record.analysisSource ||
              trendTime(record.date) - trendTime(prior.date) !== TREND_DAY || method(record) !== method(prior)) return;
          const change = Math.abs(score - prior[key]);
          if (change > 0 && change >= largest) { largest = change; shift = index; }
        });
        const distinct = high !== low;
        const show = (target, index, title, score) => {
          target.index = index;
          target.button.hidden = index == null;
          if (index == null) return;
          const day = shown[index];
          const detail = score || day[key] + "/" + SCORE_MAX;
          target.caption.setText(title);
          target.value.setText(detail);
          target.date.setText(day.date);
          const dates = title === "Biggest shift" ? shown[index - 1].date + " to " + day.date : day.date;
          const description = title + " · " + label + " " + detail + " · " + dates;
          target.button.setAttribute("title", description);
          target.button.setAttribute("aria-label", description);
        };
        show(targets[0], distinct ? high : null, "High");
        show(targets[1], distinct ? low : null, "Low");
        show(targets[2], shift, "Biggest shift", shift == null ? null : shown[shift - 1][key] + " → " + shown[shift][key]);
        show(targets[3], last, "Latest");
        if (last == null) {
          targets[3].caption.setText("No daily scores");
          targets[3].value.setText(label);
          targets[3].date.setText("");
          targets[3].button.removeAttribute("title");
          targets[3].button.setAttribute("aria-label", "No daily scores for " + label);
          targets[3].button.hidden = false;
        }
        targets[3].button.disabled = last == null;
        help.setText("Select a day on the chart or use the arrow keys." +
          (shift != null ? " Biggest shift compares consecutive days scored the same way." : "") +
          (distinct ? " Ties show the latest date." : ""));
      }
      // One date can be both a low and the end of the largest shift.
      if (chosenJump?.index !== selected) chosenJump = targets[3].index === selected ? targets[3] : targets.find(target => target.index === selected);
      for (const target of targets) target.button.setAttribute("aria-current", String(target === chosenJump));
    };
    const selection = section.createDiv({ cls: "auto-mood-trend-selection" });
    const selectedDate = selection.createEl("strong", { attr: { "aria-live": "polite" } });
    const sourceLinks = selection.createDiv({ cls: "auto-mood-trend-sources" });
    let linkedRecord;
    const updateSourceLinks = (record) => {
      if (linkedRecord === record) return;
      linkedRecord = record;
      sourceLinks.empty();
      if (!record) return;
      const vault = this.app?.vault;
      const files = [...new Set(record.sourcePaths || [])]
        .map(path => vault?.getAbstractFileByPath(path))
        .filter(file => file instanceof TFile);
      if (!files.length) {
        sourceLinks.createEl("span", { text: "Source note unavailable" });
      }
      for (const file of files) {
        const text = files.length === 1 ? "Open source note" : file.path;
        const button = sourceLinks.createEl("button", { text, attr: { type: "button", title: file.path } });
        button.addEventListener("click", async () => {
          if (vault.getAbstractFileByPath(file.path) !== file) {
            new Notice("This source note is no longer available.");
            return;
          }
          try {
            await this.app.workspace.getLeaf("tab").openFile(file);
          } catch {
            new Notice("Could not open the source note.");
          }
        });
      }
    };
    this.installChartSeriesControls(svg, legend, series);
    const periodLabel = options.createEl("label", { cls: "auto-mood-period-field", text: "Explore period" });
    const period = periodLabel.createEl("select", { attr: { "aria-label": "Explore period" } });
    const coverage = section.createEl("p", { cls: "auto-mood-chart-range", attr: { "aria-live": "polite" } });
    let pickerBucket;
    const explorer = section.createDiv({ cls: "auto-mood-explorer" });
    explorer.hidden = this.settings.showDayExplorer === false;
    const header = explorer.createDiv({ cls: "auto-mood-explorer-header" });
    const heading = header.createDiv({ cls: "auto-mood-explorer-heading" });
    heading.createEl("h4", { text: "Explore a recorded day" });
    const addIcon = (parent, name) => {
      const icon = parent.createEl("span", { cls: "auto-mood-explorer-icon", attr: { "aria-hidden": "true" } });
      setIcon?.(icon, name);
      return icon;
    };
    const picker = header.createDiv({ cls: "auto-mood-explorer-picker" });
    addIcon(picker, "calendar-days");
    const pickerLabel = picker.createEl("span", { cls: "auto-mood-picker-label", text: "Choose a day", attr: { "aria-hidden": "true" } });
    addIcon(picker, "chevron-down").classList.add("auto-mood-picker-chevron");
    const dateSelect = picker.createEl("select", { attr: { "aria-label": "Recorded date" } });
    const readout = explorer.createDiv({ cls: "auto-mood-day-readout", attr: { "aria-live": "polite", "aria-atomic": "true" } });
    const dayEmotions = explorer.createDiv({ cls: "auto-mood-explorer-emotions", attr: { "aria-live": "polite", "aria-atomic": "true" } });
    const metricIcons = { moodScore: "smile", energyScore: "zap", connectionScore: "users", intensityScore: "signal" };
    let pickerRecords;
    const syncPickerOptions = () => {
      const selectedTime = shown[selected] && trendTime(shown[selected].date);
      const bucket = unit === "day" ? null : buckets.find(item => selectedTime >= item.start && selectedTime <= item.end);
      if (pickerRecords === shown && pickerBucket === bucket) return;
      if (pickerRecords !== shown) {
        period.empty();
        periodLabel.hidden = explorer.hidden || unit === "day" || !buckets.length;
        if (!periodLabel.hidden) for (const item of buckets) period.createEl("option", { text: trendDate(item.start) + " to " + trendDate(item.end), attr: { value: String(item.start) } });
      }
      pickerRecords = shown;
      pickerBucket = bucket;
      if (bucket) period.value = String(bucket.start);
      coverage.hidden = explorer.hidden || !bucket;
      coverage.setText(bucket ? series.map(([label,key]) => label + ": " + (bucket.metrics[key]?.count || 0) + "/" + ((bucket.end-bucket.start)/TREND_DAY+1) + " days").join(" · ") : "");
      dateSelect.empty();
      const index = bucket ? shown.findIndex(record => record.date === bucket.days[0]) : 0;
      const dates = bucket ? bucket.days : shown.map(record => record.date);
      dates.forEach((date, offset) => dateSelect.createEl("option", { text: date, attr: { value: String(index + offset) } }));
      if (!shown.length) dateSelect.createEl("option", { text: "No recorded dates", attr: { value: "" } });
      if (!shown.length) pickerLabel.setText("No recorded dates");
      dateSelect.disabled = dates.length < 2;
    };
    const updateReadout = () => {
      const record = shown[selected];
      dateSelect.value = String(selected);
      pickerLabel.setText(record.date);
      readout.empty();
      const addCard = (label, value, icon, property) => {
        const card = readout.createDiv({ cls: property ? "auto-mood-readout-value" : "auto-mood-readout-date" });
        if (property) card.dataset.metric = property;
        const cardHeader = card.createDiv({ cls: "auto-mood-readout-label" });
        cardHeader.createEl("span", { text: label });
        addIcon(cardHeader, icon);
        card.createEl("strong", { cls: "auto-mood-readout-score", text: value });
      };
      addCard("Date", record.date, "calendar-days");
      for (const [label, property] of series) {
        const value = Number.isFinite(record[property]) ? `${record[property]}/${SCORE_MAX}` : "—";
        addCard(label, value, metricIcons[property], property);
      }
      const raw = record.originalScores || record;
      dayEmotions.hidden = false;
      dayEmotions.empty();
      dayEmotions.createEl("p", { text: method(record) + " · Recorded scores: " + series.map(([label, key]) => label + " " + (Number.isFinite(raw[key]) ? raw[key] + "/" + (record.originalScale || SCORE_MAX) : "—")).join(", ") });
      dayEmotions.createEl("strong", { cls: "auto-mood-explorer-emotions-heading", text: "Emotions" });
      const emotions = Array.isArray(record.emotions) ? record.emotions.filter(value => typeof value === "string" && value.trim()) : [];
      if (!emotions.length) {
        dayEmotions.createEl("p", { cls: "auto-mood-explorer-emotions-empty", text: "No emotions recorded for this day." });
      } else {
        const list = dayEmotions.createEl("ul", { cls: "auto-mood-explorer-emotions-list", attr: { "aria-label": "Emotions on selected day" } });
        for (const emotion of emotions) {
          const item = list.createEl("li", { cls: "auto-mood-explorer-emotion" });
          const swatch = item.createEl("span", { cls: "auto-mood-explorer-emotion-swatch", attr: { "aria-hidden": "true" } });
          swatch.style.setProperty("background-color", this.emotionColor(emotion), "important");
          item.createEl("span", { text: emotion });
        }
      }
    };
    period.addEventListener("change", () => {
      const bucket = buckets.find(item => String(item.start) === period.value);
      if (bucket) { selectDate(shown.findIndex(record => record.date === bucket.days[0])); redraw(); }
    });
    dateSelect.addEventListener("change", () => { selectDate(Number(dateSelect.value)); redraw(); });
    let previousWidth = 0;
    let plotHeight = 0;
    let hoverRecord, hoverMark;
    const left = 32, right = 14, top = 16;
    const draw = (availableWidth) => {
      const width = Math.max(1, Math.floor(availableWidth));
      previousWidth = width;
      syncPickerOptions();
      tooltip.hidden = true;
      hoverRecord = null;
      const record = shown[selected];
      selection.hidden = !record;
      const dateLabel = record ? `Selected date · ${record.date}` : "";
      if (selectedDate.textContent !== dateLabel) selectedDate.setText(dateLabel);
      updateSourceLinks(record);
      if (shown.length) updateReadout();
      else {
        readout.empty();
        readout.createEl("p", { text: "No scored days in this range." });
        dayEmotions.empty();
        dayEmotions.hidden = true;
      }
      const hidden = new Set(this.hiddenTrendSeries);
      const active = series.filter(([, property]) => !hidden.has(property));
      syncJumps(active);
      const fullScale = rangeState.fullScale ?? (this.settings.trendScale === "full");
      const activeFields = active.map(([, property]) => property);
      const [min, max] = trendDomain(buckets, activeFields, latest, fullScale);
      const hasScores = activeFields.some(property => buckets.some(bucket => bucket.metrics[property]));
      for (const scale of scaleButtons) {
        scale.button.setAttribute("aria-pressed", String(fullScale === scale.fullScale));
      }
      const latestVisible = latest && activeFields.some(property => Number.isFinite(latest[property]));
      const scaleText = hasScores ? `Score out of ${SCORE_MAX} · Shared axis ${min}–${max}` : "";
      scaleDescription.setText(scaleText + (latestVisible ? ` · Ring: latest actual (${latest.date})` : ""));
      scaleDescription.hidden = !hasScores;
      chartView.noScoreMessage = hasScores ? "" : shown.length ? "No scores for the visible metrics in this range." : "No scored days in this range.";
      if (hasScores) svg.removeAttribute("hidden");
      else svg.setAttribute("hidden", "");
      if (hasScores && record) {
        const scores = active.filter(([, key]) => Number.isFinite(record[key]))
          .map(([label, key]) => label + " " + record[key] + "/" + SCORE_MAX);
        svg.setAttribute("role", "slider");
        svg.setAttribute("tabindex", "0");
        svg.setAttribute("aria-valuemin", "1");
        svg.setAttribute("aria-valuemax", String(shown.length));
        svg.setAttribute("aria-valuenow", String(selected + 1));
        svg.setAttribute("aria-valuetext", [record.date, ...scores].join(", "));
      } else {
        svg.setAttribute("role", "img");
        for (const attr of ["tabindex", "aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-valuetext"]) svg.removeAttribute(attr);
      }
      chartView.description = "Mood, energy, connection, and intensity scores by date. Use arrows to move between scores, Home for first or End for last." + (scaleText ? " " + scaleDescription.textContent : "");
      svg.replaceChildren();
      if (!hasScores) {
        this.updateChartSeriesVisibility();
        return;
      }
      plotHeight = { compact: 150, standard: 220, tall: 320 }[this.settings.trendHeight] ?? 220;
      const height = plotHeight + 52;
      const plotWidth = Math.max(1, width - left - right);
      svg.setAttribute("height", String(height));
      svg.style.height = `${height}px`;
      svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
      const make = (name, attributes, text, target = svg) => {
        const node = document.createElementNS("http://www.w3.org/2000/svg", name);
        for (const [key, value] of Object.entries(attributes || {})) node.setAttribute(key, String(value));
        if (text !== undefined) node.textContent = text;
        target.appendChild(node);
        return node;
      };
      const start = trendTime(bounds.start), span = trendTime(bounds.end) - start;
      const x = time => left + (span ? (time - start) * plotWidth / span : plotWidth / 2);
      const selectedX = shown[selected] && x(trendTime(shown[selected].date));
      const y = score => top + (max - score) * plotHeight / (max - min);
      for (let score = min; score <= max; score++) {
        make("line", { x1: left, y1: y(score), x2: width - right, y2: y(score), class: "grid", "data-score": score });
        make("text", { x: 12, y: y(score) + 4, class: "axis-label" }, String(score));
      }
      const bands = make("g", { "aria-hidden": "true", "pointer-events": "none" });
      if (shown[selected]) make("line", { x1: selectedX, y1: top, x2: selectedX, y2: top + plotHeight, class: "selection-guide", "aria-hidden": "true" });
      const traces = make("g", { "pointer-events": "none" });
      const points = make("g");
      const highlights = make("g");
      const markers = buckets.length <= plotWidth / 9;
      for (const [label, property, color] of active) {
        const selectedScore = shown[selected]?.[property];
        let path = "", smooth = "", band = "", previousEnd;
        const extremePoints = [];
        for (const bucket of buckets) {
          const metric = bucket.metrics[property];
          if (!metric) continue;
          const center = x((bucket.start + bucket.end) / 2);
          const connected = previousEnd + TREND_DAY === bucket.start;
          previousEnd = bucket.end;
          const command = connected ? "L" : "M";
          path += command + center + "," + y(metric.mean);
          // A short horizontal tick also keeps isolated dense observations visible.
          if (!connected && !markers) path += "h0.2";
          if (rolling) smooth += command + center + "," + y(metric.rolling) + (connected ? "" : "h0.2");
          if (unit !== "day" && metric.count > 1) {
            extremePoints.push(...metric.extremes);
            const a = x(bucket.start), b = x(bucket.end);
            band += "M" + a + "," + y(metric.low) + "H" + b + "V" + y(metric.high) + "H" + a + "Z";
          }
          if (markers) {
            const description = (unit === "day" ? trendDate(bucket.start) + ": " : trendDate(bucket.start) + " to " + trendDate(bucket.end) + " · ") + label + " " + Number(metric.mean.toFixed(1)) + "/10 · " + metric.count + "/" + ((bucket.end-bucket.start)/TREND_DAY+1) + " days";
            make("circle", { cx: center, cy: y(metric.mean), r: 2.5, fill: color, class: "data-point", opacity: .65, "data-series": property, "aria-label": description }, undefined, points);
          }
        }
        if (band) make("path", { d: band, fill: color, opacity: .08, "data-series": property }, undefined, bands);
        make("path", { d: path, fill: "none", stroke: color, "stroke-width": rolling ? 1 : 1.4, opacity: rolling ? .65 : 1, "stroke-linecap": "round", class: "series", "data-series": property }, undefined, traces);
        if (rolling) make("path", { d: smooth, fill: "none", stroke: color, "stroke-width": 2, "stroke-dasharray": "5 3", "data-series": property }, undefined, traces);
        for (const { time, value } of extremePoints) {
          make("circle", { cx: x(time), cy: y(value), r: 2, fill: color, opacity: .65, class: "trend-extreme", "aria-label": `Recorded ${label} ${value}/${SCORE_MAX} · ${trendDate(time)}` }, undefined, points);
        }
        const latestScore = latest?.[property];
        const latestSelected = Number.isFinite(latestScore) && latest === shown[selected];
        if (Number.isFinite(selectedScore) && !latestSelected) {
          make("circle", { cx: selectedX, cy: y(selectedScore), r: 4, fill: color, stroke: "var(--amh-surface)", "stroke-width": 1.5, class: "selected-point", "aria-hidden": "true" }, undefined, highlights);
        }
        if (Number.isFinite(latestScore)) {
          make("circle", { cx: x(trendTime(latest.date)), cy: y(latestScore), r: 5, fill: "var(--amh-surface)", stroke: color, "stroke-width": 2, class: latestSelected ? "latest-actual selected-point" : "latest-actual", "aria-label": `Latest actual ${label} ${latestScore}/${SCORE_MAX} · ${latest.date}` }, undefined, highlights);
        }
      }
      for (const date of new Set([bounds.start, bounds.end])) {
        make("text", { x: x(trendTime(date)), y: height - 10, class: "date-label", "text-anchor": !span ? "middle" : date === bounds.start ? "start" : "end" }, date);
      }
      this.updateChartSeriesVisibility();
    };
    redraw = () => draw(chart.clientWidth || previousWidth || 640);
    for (const select of [aggregation, smoothing, source]) select.addEventListener("change", () => {
      if (select === aggregation) rangeState.grouping = aggregation.value;
      if (select === source) rangeState.method = source.value;
      if (select === smoothing) rangeState.rolling = smoothing.value;
      refresh(); refreshSelection(); redraw();
    });
    const chartView = this.chartSeriesViews.get(svg);
    chartView.redraw = redraw;
    chartView.signature = series.filter(([, property]) => !this.hiddenTrendSeries.includes(property)).map(([label]) => label).join(",");
    const dayAtPointer = (event) => {
      const rect = svg.getBoundingClientRect();
      if (!shown.length || !rect.width || !rect.height) return;
      const px = (event.clientX - rect.left) * previousWidth / rect.width;
      const py = (event.clientY - rect.top) * (plotHeight + 52) / rect.height;
      if (px < left - 5 || px > previousWidth - right + 5 || py < top - 5 || py > top + plotHeight + 5) return;
      const plotWidth = Math.max(1, previousWidth - left - right);
      const target = trendTime(bounds.start) + Math.max(0, Math.min(1, (px-left)/plotWidth)) * (trendTime(bounds.end)-trendTime(bounds.start));
      const bucket = buckets.find(item => target >= item.start - TREND_DAY/2 && target < item.end + TREND_DAY/2);
      if (!bucket) return;
      const nearest = bucket.days.reduce((a,b) => Math.abs(trendTime(a)-target) <= Math.abs(trendTime(b)-target) ? a : b);
      return shown.findIndex(record => record.date === nearest);
    };
    svg.addEventListener("pointermove", event => {
      const record = shown[dayAtPointer(event)];
      tooltip.hidden = !record;
      if (!record) return;
      const mark = event.target.closest("circle[aria-label]");
      if (hoverRecord !== record || hoverMark !== mark) {
        hoverRecord = record;
        hoverMark = mark;
        tooltipDate.setText(record.date);
        tooltipScores.setText(series.filter(([, key]) => !this.hiddenTrendSeries.includes(key) && Number.isFinite(record[key]))
          .map(([label, key]) => `${label} ${record[key]}/${SCORE_MAX}`).join(" · "));
        const detail = unit !== "day" && mark?.classList.contains("data-point") ? `Period mean · ${mark.getAttribute("aria-label")}` : "";
        tooltipPeriod.setText(detail);
        tooltipPeriod.hidden = !detail;
      }
      const rect = chart.getBoundingClientRect();
      const pointerX = event.clientX - rect.left, pointerY = event.clientY - rect.top;
      const { offsetWidth, offsetHeight } = tooltip;
      const preferredX = pointerX + 12 + offsetWidth <= chart.clientWidth ? pointerX + 12 : pointerX - offsetWidth - 12;
      tooltip.style.left = `${Math.max(0, preferredX)}px`;
      tooltip.style.top = `${Math.max(0, Math.min(pointerY + 12, chart.clientHeight - offsetHeight))}px`;
    });
    svg.addEventListener("pointerleave", () => { tooltip.hidden = true; });
    svg.addEventListener("keydown", event => {
      if (!shown.length || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const index = { ArrowLeft: selected - 1, ArrowDown: selected - 1, ArrowRight: selected + 1,
        ArrowUp: selected + 1, Home: 0, End: shown.length - 1 }[event.key];
      if (!Number.isInteger(index)) return;
      event.preventDefault();
      event.stopPropagation();
      if (index !== selected && index >= 0 && index < shown.length) { selectDate(index); redraw(); }
    });
    svg.addEventListener("click", event => {
      const index = dayAtPointer(event);
      if (index === undefined || index < 0) return;
      selectDate(index);
      redraw();
    });
    redraw();
    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver((entries) => {
        const width = entries[0]?.contentRect.width;
        if (width > 0) draw(width);
      });
      observer.observe(chart);
      this.chartObservers ||= new Map();
      this.chartObservers.set(svg, observer);
    }
  }

  renderEmotionBars(parent, top, colors) {
    if (!top.length) return;
    const section = parent.createDiv({ cls: "auto-mood-section" });
    section.createEl("h3", { text: "COMMON EMOTIONS" });
    const list = section.createDiv({ cls: "auto-mood-bars" });
    const max = top[0][1];
    for (const [emotion, count] of top) {
      const row = list.createDiv({ cls: "auto-mood-bar-row" });
      row.createDiv({ cls: "auto-mood-bar-label", text: emotion });
      const track = row.createDiv({ cls: "auto-mood-bar-track" });
      const bar = track.createDiv({ cls: "auto-mood-bar-fill" });
      bar.style.setProperty("background-color", colors.get(emotion), "important");
      bar.style.width = `${Math.max(8, (count / max) * 100)}%`;
      row.createDiv({ cls: "auto-mood-bar-count", text: String(count) });
    }
  }

  rankEmotions(records) {
    const totals = new Map();
    for (const record of records) for (const label of new Set(record.emotions || [])) totals.set(label, (totals.get(label) || 0) + 1);
    return [...totals].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  }

  emotionColor(label) {
    const key = label.trim().toLowerCase();
    const known = EMOTION_COLORS.get(key);
    if (known) return known;
    // Historical and custom labels use a stable color independent of the other labels shown.
    const hash = parseInt(sha256(key).slice(0, 8), 16);
    const hue = hash % 360;
    const saturation = 45 + ((hash >>> 9) % 30);
    const lightness = 58 + ((hash >>> 17) % 21);
    return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
  }

  renderEmotionComposition(parent, records, colors, range) {
    if (!records.length && !range) return;
    const section = parent.createDiv({ cls: "auto-mood-section auto-mood-composition" });
    section.createEl("h3", { text: "Composition over time" });
    const first = Date.parse(`${range?.start || records[0].date}T00:00:00Z`);
    const last = Date.parse(`${range?.end || records[records.length - 1].date}T00:00:00Z`);
    const day = 86400000, span = Math.floor((last - first) / day) + 1;
    const unit = range?.unit || trendDefaults(span).unit;
    const iso = trendDate;
    const labels = [...colors.keys()], grouped = new Map();
    // Sparse, very large custom intervals keep blank space for missing periods.
    const add = time => {
      const [a,b] = trendPeriod(time, unit), start = Math.max(first,a);
      if (!grouped.has(start)) grouped.set(start, { start, end: Math.min(last,b), counts: new Map(), total: 0, records: 0 });
      return Math.min(last,b) + day;
    };
    if (span <= 5000) for (let time = first; time <= last;) time = add(time);
    for (const record of records) {
      const time = trendTime(record.date);
      if (time < first || time > last) continue;
      add(time);
      const start = Math.max(first,trendPeriod(time,unit)[0]);
      const bucket = grouped.get(start);
      if (!bucket) continue;
      bucket.records++;
      for (const emotion of new Set(record.emotions || [])) {
        if (!colors.has(emotion)) continue;
        bucket.counts.set(emotion, (bucket.counts.get(emotion) || 0) + 1); bucket.total++;
      }
    }
    for (const date of range?.unscoredDates || []) {
      const time = trendTime(date);
      add(time);
      const bucket = grouped.get(Math.max(first,trendPeriod(time,unit)[0]));
      bucket.insufficient = (bucket.insufficient || 0) + 1;
    }
    const periodState = bucket => bucket.records ? "No displayed emotions recorded" : bucket.insufficient ? "Insufficient evidence" : "No scored records";
    const buckets = [...grouped.values()].sort((a, b) => a.start - b.start);
    section.createEl("p", { cls: "auto-mood-composition-caption", text: `Share of displayed emotion labels per ${unit}. Includes up to ${COMPOSITION_EMOTION_LIMIT} of the most frequent emotions in this date range. Gray periods have no displayed emotions. Lighter gray marks insufficient evidence.` });
    const legend = section.createEl("ul", { cls: "auto-mood-composition-legend", attr: { "aria-label": "Emotion colors" } });
    for (const [label, color] of colors) {
      const item = legend.createEl("li");
      const swatch = item.createEl("span", { cls: "auto-mood-composition-swatch", attr: { "aria-hidden": "true" } });
      // Inline priority prevents broad theme SVG/legend styles hiding colors.
      swatch.style.setProperty("background-color", color, "important");
      item.createEl("span", { text: label });
    }
    const chart = section.createDiv({ cls: "auto-mood-composition-chart" });
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "100%"); svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Emotion composition over time, from zero to one hundred percent. Exact counts and percentages are in Period details below.");
    chart.appendChild(svg);
    const draw = availableWidth => {
      const width = Math.max(240, Math.round(availableWidth)), height = 180, left = 39, right = width - 12, top = 15, bottom = height - 27;
      svg.replaceChildren(); svg.setAttribute("viewBox", `0 0 ${width} ${height}`); svg.setAttribute("height", String(height));
      const make = (tag, attrs, text, parent = svg) => {
        const node = document.createElementNS(svg.namespaceURI, tag);
        for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
        if (text !== undefined) node.textContent = text; parent.appendChild(node); return node;
      };
      const slot = (right - left) / span;
      const x = offset => left + (offset + .5) * slot;
      const y = value => bottom - value * (bottom - top) / 100;
      for (const value of [0, 50, 100]) {
        make("line", { x1: left, x2: right, y1: y(value), y2: y(value), stroke: "var(--amh-frame)", "stroke-width": 1, opacity: ".3" });
        make("text", { x: left - 6, y: y(value) + 4, "text-anchor": "end", fill: "var(--amh-text)", opacity: ".8", "font-size": 11 }, `${value}%`);
      }
      const tickFormatter = new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", timeZone: "UTC" });
      const ticks = [...new Set([0, Math.floor((span - 1) / 2), span - 1])];
      ticks.forEach((offset, index) => make("text", { x: x(offset), y: height - 7, "text-anchor": index === 0 ? "start" : index === ticks.length - 1 ? "end" : "middle", fill: "var(--amh-text)", opacity: ".8", "font-size": 11 }, tickFormatter.format(new Date(first + offset * day))));
      // Keep the same spacing between periods at every range.

      buckets.forEach((bucket, index) => {
        const columnWidth = Math.min(30, slot * ((bucket.end - bucket.start) / day + 1) * .7);
        const center = x(((bucket.start + bucket.end) / 2 - first) / day);
        if (!bucket.total) {
          const rect = make("rect", { x: center - columnWidth / 2, y: y(100), width: columnWidth, height: y(0) - y(100), fill: "#9ca3af", "data-period": iso(bucket.start), "data-column": index, "data-empty": "true" });
          rect.style.setProperty("fill", "#9ca3af", "important");
          if (bucket.insufficient) {
            rect.setAttribute("opacity", ".5");
            rect.setAttribute("data-insufficient", String(bucket.insufficient));
          }
          make("title", {}, `${iso(bucket.start)}${bucket.end === bucket.start ? "" : ` to ${iso(bucket.end)}`} · ${periodState(bucket)}`, rect);
          return;
        }
        let used = 0;
        for (const [label, color] of colors) {
          const count = bucket.counts.get(label) || 0;
          if (!count) continue;
          const percent = count / bucket.total * 100;
          const rect = make("rect", { x: center - columnWidth / 2, y: y(used + percent), width: columnWidth, height: y(used) - y(used + percent), fill: color, "data-period": iso(bucket.start), "data-emotion": label, "data-share": percent, "data-column": index });
          rect.style.setProperty("fill", color, "important");
          make("title", {}, `${iso(bucket.start)}${bucket.end === bucket.start ? "" : ` to ${iso(bucket.end)}`} · ${label}: ${count} labels (${percent.toFixed(1)}%)`, rect);
          used += percent;
        }
      });
    };
    draw(chart.clientWidth || 420);
    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(entries => { if (entries[0]?.contentRect.width > 0) draw(entries[0].contentRect.width); });
      observer.observe(chart); this.chartObservers ||= new Map(); this.chartObservers.set(svg, observer);
    }
    const details = section.createEl("details"); details.createEl("summary", { text: "Period details" });
    const list = details.createEl("ul", { cls: "auto-mood-composition-details" });
    for (const bucket of buckets) {
      const values = labels.filter(label => bucket.counts.has(label)).map(label => `${label}: ${bucket.counts.get(label)} (${(bucket.counts.get(label) / bucket.total * 100).toFixed(1)}%)`);
      list.createEl("li", { text: `${iso(bucket.start)}${bucket.end === bucket.start ? "" : ` to ${iso(bucket.end)}`}: ${values.join("; ") || (periodState(bucket))}.` });
    }
  }

  renderHistoryCards(parent, records) {
    const section = parent.createDiv({ cls: "auto-mood-section" });
    section.createEl("h3", { text: "DAY BY DAY" });
    const months = new Map();
    for (const record of [...records].sort((a, b) => b.date.localeCompare(a.date))) {
      const month = record.date.slice(0, 7);
      if (!months.has(month)) months.set(month, []);
      months.get(month).push(record);
    }
    const monthLabel = new Intl.DateTimeFormat(undefined, { month: "long", year: "numeric" });
    for (const [month, entries] of months) {
      const panel = section.createEl("details", { cls: "auto-mood-month" });
      const label = monthLabel.format(new Date(`${month}-01T12:00:00`));
      const summary = panel.createEl("summary");
      summary.createEl("span", { text: label });
      summary.createEl("span", { cls: "auto-mood-month-count", text: `${entries.length} ${entries.length === 1 ? "entry" : "entries"}` });
      let rendered = false;
      panel.addEventListener("toggle", () => {
        if (!panel.open || rendered) return;
        rendered = true;
        this.renderDayCards(panel, entries);
      });
    }
  }

  renderDayCards(parent, records) {
    const list = parent.createDiv({ cls: "auto-mood-history-list" });
    for (const record of records) {
      const card = list.createEl("article", { cls: "auto-mood-day", attr: { "aria-label": `Mood history for ${record.date}` } });
      const header = card.createDiv({ cls: "auto-mood-day-header" });
      const heading = header.createEl("h4", { cls: "auto-mood-day-date" });
      const monthPath = this.entryOutput === "monthly" ? this.monthlyPath(record.date.slice(0, 7)) : null;
      const entryPath = this.entryOutput === "daily" ? String(record.entryPath || (this.entriesFolder + "/" + record.date + ".md")).replace(/[.]md$/i, "") :
        monthPath && this.app?.vault?.getAbstractFileByPath?.(monthPath) instanceof TFile ? monthPath.replace(/[.]md$/i, "") + `#${record.date} (${record.dateBasis || LEGACY_DATE_BASIS})` : null;
      if (entryPath) {
        const link = heading.createEl("a", { text: record.date, cls: "internal-link", attr: { "aria-label": `Open mood entry for ${record.date}` } });
        link.setAttribute("data-href", entryPath);
        link.setAttribute("href", entryPath);
      } else heading.setText(record.date);
      const badges = header.createDiv({ cls: "auto-mood-day-badges" });
      badges.createEl("span", { cls: "auto-mood-badge", text: record.dateBasis === CURRENT_DATE_BASIS ? "Detected date" : record.dateBasis === HISTORICAL_DATE_BASIS ? "Previous creation date" : "Legacy date" });
      const analyzer = badges.createEl("span", { cls: "auto-mood-badge", text: record.analysisSource === "morning-pages-fallback" ? "Morning Pages fallback" : PROVIDERS.get(record.analysisSource)?.name || record.analysisSource || "none" });
      if (record.providerIssue?.message) analyzer.setAttribute("title", record.providerIssue.message);
      if (record.status === "insufficient" || hasNoEmotionalEvidence(record)) {
        card.createEl("p", { cls: "auto-mood-insufficient", text: "Insufficient evidence · no scores assigned" });
        card.createEl("p", { cls: "auto-mood-day-reading", text: record.summary || "No readable text was available for this date." });
        this.renderRecordDetails(card, record);
        continue;
      }
      const scores = card.createEl("dl", { cls: "auto-mood-day-scores" });
      for (const [label, property] of [["Mood", "moodScore"], ["Energy", "energyScore"], ["Connection", "connectionScore"], ["Intensity", "intensityScore"]]) {
        const metric = scores.createDiv({ cls: "auto-mood-day-metric" });
        metric.createEl("dt", { text: label });
        const value = metric.createEl("dd", { text: Number.isFinite(record[property]) ? `${record[property]}/${SCORE_MAX}` : "—" });
        if (property === "moodScore" && Number.isFinite(record[property])) {
          value.classList.add("auto-mood-score");
          value.dataset.scoreBand = String(Math.ceil(record[property] / 2));
        }
      }
      const emotions = card.createDiv({ cls: "auto-mood-day-emotions", attr: { "aria-label": "Emotions" } });
      for (const emotion of record.emotions || []) emotions.createEl("span", { cls: "auto-mood-emotion", text: emotion });
      card.createEl("p", { cls: "auto-mood-day-reading", text: record.summary || "No summary available." });
      this.renderRecordDetails(card, record);
    }
  }

  getDayComparison(date) {
    const record = this.records[date];
    if (!record || record.date !== date) return null;
    return { source: record.analysisSource, score: displayScores(record).moodScore, confidence: record.confidence,
      personal: this.settings.personalRatings?.[date],
      paths: [...(record.sourcePaths || [])], coverage: record.coverageLabel };
  }

  async previewActiveDay() {
    const date = this.getCreationDateForFile(this.app.workspace.getActiveFile());
    if (!date) return new Notice("Open an eligible dated note to preview its day.");
    try {
      const day = await this.gatherDate(date);
      day.assertCurrent();
      const remote = !day.localOnly && this.settings.enableGroq && day.analysisText.length >= this.settings.minimumCharacters;
      const modal = new Modal(this.app);
      modal.titleEl.setText("Analysis preview · " + date);
      modal.contentEl.createEl("p", { text: remote ? this.provider.name + " · potential user prompt. Nothing sent." : "No remote analysis for this day." });
      modal.contentEl.createEl("p", { text: day.coverageLabel });
      const list = modal.contentEl.createEl("ul");
      for (const path of day.sourcePaths) list.createEl("li", { text: path });
      modal.contentEl.createEl("pre", { text: remote ? this.groqPrompt(date, day.analysisText) : day.analysisText });
      modal.open();
    } catch {
      new Notice("Could not preview this day. Check the files and try again.");
    }
  }

  renderRecordDetails(card, record) {
    const details = card.createEl("details", { cls: "auto-mood-record-details" });
    details.createEl("summary", { text: "Signals and source notes" });
    if (record.dateBasis === CURRENT_DATE_BASIS) {
      const label = details.createEl("label", { text: "My mood · " });
      const select = label.createEl("select", { attr: { "aria-label": "My mood for " + record.date } });
      select.createEl("option", { text: "Unrated", attr: { value: "" } });
      for (let score = 1; score <= SCORE_MAX; score++) select.createEl("option", { text: score + "/10", attr: { value: String(score) } });
      select.value = String(this.settings.personalRatings?.[record.date] || "");
      select.addEventListener("change", async () => {
        const ratings = { ...this.settings.personalRatings };
        if (select.value) ratings[record.date] = Number(select.value);
        else delete ratings[record.date];
        await this.updateSetting("personalRatings", ratings);
      });
    }
    if (record.model) details.createEl("p", { text: "Analyzer · " + record.model });
    if (record.coverageLabel) details.createEl("p", { text: record.coverageLabel + (record.localOnly ? " · local only" : "") });
    if (record.confidence || record.confidenceReason) details.createEl("p", { text: `Confidence: ${record.confidence || "unspecified"}. ${record.confidenceReason || ""}` });
    const list = details.createEl("ul");
    for (const driver of record.drivers || []) list.createEl("li", { text: driver });
    for (const source of record.sourcePaths || []) {
      let path;
      try { path = vaultPath(source); } catch { continue; }
      const item = list.createEl("li");
      item.createEl("a", { text: path, cls: "internal-link", attr: { href: path, "data-href": path } });
    }
    if (record.providerIssue?.message) details.createEl("p", { text: record.providerIssue.message });
  }
}

class AutomaticMoodHistorySettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display() {
    const { containerEl } = this;
    containerEl.empty();
    containerEl.classList.add("auto-mood-settings");
    containerEl.createEl("h2", { text: "Automatic Mood History" });
    containerEl.createEl("p", {
      text: "Markdown notes use detected filename dates, or their creation date when undated. Choose which folders to analyze. New setups scan all eligible notes except in excluded folders. Local analysis works offline in Obsidian Desktop. Cloud analysis is optional."
    });
    const nav = containerEl.createEl("nav", { cls: "auto-mood-settings-nav", attr: { "aria-label": "Settings sections" } });
    const section = label => {
      const panel = containerEl.createEl("section", { cls: "auto-mood-settings-section", attr: { "aria-label": label } });
      const heading = panel.createEl("h3", { text: label, attr: { tabindex: "-1" } });
      const jump = nav.createEl("button", { text: label, attr: { type: "button" } });
      jump.addEventListener("click", () => {
        heading.focus();
        heading.scrollIntoView({ block: "start" });
      });
      return panel;
    };
    const notes = section("Notes & analysis");
    const updateScopeEditors = () => {
      const scanAll = this.plugin.settings.folderScope === "all";
      includeEditor.settingEl.hidden = scanAll;
      excludeEditor.settingEl.hidden = !scanAll;
    };
    new Setting(notes)
      .setName("Analysis scope")
      .addDropdown(dropdown => dropdown
        .addOptions({ include: "Include specific folders", all: "Scan all except excluded folders" })
        .setValue(this.plugin.settings.folderScope)
        .onChange(async value => {
          await this.plugin.updateSetting("folderScope", value);
          updateScopeEditors();
        }));
    const includeEditor = new Setting(notes)
      .setClass("auto-mood-setting-stacked")
      .setName("Include folders")
      .setDesc("Enter one vault-relative folder per line. Subfolders are included automatically. Use / for notes directly at the vault root. A blank list pauses note analysis.")
      .addTextArea((area) => area
        .setPlaceholder("Journal\nDaily Notes")
        .setValue(this.plugin.settings.includeFolders.join("\n"))
        .onChange(async (value) => {
          await this.plugin.updateFolderFilter("includeFolders", value);
        }));
    const excludeEditor = new Setting(notes)
      .setClass("auto-mood-setting-stacked")
      .setName("Exclude folders")
      .setDesc("Enter one vault-relative folder per line. Exclusions include subfolders. Use / for notes directly at the vault root. A blank list scans every eligible folder.")
      .addTextArea((area) => area
        .setPlaceholder("Work\nPrivate")
        .setValue(this.plugin.settings.excludeFolders.join("\n"))
        .onChange(async (value) => {
          await this.plugin.updateFolderFilter("excludeFolders", value);
        }));
    updateScopeEditors();
    let localDraft = (this.plugin.settings.localFolders || []).join("\n");
    new Setting(notes).setClass("auto-mood-setting-stacked").setName("Local-only folders")
      .setDesc("One included folder per line. A matching note keeps the entire day offline, including retries. You can also set mood-local-only: true in note properties. Save before adding private writing.")
      .addTextArea(area => area.setPlaceholder("Private").setValue(localDraft).onChange(value => { localDraft = value; }))
      .addButton(button => button.setButtonText("Save local rules").onClick(async () => {
        if (await this.plugin.updateSetting("localFolders", localDraft)) new Notice("Local-only folders saved.");
      }));
    new Setting(notes).setName("Hide fallback scores in trends").setDesc("Keep the full day history while filtering charts and summary cards.")
      .addToggle(toggle => toggle.setValue(Boolean(this.plugin.settings.hideFallbacks)).onChange(value => this.plugin.updateSetting("hideFallbacks", value)));
    new Setting(notes).setName("Sample long notes").setDesc("When the daily limit is reached, include the beginning, middle and end of longer notes. Off uses the beginning.")
      .addToggle(toggle => toggle.setValue(Boolean(this.plugin.settings.sampleLongNotes)).onChange(value => this.plugin.updateSetting("sampleLongNotes", value)));
    new Setting(notes).setName("Preview active note’s day").setDesc("View filtered text and sources without sending a request.")
      .addButton(button => button.setButtonText("Preview").onClick(() => this.plugin.previewActiveDay()));
    notes.createEl("p", {
      text: "Folder changes apply to future scans and reanalysis. Saved history is preserved; Analyze changed recalculates eligible dates. Remove older entries manually if you want to delete their previous results."
    });
    new Setting(notes)
      .setName("Ambiguous numeric dates")
      .setDesc("Choose how to read ambiguous filename dates. For example, Year–month–day reads 24-03-04 as March 4, 2024. Four-digit year-first dates and written month names are recognized automatically. Run Analyze changed notes to regroup affected days.")
      .addDropdown(dropdown => dropdown.addOptions({ skip: "Skip ambiguous dates", mdy: "Month–day–year", dmy: "Day–month–year", ymd: "Year–month–day" })
        .setValue(this.plugin.settings.numericDateOrder || "skip").onChange(async value => { await this.plugin.updateSetting("numericDateOrder", value); }));
    new Setting(notes)
      .setName("Analyze note changes automatically")
      .setDesc("Reanalyze the note's detected-date group after any included note changes.")
      .addToggle((toggle) => toggle
        .setValue(this.plugin.settings.autoAnalyze)
        .onChange(async (value) => {
          await this.plugin.updateSetting("autoAnalyze", value);
        }));
    new Setting(notes)
      .setName("Analyze on startup")
      .setDesc("Check all detected-date groups after Obsidian starts. Unchanged source hashes are skipped.")
      .addToggle((toggle) => toggle
        .setValue(this.plugin.settings.analyzeOnStartup)
        .onChange(async (value) => {
          await this.plugin.updateSetting("analyzeOnStartup", value);
        }));
    new Setting(notes)
      .setName("Analyze changed notes now")
      .addButton((button) => button.setButtonText("Run").setCta().onClick(() => {
        void this.plugin.analyzeAll({ force: false, forceGroq: false });
      }));
    const limits = notes.createEl("details");
    limits.createEl("summary", { text: "Advanced analysis limits" });
    for (const [name, key] of [["Wait after edits (ms)", "debounceMilliseconds"], ["Minimum characters", "minimumCharacters"], ["Maximum characters per day", "maxCharactersPerDay"]]) {
      const [min, max] = ANALYSIS_LIMITS[key];
      new Setting(limits).setName(name).setDesc("Whole number from " + min + " to " + max + ".")
        .addText(control => {
          const input = control.inputEl;
          input.type = "number";
          input.min = String(min);
          input.max = String(max);
          input.value = String(this.plugin.settings[key] ?? DEFAULT_SETTINGS[key]);
          input.setAttribute("aria-label", name);
          input.addEventListener("change", async () => {
            await this.plugin.updateSetting(key, input.value === "" ? NaN : Number(input.value));
            input.value = String(this.plugin.settings[key]);
          });
        });
    }
    const display = section("Dashboard");
    new Setting(display)
      .setName("Default dashboard range")
      .setDesc("Choose the range when opening the dashboard. Last used remembers your previous preset or custom dates.")
      .addDropdown(dropdown => dropdown.addOptions({
        last: "Last used", days7: "7 days", days14: "14 days", days30: "30 days", days60: "60 days",
        days90: "90 days", days180: "180 days", days365: "1 year", days0: "All"
      }).setValue(this.plugin.settings.defaultRange == null ? "last" : `days${this.plugin.settings.defaultRange}`)
        .onChange(async value => { await this.plugin.updateSetting("defaultRange", value === "last" ? null : Number(value.slice(4))); }));
    for (const [name, key] of [["Opening score scale", "trendScale"], ["Opening grouping", "trendGrouping"], ["Opening rolling average", "trendRolling"], ["Chart height", "trendHeight"]]) {
      new Setting(display).setName(name).addDropdown(dropdown => dropdown.addOptions(DASHBOARD_CHOICES[key])
        .setValue(this.plugin.settings[key] ?? DEFAULT_SETTINGS[key]).onChange(value => this.plugin.updateSetting(key, value)));
    }
    for (const [label, property] of [["Mood", "moodScore"], ["Energy", "energyScore"], ["Connection", "connectionScore"], ["Intensity", "intensityScore"]]) {
      new Setting(display).setName("Show " + label + " in trend")
        .addToggle(toggle => toggle.setValue(!this.plugin.hiddenTrendSeries.includes(property)).onChange(async visible => {
          const hidden = this.plugin.hiddenTrendSeries.filter(value => value !== property);
          if (!visible) hidden.push(property);
          await this.plugin.updateSetting("hiddenChartSeries", hidden);
        }));
    }
    for (const [key, name] of Object.entries(DASHBOARD_SECTIONS)) {
      new Setting(display).setName("Show " + name.toLowerCase()).addToggle(toggle => toggle
        .setValue(this.plugin.settings[key] !== false).onChange(value => this.plugin.updateSetting(key, value)));
    }
    const cloud = section("Cloud provider");
    const provider = this.plugin.provider;
    new Setting(cloud)
      .setName("API provider")
      .setDesc("Switching providers turns off cloud analysis until you enable it for the selected service.")
      .addDropdown(dropdown => dropdown.addOptions(Object.fromEntries([...PROVIDERS].map(([id, item]) => [id, item.name])))
        .setValue(this.plugin.providerId).onChange(async value => {
          const saving = this.plugin.updateSetting("provider", value);
          this.display();
          await saving;
        }));
    let keyInput;
    const keySetting = new Setting(cloud)
      .setName(`${provider.name} API key`)
      .setDesc(`Save to Obsidian secret storage (requires Obsidian 1.11.4+). The key is never saved in plugin data or notes. Desktop ${provider.env} takes precedence. Saving a key does not enable ${provider.name} or send notes.`)
      .addText(text => {
        keyInput = text;
        text.inputEl.type = "password";
        text.inputEl.autocomplete = "off";
        text.inputEl.spellcheck = false;
        text.inputEl.setAttribute("autocapitalize", "none");
        text.inputEl.setAttribute("aria-label", `${provider.name} API key`);
        text.inputEl.placeholder = `Paste a ${provider.name} API key`;
      })
      .addButton(button => button.setButtonText("Save key").onClick(() => {
        if (!keyInput.getValue().trim()) {
          new Notice(`Automatic Mood History: enter a ${provider.name} API key first.`);
          return;
        }
        if (this.plugin.setGroqKey(keyInput.getValue())) {
          keyInput.setValue("");
          new Notice(`Automatic Mood History: ${provider.name} key saved in Obsidian secret storage. Enable ${provider.name} analysis when you want to use it.`);
        }
      }))
      .addButton(button => button.setButtonText("Clear saved key").onClick(() => {
        if (this.plugin.setGroqKey("")) {
          keyInput.setValue("");
          new Notice(`Automatic Mood History: saved ${provider.name} key cleared. Any desktop ${provider.env} remains active.`);
        }
      }));
    if (typeof this.plugin.app?.secretStorage?.setSecret !== "function") {
      keySetting.setDesc(`Update to Obsidian 1.11.4 or newer to save a ${provider.name} key in Obsidian. Local analysis works without a key. You can also set ${provider.env}.`);
    }
    new Setting(cloud)
      .setName(`Enable ${provider.name} analysis`)
      .setDesc(`Only text from notes allowed by folder rules is sent to ${provider.name}. When ${provider.name} is off, fails or is paused, Morning Pages fallback scores new or changed writing. This setting is off by default.`)
      .addToggle((toggle) => toggle
        .setValue(this.plugin.settings.enableGroq)
        .onChange(async (value) => {
          await this.plugin.updateSetting("enableGroq", value);
        }));
    new Setting(cloud)
      .setName(`${provider.name} model`)
      .setDesc("Enter a model ID available to your API account.")
      .addText((text) => text
        .setValue(this.plugin.settings.model)
        .onChange(async (value) => {
          await this.plugin.updateSetting("model", value.trim() || provider.model);
        }));
    new Setting(cloud)
      .setName(`Retry fallback entries with ${provider.name}`)
      .setDesc(`Retry saved fallback results, including legacy entries using their original source notes. Successful cloud results are not rerun; missing sources and failed retries keep the existing result.`)
      .addButton((button) => button.setButtonText("Retry fallbacks").onClick(() => {
        void this.plugin.recoverFallbacksWithGroq();
      }));
    const history = section("History & storage");
    new Setting(history)
      .setName("Markdown history output")
      .setDesc("Monthly is the default and keeps one readable note per month with recovery records. Use Export months for existing history. Dashboard only creates no entry notes. Existing daily notes are preserved; Bases needs daily notes.")
      .addDropdown(dropdown => dropdown.addOptions({ daily: "Daily notes", monthly: "Monthly notes (recommended)", none: "Dashboard only" })
        .setValue(this.plugin.entryOutput).onChange(async value => {
          const saved = await this.plugin.updateSetting("entryOutput", value);
          dropdown.setValue(this.plugin.entryOutput);
          if (saved && value === "monthly") {
            try { new Notice(await this.plugin.exportMonthlyHistory()); }
            catch (error) { new Notice(`Automatic Mood History: ${error.message}`, 9000); }
          }
          if (saved && value === "daily") {
            try { await this.plugin.exportDailyHistory(); new Notice("Automatic Mood History: daily history exported. Existing notes were preserved."); }
            catch (error) { new Notice(`Automatic Mood History: ${error.message}`, 9000); }
          }
          if (saved && value === "none") {
            try { await this.plugin.ensureSupportFiles(); }
            catch (error) { new Notice(`Automatic Mood History: ${error.message}`, 9000); }
          }
        }));
    new Setting(history)
      .setName("Refresh monthly exports")
      .setDesc("Write already analyzed days to the Months folder. To add recent days, run Analyze changed notes now. Include the Months folder and plugin data in your backups; verify your sync service includes both.")
      .addButton(button => button.setButtonText("Export months").onClick(async () => {
        button.setDisabled(true).setButtonText("Exporting...");
        try { new Notice(await this.plugin.exportMonthlyHistory(), 9000); }
        catch (error) { new Notice(error.message, 12000); }
        finally { button.setDisabled(false).setButtonText("Export months"); }
      }));
    new Setting(history)
      .setName("Output folder")
      .setDesc("A nonempty vault-relative folder for generated history files.")
      .addText((text) => text.setValue(typeof this.plugin.settings.outputFolder === "string" ? this.plugin.settings.outputFolder : "")
        .onChange(async value => { await this.plugin.updateSetting("outputFolder", value); }));
    new Setting(history).setName("Restore from monthly notes")
      .setDesc("Recover saved records from existing monthly exports.")
      .addButton(button => button.setButtonText("Restore history").onClick(() => {
        void this.plugin.restoreMonthlyHistoryWithNotice();
      }));
    new Setting(history)
      .setName("Reset mood history")
      .setDesc("Clear all saved mood entries and rescan every note in your current analysis scope. Your settings, source notes and existing Markdown exports are kept.")
      .addButton((button) => button.setButtonText("Reset and rescan").onClick(async () => {
        if (!window.confirm("Clear all saved mood history and rescan with your current settings?")) return;
        try {
          await this.plugin.analyzeAll({ resetHistory: true, force: true });
        } catch (error) {
          new Notice("Automatic Mood History: reset and rescan could not finish. " + error.message, 9000);
        }
      }));
    const support = containerEl.createEl("footer", { cls: "auto-mood-settings-support" });
    support.createEl("p", {
      text: "If this plugin adds value for you and you would like to help support continued development, please use the button below:"
    });
    support.createEl("a", {
      cls: "auto-mood-settings-coffee",
      text: "Buy Me a Coffee",
      attr: { href: "https://buymeacoffee.com/remriel", target: "_blank", rel: "noopener noreferrer" }
    });
  }
}

module.exports = AutomaticMoodHistoryPlugin;
