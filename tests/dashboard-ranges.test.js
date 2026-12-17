const assert = require("node:assert/strict");
const { displayScores } = require("../src/sentiment-core");
const { Mood, Element } = require("./dashboard-dom-fixture");

const plugin = new Mood();
plugin.settings = { entryOutput: "none", outputFolder: "Mood History", enableGroq: false, autoAnalyze: false };
plugin.runtime = {}; plugin.chartObservers = new Map(); plugin.renderContainers = new Set(); plugin.app = {};
let savedRange;
plugin.savePluginData = async () => { savedRange = JSON.parse(JSON.stringify(plugin.runtime.lastDashboardRange)); };
plugin.records = {};
const day = 86400000, latest = Date.parse("2030-12-31T00:00:00Z");
const dateAt = offset => new Date(latest - offset * day).toISOString().slice(0, 10);
for (const [index, offset] of [400, 364, 180, 179, 89, 59, 29, 13, 7, 6, 0].entries()) {
  const date = dateAt(offset);
  plugin.records[date] = { date, status: "complete", dateBasis: "detected-note-date", moodScore: index % 5 + 1,
    energyScore: 3, connectionScore: 4, intensityScore: 2, emotions: ["joy"], summary: "Fictional", analysisSource: "local" };
}
// Simulate a synced vault where the latest day's source membership changed.
const changedDay = plugin.records[dateAt(0)];
Object.assign(changedDay, { scoreScale: 10, moodScore: 9 });
plugin.partitionHistory = records => ({
  current: records.filter(record => record !== changedDay), previous: [changedDay], legacy: []
});
const root = new Element(); root.rootConnected = true; plugin.renderContainers.add(root); plugin.renderDashboard(root);
const nodes = () => root.walk();
const byClass = name => nodes().filter(el => el.classList.contains(name));
const button = label => nodes().find(el => el.tagName === "button" && el.textContent === label);
const cards = () => byClass("auto-mood-card-value").map(el => el.textContent);
const chart = () => nodes().filter(el => el.tagName === "circle" && el.classList.contains("data-point") && el.getAttribute("data-series") === "moodScore");
const composition = () => byClass("auto-mood-composition-chart")[0];
const marks = () => composition().walk().filter(el => el.tagName === "rect");
const rangeSelect = element => element.walk().find(el => el.getAttribute("aria-label") === "Date range");
const activeIn = element => {
  const select = rangeSelect(element);
  return select.children.filter(option => option.value === select.value).map(option => option.textContent);
};
const active = () => activeIn(root);
const selectRange = label => {
  const select = rangeSelect(root);
  select.value = select.children.find(option => option.textContent === label).value;
  select.trigger("change");
};
const axisTicks = () => byClass("grid").map(line => Number(line.getAttribute("data-score")));
const axisBounds = () => { const ticks = axisTicks(); return [ticks[0], ticks.at(-1)]; };
const assertSingleAxis = () => {
  const ticks = axisTicks();
  assert(ticks.length > 1);
  assert.deepEqual(ticks, [...new Set(ticks)], "the chart draws one axis for all series");
};
const fullScaleButton = () => nodes().find(el => el.tagName === "button" && el.textContent.startsWith("Full scale"));
assert.equal(button("Shared Detail").getAttribute("aria-pressed"), "true");
assert.deepEqual(plugin.validateSettings({}).hiddenChartSeries, ["connectionScore", "intensityScore"]);
assert.deepEqual(plugin.validateSettings({ hiddenChartSeries: [] }).hiddenChartSeries, [], "a saved show-all preference survives reload");
assert.deepEqual(byClass("auto-mood-series-toggle").filter(el => el.getAttribute("aria-pressed") === "true").map(el => el.textContent), ["Mood", "Energy"]);
assert.deepEqual(active(), ["14 days"]);
for (const [label, span] of [["7 days", 7], ["14 days", 14], ["30 days", 30], ["60 days", 60], ["90 days", 90], ["180 days", 180], ["1 year", 365], ["All", 0]]) {
  selectRange(label);
  const visible = Object.values(plugin.records).filter(record => !span || record.date >= dateAt(span - 1));
  assert.deepEqual(active(), [label], `${label} is selected`);
  assertSingleAxis();
  assert.equal(byClass("auto-mood-chart-range")[0].textContent.includes("-day mean"), [60, 90, 365].includes(span), "rolling average follows the automatic preset");
  const detailTicks = axisTicks();
  const storedScores = JSON.stringify(plugin.records);
  fullScaleButton().trigger("click");
  assert.equal(fullScaleButton().getAttribute("aria-pressed"), "true");
  assertSingleAxis();
  assert.deepEqual(axisBounds(), [1, 10]);
  button("Shared Detail").trigger("click");
  assert.deepEqual(axisTicks(), detailTicks);
  assert.equal(JSON.stringify(plugin.records), storedScores);

  assert.equal(Number(cards()[0]), visible.length, `${label} updates the scored-days card`);
  assert.equal(Number(cards()[1]), Number((visible.reduce((sum, record) => sum + displayScores(record).moodScore, 0) / visible.length).toFixed(1)), `${label} updates averages`);
  assert.equal(chart().length, new Set(visible.map(record => require("../src/sentiment-core").trendPeriod(Date.parse(record.date), require("../src/sentiment-core").trendDefaults(span).unit)[0])).size, `${label} updates the trend chart`);
  assert(marks().some(rect => rect.getAttribute("data-emotion") === "joy"), `${label} updates composition`);
  if (span && span <= 90) {
    const columns = [...new Map(marks().map(rect => [Number(rect.getAttribute("data-column")), rect])).entries()]
      .sort(([a], [b]) => a - b).map(([, rect]) => rect);
    assert.equal(columns.length, span, `${label} has a column for every calendar day`);
    for (let i = 1; i < columns.length; i++) {
      const previousEnd = Number(columns[i - 1].getAttribute("x")) + Number(columns[i - 1].getAttribute("width"));
      assert(Number(columns[i].getAttribute("x")) - previousEnd > 0, `${label} has a gap between columns`);
      const slot = Number(columns[i].getAttribute("x")) - Number(columns[i - 1].getAttribute("x"));
      assert(Math.abs(Number(columns[i].getAttribute("width")) - Math.min(30, Math.max(1, slot * .7))) < 1e-6, `${label} uses the same width rule as 180 days`);
    }
  }
  if (span === 180) {
    assert.equal(marks().length, 27, "180 days creates 26 seven-day periods including a partial final period");
    assert(marks().some(rect => rect.getAttribute("data-empty") === "true"), "missing weeks are gray placeholders");
    assert.equal(marks()[0].getAttribute("data-period"), dateAt(179));
    assert(chart().some(circle => circle.getAttribute("aria-label").includes(dateAt(179))), "the 180-day boundary is inclusive");
    assert(!chart().some(circle => circle.getAttribute("aria-label").includes(dateAt(180))), "the day before the boundary is excluded");
  }
}
const arrow = name => nodes().find(el => el.getAttribute("aria-label") === name);
const previous = () => arrow("Previous period");
const next = () => arrow("Next period");
const datesShown = () => byClass("auto-mood-chart-range")[0].textContent;
selectRange("60 days");
assert(next().disabled);
previous().trigger("click");
assert(datesShown().includes(dateAt(119) + " to " + dateAt(60)));
assert.deepEqual(active(), ["60 days"]);
assert.equal(Number(cards()[0]), 1);
assert.equal(chart().length, 1);
assert.equal(marks().length, 60);
plugin.refreshRenderers();
assert(datesShown().includes(dateAt(119) + " to " + dateAt(60)));
next().trigger("click");
assert(datesShown().includes(dateAt(59) + " to " + dateAt(0)));
assert(next().disabled);
selectRange("1 year");
previous().trigger("click");
assert(previous().disabled);
assert.equal(Number(cards()[0]), 1);
selectRange("All");
assert(previous().disabled && next().disabled);
// All keeps its selection and refreshes the card and plotted points after a source update.
const extra = dateAt(401); plugin.records[extra] = { ...plugin.records[dateAt(0)], date: extra };
plugin.refreshRenderers();
assert.deepEqual(active(), ["All"]); assert.equal(Number(cards()[0]), 12); assert(chart().length > 0 && chart().length < 12);
// Temporary detachment does not deregister the renderer; it receives updates before and after reattachment.
root.rootConnected = false; plugin.refreshRenderers(); assert(plugin.renderContainers.has(root));
root.rootConnected = true; plugin.records[dateAt(0)].moodScore = 5; plugin.refreshRenderers();
assert.deepEqual(active(), ["All"]); assert.equal(Number(cards()[0]), 12);
const second = new Element(); second.rootConnected = true;
plugin.renderContainers.add(second); plugin.renderDashboard(second);
root.rootConnected = false; plugin.refreshRenderers();
assert.equal(plugin.chartSeriesViews.size, 2, "redrawing a second dashboard keeps the detached dashboard's chart controls");
root.rootConnected = true; plugin.renderContainers.delete(second); plugin.disposeDashboard(second);
// Custom and invalid ranges update all components and retain valid selections across refreshes.
selectRange("Custom");
assert(previous().disabled && next().disabled);
const input = label => nodes().find(el => el.tagName === "input" && el.getAttribute("aria-label") === label);
input("Start date").value = dateAt(13); input("End date").value = dateAt(0);
let form = byClass("auto-mood-custom-range")[0]; form.trigger("submit");
assert.deepEqual(active(), ["Custom"]); assert.equal(Number(cards()[0]), 4); assert.equal(chart().length, 4);
assert.equal(marks().length, 14); assert.equal(marks().filter(x => x.getAttribute("data-empty") === "true").length, 10);
assert.deepEqual(plugin.runtime.lastDashboardRange, { custom: { start: dateAt(13), end: dateAt(0) } });
const customReopened = new Element(); customReopened.rootConnected = true; plugin.renderDashboard(customReopened);
assert.deepEqual(activeIn(customReopened), ["Custom"], "an unset default reopens the last custom range");
plugin.refreshRenderers(); assert.deepEqual(active(), ["Custom"]); assert.equal(Number(cards()[0]), 4); assert.equal(chart().length, 4);
input("Start date").value = "2031-01-01"; input("End date").value = "2030-01-01";
form = byClass("auto-mood-custom-range")[0]; form.trigger("submit");
assert(byClass("auto-mood-range-error")[0].textContent); assert.equal(Number(cards()[0]), 4);
input("Start date").value = "2028-01-01"; input("End date").value = "2028-01-02"; form.trigger("submit");
assert.equal(Number(cards()[0]), 0); assert.equal(chart().length, 0); assert.equal(marks().length, 2);
assert(marks().every(x => x.getAttribute("data-empty") === "true"));
assert(marks().every(x => x.getAttribute("fill") === "#9ca3af" && x.style.fill === "#9ca3af"), "empty periods use neutral gray even with theme overrides");
assert(byClass("auto-mood-composition-details")[0].textContent.includes("No scored records"));
selectRange("7 days"); assert.equal(Number(cards()[0]), 2); assert.equal(chart().length, 2);
assert.deepEqual(savedRange, { days: 7 }, "last used range is queued for persistence");
const lastReopened = new Element(); lastReopened.rootConnected = true; plugin.renderDashboard(lastReopened);
assert.deepEqual(activeIn(lastReopened), ["7 days"], "an unset default reopens the last preset");
const restarted = new Mood();
restarted.settings = { ...plugin.settings, defaultRange: null };
restarted.runtime = restarted.validateRuntime({ lastDashboardRange: savedRange });
restarted.records = plugin.records; restarted.app = {}; restarted.chartObservers = new Map(); restarted.renderContainers = new Set();
const afterRestart = new Element(); afterRestart.rootConnected = true; restarted.renderDashboard(afterRestart);
assert.deepEqual(activeIn(afterRestart), ["7 days"], "saved range survives plugin reload");
plugin.settings.defaultRange = 30;
const fixedReopened = new Element(); fixedReopened.rootConnected = true; plugin.renderDashboard(fixedReopened);
assert.deepEqual(activeIn(fixedReopened), ["30 days"], "an explicit opening range overrides the last used range");
plugin.settings.defaultRange = null;
assert.deepEqual(plugin.validateSettings({ defaultRange: 90 }).defaultRange, 90);
assert.equal(plugin.validateSettings({ defaultRange: 15 }).defaultRange, null);
// Switching presets and refreshing saved history both recompute the legend.
const legend = () => byClass("auto-mood-composition-legend")[0].children.map(item => item.textContent);
plugin.records[dateAt(13)].emotions = ["relief"];
plugin.refreshRenderers();
assert.deepEqual(legend(), ["joy"], "a 7-day preset omits emotions outside its range");
selectRange("14 days");
assert.deepEqual(legend(), ["joy", "relief"], "a wider preset includes the earlier emotion");
plugin.records[dateAt(13)].emotions = ["gratitude"];
plugin.refreshRenderers();
assert.deepEqual(legend(), ["joy", "gratitude"], "a live redraw reranks the active range");
console.log("PASS all dashboard ranges, live redraws, temporary detachment, custom form and complete composition periods");

