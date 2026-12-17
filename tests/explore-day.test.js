const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const { fixtureHTML } = require("./layout-fixture");

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1160, height: 1000 } });
    const errors = [];
    page.on("pageerror", err => errors.push(err.message));
    await page.setContent(fixtureHTML());
    await page.evaluate(() => {
      const { plugin, configure, FixtureFile } = window.fixture;
      plugin.settings.hiddenChartSeries = ["intensityScore", "connectionScore"];
      configure({ count: 34 });
      const files = new Map();
      for (const row of Object.values(plugin.records)) {
        row.analysisSource = "local";
        const path = "Fictional/" + row.date + ".md";
        row.sourcePaths = [path];
        files.set(path, Object.assign(new FixtureFile(), { path }));
      }
      plugin.app.vault = { getAbstractFileByPath: path => files.get(path) };
      plugin.app.workspace = { getLeaf: () => ({ openFile: file => { window.lastSource = file.path; } }) };
      plugin.renderDashboard(document.getElementById("dashboard"));
    });
    const chart = page.locator(".auto-mood-svg").first();
    const jump = name => page.locator('[data-jump="' + name + '"]');
    const selected = page.locator(".auto-mood-trend-selection > strong");
    const dateRange = page.getByLabel("Date range", { exact: true });
    for (const [label, days] of [["2 years", 730], ["3 years", 1095]]) {
      await dateRange.selectOption({ label });
      assert.equal(await dateRange.inputValue(), String(days));
      assert.match(await page.locator(".auto-mood-chart-range").first().innerText(), /Grouped by month/);
      assert.match(await page.locator(".auto-mood-trend-title [aria-live]").innerText(), new RegExp("of " + days + " days scored"));
    }
    await dateRange.selectOption("0");
    await page.getByLabel("Group by", { exact: true }).selectOption("month");
    const shift = jump("shift");
    await shift.focus();
    await page.keyboard.press("Enter");
    assert.equal(await page.locator('.auto-mood-jumps [aria-current="true"]').count(), 1, "a low and a shift can share a day");
    assert.equal(await shift.getAttribute("aria-current"), "true");
    assert.equal(await shift.evaluate(el => document.activeElement === el), true);
    assert.match(await shift.innerText(), /2099-01-31/);
    assert.match(await selected.innerText(), /2099-01-31/);
    await page.getByRole("button", { name: "Open source note", exact: true }).click();
    assert.equal(await page.evaluate(() => window.lastSource), "Fictional/2099-01-31.md");
    await chart.focus();
    for (const [key, date] of [["ArrowRight","02-01"],["ArrowRight","02-03"],["ArrowLeft","02-01"],["Home","01-01"],["End","02-03"]]) {
      await page.keyboard.press(key);
      assert((await selected.innerText()).includes("2099-" + date), key);
      assert((await chart.getAttribute("aria-valuetext")).includes("2099-" + date));
      assert.equal(await chart.evaluate(el => document.activeElement === el), true);
    }
    await page.getByLabel("Explore metric").selectOption("energyScore");
    assert.match(await jump("high").getAttribute("aria-label"), /Energy/);
    await jump("high").click();
    assert.equal(await jump("high").getAttribute("aria-current"), "true");
    await page.evaluate(() => { fixture.plugin.settings.showDayExplorer = false; fixture.configure(); });
    assert.equal(await page.locator(".auto-mood-jumps").isVisible(), false);
    await page.evaluate(() => { fixture.plugin.settings.showDayExplorer = true; fixture.configure({ mode: "insufficient" }); });
    assert.equal(await page.locator(".auto-mood-jumps").isVisible(), false);
    assert.equal(await chart.getAttribute("tabindex"), null);
    assert.deepEqual(errors, []);
    console.log("PASS keyboard exploration, grouped selection, linked source, hidden and sparse states");
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