// Inspect aggregate periods and original methods without touching the stored records.
plugin.records[dateAt(3)] = { date: dateAt(3), dateBasis: "detected-note-date", status: "insufficient" };
changedDay.analysisSource = "groq";
plugin.refreshRenderers();
selectRange("All");
const choose = (name, value) => {
  const control = nodes().find(node => node.tagName === "select" && node.getAttribute("aria-label") === name);
  control.value = value;
  control.trigger("change");
  return control;
};
const saved = JSON.stringify(plugin.records);
const period = nodes().find(node => node.getAttribute("aria-label") === "Explore period");
choose("Explore period", period.children[0].value);
assert(byClass("auto-mood-readout-date")[0].textContent.includes(extra));
choose("Scoring method", "groq · 1–10");
assert.equal(cards()[0], "1");
assert(byClass("auto-mood-chart-range")[0].textContent.includes("1 insufficient evidence"));
choose("Rolling average", "30");
selectRange("7 days");
assert(byClass("auto-mood-chart-range")[0].textContent.includes("30-day mean"));
choose("Scoring method", "");
choose("Group by", "day");
choose("Recorded date", "0");
assert(byClass("auto-mood-explorer-emotions")[0].textContent.includes("1–5"));
assert.equal(JSON.stringify(plugin.records), saved);
const path = nodes().find(node => node.tagName === "path" && node.getAttribute("data-series") === "moodScore");
assert.equal((path.getAttribute("d").match(/M/g) || []).length, 2, "missing calendar dates split the raw trace");

const plot = byClass("auto-mood-svg")[0];
plot.getBoundingClientRect = () => ({ left: 100, top: 50, width: 640, height: 272 });
plot.events.click[0]({ clientX: 726, clientY: 100 });
assert(byClass("auto-mood-readout-date")[0].textContent.includes(dateAt(0)), "click maps from viewport coordinates to requested calendar bounds");

// Keep the detail scale stable across the explorer and include only visible, in-range scores.
const scoreRecords = [
  ["2040-01-01", 1, 1], ["2040-01-02", 5, 10], ["2040-01-03", 5, 10],
  ["2040-01-04", 9, 10], ["2040-01-05", 5, 10], ["2040-01-06", 5, 10],
  ["2040-01-07", 5, 10], ["2040-01-08", 5, 10], ["2040-01-09", 10, 10]
];
plugin.partitionHistory = records => ({ current: records, previous: [], legacy: [] });
plugin.records = Object.fromEntries(scoreRecords.map(([date, moodScore, energyScore]) => [date, {
  date, moodScore, energyScore, scoreScale: 10, status: "complete", dateBasis: "detected-note-date",
  analysisSource: "local", emotions: ["joy"]
}]));
plugin.settings.hiddenChartSeries = ["energyScore", "connectionScore", "intensityScore"];
plugin.refreshRenderers();
const setCustom = (start, end) => {
  selectRange("Custom");
  input("Start date").value = start;
  input("End date").value = end;
  byClass("auto-mood-custom-range")[0].trigger("submit");
};
setCustom("2040-01-02", "2040-01-08");
choose("Group by", "month");
choose("Rolling average", "7");
assert.deepEqual(axisBounds(), [4, 10], "the preceding score of one stays out of all bucket marks");
assert.equal(byClass("latest-actual").length, 0, "the latest record is outside the custom range");
assert(byClass("trend-extreme").some(dot => dot.getAttribute("aria-label").includes("Mood 9/10") && dot.getAttribute("aria-label").includes("2040-01-04")));
const aggregatedAxis = axisTicks();
choose("Recorded date", "2");
assert.deepEqual(axisTicks(), aggregatedAxis, "exploring an in-range outlier leaves the axis stable");
setCustom("2040-01-05", "2040-01-08");
assert.deepEqual(axisBounds(), [4, 6], "flat scores have useful headroom");
assert.equal(byClass("trend-extreme").length, 0);
plugin.settings.hiddenChartSeries = ["connectionScore", "intensityScore"];
plugin.updateChartSeriesVisibility();
assertSingleAxis();
assert.deepEqual(axisBounds(), [4, 10], "the visible energy scores widen the shared chart axis");
plugin.settings.hiddenChartSeries = ["energyScore", "connectionScore", "intensityScore"];
plugin.updateChartSeriesVisibility();
assert.deepEqual(axisBounds(), [4, 6]);
setCustom("2040-01-05", "2040-01-09");
assert.deepEqual(axisBounds(), [4, 10]);
const ring = byClass("latest-actual")[0];
assert(ring.getAttribute("aria-label").includes("Mood 10/10") && ring.getAttribute("aria-label").includes("2040-01-09"));
assert.equal(ring.getAttribute("cx"), byClass("date-label").at(-1).getAttribute("x"), "the latest ring is at the actual end date");
choose("Recorded date", "0");
assert.equal(byClass("latest-actual")[0].getAttribute("aria-label"), ring.getAttribute("aria-label"), "the ring stays on the latest record while another day is explored");
setCustom("2040-01-05", "2040-01-05");
assert.deepEqual(axisBounds(), [4, 6], "the single-point custom range stays visible");
assert.equal(chart().length, 1);
setCustom("2040-01-10", "2040-01-11");
assert.equal(byClass("auto-mood-svg")[0].getAttribute("hidden"), "");
assert(byClass("auto-mood-chart-empty").some(element => !element.hidden && element.textContent === "No scored days in this range."));
setCustom("2040-01-05", "2040-01-06");
plugin.settings.hiddenChartSeries = ["moodScore", "energyScore", "intensityScore"];
plugin.updateChartSeriesVisibility();
assert(byClass("auto-mood-chart-empty").some(element => !element.hidden && element.textContent === "No scores for the visible metrics in this range."));
plugin.settings.hiddenChartSeries.push("connectionScore");
plugin.updateChartSeriesVisibility();
assert(byClass("auto-mood-chart-empty").some(element => !element.hidden && element.textContent.includes("All lines are hidden")));
console.log("PASS shared detail, full scale, stable axes, hidden series, extrema, latest date and empty states");

{
  // Hidden fallback scores are not missing days. Count each date exactly once.
  const demo = new Mood();
  demo.settings = { enableGroq: false, hideFallbacks: true, defaultRange: 7 };
  demo.runtime = {}; demo.app = {};
  demo.records = {};
  const el = new Element(); el.rootConnected = true;
  demo.renderDashboard(el);
  assert.match(el.textContent, /Analyze changed/);
  for (const [offset, source] of ["local", "local-fallback", "none", "groq"].entries()) {
    const date = dateAt(offset);
    demo.records[date] = { date, dateBasis: "detected-note-date", analysisSource: source,
      scoreScale: 10, status: source === "none" ? "insufficient" : "complete",
      moodScore: source === "none" ? null : 6, emotions: ["joy"] };
  }
  const summary = () => el.walk().find(node => node.classList.contains("auto-mood-chart-range")).textContent;
  demo.renderDashboard(el);
  assert.match(summary(), /1 filtered/);
  assert.match(summary(), /3 missing/);
  assert.match(el.textContent, /2 of 7 days scored/);
  const filter = el.walk().find(node => node.getAttribute("aria-label") === "Scoring method");
  filter.value = filter.children.find(option => option.value.startsWith("groq")).value;
  filter.trigger("change");
  assert.match(summary(), /2 filtered/);
  assert.match(summary(), /3 missing/);
  assert.match(el.textContent, /1 of 7 days scored/);
  filter.value = ""; filter.trigger("change");
  demo.settings.hideFallbacks = false;
  demo.renderDashboard(el);
  assert.doesNotMatch(summary(), /0 filtered/);
  assert.match(el.textContent, /3 of 7 days scored/);
  console.log("PASS range coverage separates filtered, insufficient and absent days");
}

{
  const demo = new Mood();
  demo.settings = { enableGroq: false, defaultRange: 14, trendGrouping: "month", hiddenChartSeries: ["connectionScore", "intensityScore"] };
  demo.runtime = {}; demo.app = {};
  demo.records = {};
  const el = new Element(); el.rootConnected = true;
  const find = key => el.walk().find(node => node.classList.contains("auto-mood-" + key));
  const jump = kind => el.walk().find(node => node.getAttribute("data-jump") === kind);
  const date = () => find("trend-selection").textContent;
  for (const [offset, mood, energy, source = "local"] of [[8,1,6], [5,9,4], [4,8,null], [3,4,5], [2,9,9,"groq"], [0,3,7]]) {
    demo.records[dateAt(offset)] = { date: dateAt(offset), dateBasis: "detected-note-date",
      scoreScale: 10, status: "complete", moodScore: mood, energyScore: energy, emotions: ["joy"], analysisSource: source };
  }
  const snapshot = JSON.stringify(demo.records);
  demo.renderDashboard(el);
  assert(find("jumps"), "Jump to individual days even on a grouped chart");
  jump("high").trigger("click"); assert(date().includes(dateAt(2)), "ties prefer the most recent maximum");
  jump("low").trigger("click"); assert(date().includes(dateAt(8)));
  jump("shift").trigger("click"); assert(date().includes(dateAt(3)), "compare adjacent days from the same method only");
  assert.match(jump("shift").textContent, /8.*4/);
  jump("latest").trigger("click"); assert(date().includes(dateAt(0)));
  const metric = find("jump-metric");
  metric.value = "energyScore"; metric.trigger("change");
  assert(jump("shift").hidden, "don't bridge a missing metric");
  jump("low").trigger("click"); assert(date().includes(dateAt(5)));
  demo.settings.hiddenChartSeries.push("energyScore");
  demo.updateChartSeriesVisibility();
  assert.equal(metric.value, "moodScore");
  const method = el.walk().find(node => node.getAttribute("aria-label") === "Scoring method");
  method.value = method.children.find(option => option.value.startsWith("groq")).value;
  method.trigger("change");
  assert(jump("high").hidden && jump("low").hidden && jump("shift").hidden, "no false extremes on sparse days");
  demo.renderDashboard(el);
  assert(jump("high").hidden, "the scoring filter survives a renderer refresh");
  assert.equal(JSON.stringify(demo.records), snapshot);
  console.log("PASS jump to daily highlights, latest ties, gaps, method and metric filters");
}


{
  const history = new Mood();
  history.settings = history.validateSettings({});
  history.runtime = {};
  history.app = {};
  history.chartObservers = new Map();
  history.renderContainers = new Set();
  history.savePluginData = async () => {};
  history.records = {};
  for (const offset of [0, 729, 730, 1094, 1095, 1460]) {
    const date = dateAt(offset);
    history.records[date] = { date, status: "complete", dateBasis: "detected-note-date", moodScore: 3,
      energyScore: 3, connectionScore: 3, intensityScore: 3, emotions: ["joy"], analysisSource: "local" };
  }
  const panel = new Element(); panel.rootConnected = true;
  history.renderDashboard(panel);
  assert.deepEqual(rangeSelect(panel).children.map(option => option.textContent),
    ["7 days", "14 days", "30 days", "60 days", "90 days", "180 days", "1 year", "2 years", "3 years", "All", "Custom"]);
  assert.deepEqual(activeIn(panel), ["14 days"]);
  const contents = () => panel.walk().find(el => el.classList.contains("auto-mood-chart-range")).textContent;
  const scored = () => Number(panel.walk().find(el => el.classList.contains("auto-mood-card-value")).textContent);
  for (const [label, span, count] of [["2 years", 730, 2], ["3 years", 1095, 4]]) {
    const select = rangeSelect(panel);
    select.value = select.children.find(option => option.textContent === label).value;
    select.trigger("change");
    assert.deepEqual(activeIn(panel), [label]);
    assert(contents().includes(dateAt(span - 1) + " to " + dateAt(0)), "inclusive current period");
    assert(contents().includes("Grouped by month"), "multi-year defaults to monthly grouping");
    assert.equal(scored(), count, "the day before the lower boundary is excluded");
    const previousPeriod = panel.walk().find(el => el.getAttribute("aria-label") === "Previous period");
    previousPeriod.trigger("click");
    assert(contents().includes(" to " + dateAt(span)), "previous period does not overlap");
    const nextPeriod = panel.walk().find(el => el.getAttribute("aria-label") === "Next period");
    nextPeriod.trigger("click");
    assert.equal(scored(), count);
    assert.deepEqual(history.validateRuntime({ lastDashboardRange: { days: span } }).lastDashboardRange, { days: span });
    assert.equal(history.validateSettings({ defaultRange: span }).defaultRange, span);
    const reopened = new Element(); reopened.rootConnected = true;
    history.renderDashboard(reopened);
    assert.deepEqual(activeIn(reopened), [label], "the dropdown reopens on the last range");
  }
  console.log("PASS 2-year and 3-year dropdown ranges, boundaries, navigation and persistence");
}
