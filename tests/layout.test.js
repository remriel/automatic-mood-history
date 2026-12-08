const assert = require("assert");
const { chromium } = require("playwright");
const { fixtureHTML } = require("./layout-fixture");

async function expandMonths(page) {
  await page.locator(".auto-mood-month").evaluateAll(panels => panels.forEach(panel => {
    panel.open = true;
    panel.dispatchEvent(new Event("toggle"));
  }));
}

async function inspectLayout(page, label) {
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  const issues = await page.evaluate(() => {
    const pane = document.getElementById("pane");
    const bounds = pane.getBoundingClientRect();
    const elements = [document.documentElement, document.body, pane, ...pane.querySelectorAll("*")];
    return elements.flatMap(element => {
      if (!(element instanceof HTMLElement) && !element.classList?.contains("auto-mood-svg")) return [];
      const rect = element.getBoundingClientRect();
      if (!rect.width || !rect.height) return [];
      const name = element.className?.baseVal || element.className || element.tagName;
      const failures = [];
      if (element.clientWidth && element.scrollWidth > element.clientWidth + 1) failures.push(`${name}: scrollWidth ${element.scrollWidth} > ${element.clientWidth}`);
      if (pane.contains(element) && (rect.left < bounds.left - 1 || rect.right > bounds.right + 1)) failures.push(`${name}: outside pane bounds`);
      // Native single-line form controls have UA overflow clipping; the
      // surrounding layout must reflow, not turn an input into multiline text.
      if (element instanceof HTMLElement && !["INPUT", "TEXTAREA", "SELECT"].includes(element.tagName) && pane.contains(element) && ["hidden", "clip"].includes(getComputedStyle(element).overflowX)) failures.push(`${name}: content hidden instead of reflowed`);
      return failures;
    });
  });
  assert.deepStrictEqual(issues, [], label);
  const clippedLabels = await page.evaluate(() => Array.from(document.querySelectorAll('.auto-mood-svg text')).flatMap(text => {
    const box = text.getBBox();
    const viewport = text.ownerSVGElement.viewBox.baseVal;
    return box.x < -1 || box.x + box.width > viewport.width + 1 || box.y < -1 || box.y + box.height > viewport.height + 1 ? [text.textContent] : [];
  }));
  assert.deepStrictEqual(clippedLabels, [], `${label}: SVG labels remain inside the plot viewport`);
  await page.evaluate(() => {
    for (const el of document.querySelectorAll('.auto-mood-dashboard,.auto-mood-section,.auto-mood-chart,.auto-mood-day')) {
      el.scrollLeft = 500;
      if (el.scrollLeft !== 0) throw new Error(`${el.className} accepts horizontal scrolling`);
    }
  });
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.setContent(fixtureHTML());
    assert.deepStrictEqual(errors, [], "fixture loaded without script errors");
    const noteWidths = await page.evaluate(() => {
      const style = document.createElement("style");
      style.textContent = `
        #note-width-fixture { width: 1000px; --file-line-width: 700px; }
        .is-readable-line-width .markdown-preview-sizer,
        .is-readable-line-width .cm-sizer { max-width: var(--file-line-width); }
      `;
      document.head.append(style);
      const notes = document.createElement("div");
      notes.id = "note-width-fixture";
      notes.innerHTML = `
        <div class="markdown-preview-view is-readable-line-width">
          <div class="markdown-preview-sizer"><div class="auto-mood-render-root"></div></div>
        </div>
        <div class="markdown-source-view mod-cm6 is-readable-line-width">
          <div class="cm-sizer"><div class="cm-lang-automatic-mood-history"></div></div>
        </div>
        <div class="markdown-preview-view is-readable-line-width">
          <div class="markdown-preview-sizer"></div>
        </div>
        <div class="markdown-source-view mod-cm6 is-readable-line-width">
          <div class="cm-sizer"></div>
        </div>
      `;
      document.body.append(notes);
      const widths = [...notes.querySelectorAll(".markdown-preview-sizer, .cm-sizer")]
        .map(sizer => sizer.clientWidth);
      notes.remove();
      style.remove();
      return widths;
    });
    assert.deepStrictEqual(noteWidths, [1000, 1000, 700, 700],
      "dashboard notes fill the pane in Reading view and Live Preview while ordinary notes stay readable");
    for (const theme of ["light", "dark"]) {
      for (const width of [240, 280, 320, 360, 390, 480, 620, 760, 1024, 1440]) {
        await page.evaluate(options => fixture.configure(options), { theme, paneWidth: width, count: 32, longText: true });
        assert.strictEqual(await page.locator(".auto-mood-day").count(), 0, "month cards are lazy and collapsed by default");
        await expandMonths(page);
        await inspectLayout(page, `${theme} ${width}px pane inside a 1600px window`);
        assert.strictEqual(await page.locator(".auto-mood-day").count(), 32, "all days remain available");
        await page.getByRole("combobox", { name: "Date range" }).selectOption("0");
        const pointCounts = await page.evaluate(() => ({ expected: Object.values(fixture.plugin.records).filter(r => r.dateBasis === 'detected-note-date' && r.status === 'complete').length * 4, actual: document.querySelectorAll('.auto-mood-svg .data-point').length }));
        assert(pointCounts.actual > 0 && pointCounts.actual < pointCounts.expected, "monthly aggregation reduces chart marks");
        const graph = await page.locator(".auto-mood-svg").evaluate(svg => ({ width: svg.viewBox.baseVal.width, cssWidth: svg.clientWidth, labels: svg.querySelectorAll(".date-label").length }));
        assert(Math.abs(graph.width - graph.cssWidth) <= 5, "chart redraws for its actual width");
        assert(graph.labels <= Math.max(2, Math.floor(graph.width / 70)), "dense date labels do not collide");
      }
    }
    await page.getByRole("button", { name: "Full scale (1–10)", exact: true }).click();
    const grids = page.locator('.auto-mood-svg .grid');
    const fullMin = await grids.first().getAttribute("y1");
    const fullMax = await grids.last().getAttribute("y1");
    assert.equal(Number(fullMin) - Number(fullMax), 220, "the desktop plot has 220 CSS pixels of score height");
    await page.getByRole("button", { name: "Shared Detail", exact: true }).click();
    const beforeHover = await grids.evaluateAll(lines => lines.map(line => line.getAttribute("y1")));
    const beforeHoverDate = await page.locator('.auto-mood-trend-selection > strong').innerText();
    await page.locator('.auto-mood-svg .data-point').first().hover();
    const tooltip = page.locator('.auto-mood-trend-tooltip');
    assert(await tooltip.isVisible(), 'hovering a chart point shows a tooltip');
    assert.match(await tooltip.innerText(), /2099-\d\d-\d\d/);
    assert.match(await tooltip.innerText(), /Mood \d+\/10/);
    assert.equal(await page.locator('.auto-mood-trend-selection > strong').innerText(), beforeHoverDate, 'hover leaves the selected date unchanged');
    assert.deepEqual(await grids.evaluateAll(lines => lines.map(line => line.getAttribute("y1"))), beforeHover, "hover leaves the shared scale stable");
    await page.getByRole('combobox', { name: 'Date range' }).hover();
    assert(!(await tooltip.isVisible()), 'leaving the chart hides the tooltip');
    await page.evaluate(() => {
      const records = Object.values(fixture.plugin.records).filter(r => r.dateBasis === 'detected-note-date' && r.status === 'complete').sort((a, b) => a.date.localeCompare(b.date));
      records[0].intensityScore = null;
      records[1].intensityScore = 10;
      records[1].energyScore = 10;
      records[2].intensityScore = null;
      fixture.plugin.renderDashboard(document.getElementById('dashboard'));
      const range = document.querySelector('select[aria-label="Date range"]');
      range.value = '0';
      range.dispatchEvent(new Event('change'));
      const group = document.querySelector('[aria-label="Group by"]'); group.value = 'day'; group.dispatchEvent(new Event('change'));
      const svg = document.querySelector('.auto-mood-svg');
      const marks = [...svg.querySelectorAll('circle[data-series="intensityScore"]')];
      if (marks.length !== records.length - 2) throw new Error('Missing intensity is omitted rather than plotted as zero');
      const mark = marks[0];
      if (!mark.getAttribute('aria-label').includes(records[1].date + ': Intensity 10/10')) throw new Error('Intensity accessible label uses saved score and date');
      const top = Number(svg.querySelector('.grid[data-score="10"]').getAttribute('y1'));
      if (Number(mark.getAttribute('cy')) !== top) throw new Error('Intensity ten aligns with the top gridline');
      if (svg.querySelectorAll('.grid[data-score="10"]').length !== 1) throw new Error('All metrics share one axis');
      const energy = [...svg.querySelectorAll('circle[data-series="energyScore"]')].find(point => point.getAttribute('cx') === mark.getAttribute('cx'));
      if (energy?.getAttribute('cy') !== mark.getAttribute('cy')) throw new Error('Equal scores on the same date overlap across metrics');
      if (!document.querySelector('.auto-mood-cards').textContent.includes('AVG INTENSITY')) throw new Error('Intensity average is present');
      const traces = [...svg.querySelectorAll('.series')];
      if (traces.length !== 4 || traces.some(t => getComputedStyle(t).strokeDasharray !== 'none')) throw new Error('Each series has a solid line');
      if ([...document.querySelectorAll('.auto-mood-legend-swatch')].some(swatch => getComputedStyle(swatch).borderTopStyle !== 'solid')) throw new Error('Legend swatches match the solid lines');
      const intensityPath = svg.querySelector('.series[data-series="intensityScore"]').getAttribute('d');
      if ((intensityPath.match(/M/g) || []).length < 2) throw new Error('A missing score breaks the intensity line');
      if (![...document.querySelectorAll('.auto-mood-chart-legend li')].some(li => li.textContent === 'Intensity')) throw new Error('Intensity legend is visible');
      if (!svg.getAttribute('aria-label').includes('intensity')) throw new Error('Accessible chart description includes intensity');
      const picker = document.querySelector('.auto-mood-explorer-picker select');
      picker.value = '2';
      picker.dispatchEvent(new Event('change', { bubbles: true }));
      if (!document.querySelector('.auto-mood-readout-value[data-metric="intensityScore"]').textContent.includes('—')) throw new Error('Missing selected score is shown in the readout');
      if (svg.querySelectorAll('.selected-point').length !== 3) throw new Error('Missing score has no selected point');
    });
    await page.evaluate(() => {
      fixture.configure({ paneWidth: 680, count: 6 });
      const records = Object.values(fixture.plugin.records);
      const excludedDate = records[0].date;
      records[0].summary = "No explicit emotional content was provided, making assessment uncertain.";
      records[0].confidenceReason = "No content was provided for analysis, so the emotional state cannot be determined.";
      fixture.plugin.records = fixture.plugin.validateRecords(fixture.plugin.records);
      fixture.plugin.renderDashboard(document.getElementById("dashboard"));
      const range = document.querySelector('select[aria-label="Date range"]');
      range.value = '14';
      range.dispatchEvent(new Event('change'));
      const group = document.querySelector('[aria-label="Group by"]');
      group.value = 'day';
      group.dispatchEvent(new Event('change'));
      const marks = [...document.querySelectorAll(".auto-mood-svg .data-point")];
      if (marks.length !== 20) throw new Error("Exempt date must have zero chart points");
      if (marks.some(mark => mark.getAttribute("aria-label")?.includes(excludedDate))) throw new Error("Exempt date plotted");
      document.querySelectorAll(".auto-mood-month").forEach(panel => { panel.open = true; panel.dispatchEvent(new Event("toggle")); });
      if (!document.querySelector(".auto-mood-insufficient")) throw new Error("Exempt date must show no scores in the history");
      if (!document.querySelector(".auto-mood-cards")?.textContent.includes("5")) throw new Error("Scored count must exclude exempt date");
    });
    await page.setViewportSize({ width: 640, height: 1000 });
    await page.evaluate(() => { document.body.style.zoom = '2'; fixture.configure({ paneWidth: 320, longText: true }); });
    await inspectLayout(page, "200% CSS zoom, including SVG text, in a narrow pane");
    await page.evaluate(() => { document.body.style.zoom = '1'; });
    await page.setViewportSize({ width: 1600, height: 1000 });
    for (const options of [
      { paneWidth: 280, mode: "empty" }, { paneWidth: 320, mode: "insufficient", count: 8 },
      { paneWidth: 280, count: 1 }, { paneWidth: 320, count: 365, longText: true },
      { paneWidth: 280, largeText: true, longText: true }, { paneWidth: 390, largeText: true, settingsView: true },
      { paneWidth: 280, settingsView: true }
    ]) {
      await page.evaluate(options => fixture.configure(options), options);
      await inspectLayout(page, JSON.stringify(options));
    }
    await page.evaluate(() => fixture.configure({ paneWidth: 320 }));
    await page.evaluate(() => fixture.configure({ paneWidth: 320 }));
    // Check inclusive calendar boundaries and unchanged history.
    await page.evaluate(() => {
      fixture.configure({ paneWidth: 640, count: 10 });
      const values = Object.values(fixture.plugin.records);
      const dates = ['2099-01-31', '2099-02-01', '2099-02-02', '2099-03-18', '2099-03-19', '2099-03-20', '2099-03-25', '2099-03-26', '2099-03-27', '2099-04-01'];
      fixture.plugin.records = Object.fromEntries(values.map((record, i) => [dates[i], { ...record, date: dates[i], dateBasis: 'detected-note-date', status: 'complete' }]));
      fixture.plugin.renderDashboard(document.getElementById('dashboard'));
    });
    const rangeRecordsBefore = await page.evaluate(() => JSON.stringify(fixture.plugin.records));
    const historyBefore = await page.locator('.auto-mood-day').count();
    const windowDates = {
      '7 days': ['2099-03-26', '2099-03-27', '2099-04-01'],
      '14 days': ['2099-03-19', '2099-03-20', '2099-03-25', '2099-03-26', '2099-03-27', '2099-04-01'],
      '60 days': ['2099-02-01', '2099-02-02', '2099-03-18', '2099-03-19', '2099-03-20', '2099-03-25', '2099-03-26', '2099-03-27', '2099-04-01']
    };
    const windowCards = {
      '7 days': ['3', '4.0', '2.7', '2.0', '3.3'],
      '14 days': ['6', '3.3', '2.8', '3.0', '2.7'],
      '30 days': ['7', '3.4', '2.6', '2.9', '3.0'],
      '60 days': ['9', '3.2', '3.0', '2.9', '3.1'],
      '90 days': ['10', '3.0', '3.0', '3.0', '3.0'],
      '180 days': ['10', '3.0', '3.0', '3.0', '3.0'],
      '1 year': ['10', '3.0', '3.0', '3.0', '3.0'],
      'All': ['10', '3.0', '3.0', '3.0', '3.0']
    };
    await page.getByLabel('Group by', { exact: true }).selectOption('day');
    const chartDates = () => page.locator('.auto-mood-svg circle[data-series="moodScore"]').evaluateAll(nodes => nodes.map(node => node.getAttribute('aria-label').slice(0, 10)));
    const cardValues = () => page.locator('.auto-mood-card-value').allTextContents();
    await page.getByRole('combobox', { name: 'Date range' }).selectOption('14');
    assert.equal(await page.getByRole('combobox', { name: 'Date range' }).inputValue(), '14', '14 days is selected');
    assert.deepStrictEqual(await chartDates(), windowDates['14 days'], 'default includes the 14-day boundary');
    assert.deepStrictEqual(await cardValues(), windowCards['14 days'], 'default summary reflects the 14-day window');
    for (const label of ['7 days', '14 days', '30 days', '60 days', '90 days', '180 days', '1 year', 'All']) {
      const range = page.getByRole('combobox', { name: 'Date range' });
      await range.selectOption({ label });
      assert.equal(await range.locator('option:checked').textContent(), label);
      if (windowDates[label]) assert.deepStrictEqual(await chartDates(), windowDates[label], `${label} includes its boundary and excludes the previous day`);
      assert.deepStrictEqual(await cardValues(), windowCards[label], `${label} summary uses the same records as the chart`);
      assert.equal(await page.locator('.auto-mood-bar-count').first().textContent(), windowCards[label][0], `${label} emotions use the same recorded days`);
      assert.equal(await page.locator('.auto-mood-readout-date .auto-mood-readout-score').innerText(), '2099-04-01');
    }
    const dateRange = page.getByRole('combobox', { name: 'Date range' });
    const previousPeriod = page.getByRole('button', { name: 'Previous period' });
    const nextPeriod = page.getByRole('button', { name: 'Next period' });
    await dateRange.selectOption('60');
    assert(await nextPeriod.isDisabled());
    await previousPeriod.click();
    assert.deepStrictEqual(await chartDates(), ['2099-01-31']);
    assert.equal(await dateRange.inputValue(), '60');
    await nextPeriod.click();
    assert.deepStrictEqual(await chartDates(), windowDates['60 days']);
    await page.getByRole('combobox', { name: 'Date range' }).selectOption('custom');
    await page.getByLabel('Start date', { exact: true }).fill('2099-03-25');
    await page.getByLabel('End date', { exact: true }).fill('2099-03-27');
    await page.getByRole('button', { name: 'Apply range', exact: true }).click();
    assert.deepStrictEqual(await chartDates(), ['2099-03-25', '2099-03-26', '2099-03-27'], 'custom boundaries are inclusive');
    assert.equal((await cardValues())[0], '3');
    assert.equal(await page.locator('.auto-mood-bar-count').first().textContent(), '3', 'custom range filters emotion counts');
    assert.equal(await page.locator('.auto-mood-composition').count(), 1, 'composition chart follows the range');
    const periods = await page.locator('.auto-mood-composition-chart rect').evaluateAll(nodes => {
      const sums = {}; for (const node of nodes) sums[node.dataset.period] = (sums[node.dataset.period] || 0) + Number(node.dataset.share); return sums;
    });
    assert.deepStrictEqual(Object.keys(periods), ['2099-03-25', '2099-03-26', '2099-03-27']);
    assert(Object.values(periods).every(sum => Math.abs(sum - 100) < 0.00001), 'composition normalizes each recorded period to 100%');

    await page.getByLabel('Start date', { exact: true }).fill('2099-04-01');
    await page.getByRole('button', { name: 'Apply range', exact: true }).click();
    assert(await page.locator('.auto-mood-range-error').textContent(), 'reversed range reports an error');
    assert.deepStrictEqual(await chartDates(), ['2099-03-25', '2099-03-26', '2099-03-27'], 'invalid input keeps the applied range');
    await page.getByLabel('Start date', { exact: true }).fill('2080-01-01');
    await page.getByLabel('End date', { exact: true }).fill('2080-01-02');
    await page.getByRole('button', { name: 'Apply range', exact: true }).click();
    assert.equal((await cardValues())[0], '0');
    assert.equal(await page.locator('.auto-mood-range-emotions .auto-mood-bar-row').count(), 0, 'empty range clears emotions');
    assert.equal(await page.locator('.auto-mood-composition-chart rect[data-empty="true"]').count(), 2, 'empty range shows both gray periods');
    assert.equal(await page.locator('.auto-mood-svg .data-point').count(), 0);
    assert.equal(await page.getByRole('combobox', { name: 'Recorded date' }).isDisabled(), true);
    assert.equal(await page.locator('.auto-mood-explorer-emotions').isHidden(), true, 'empty ranges hide the previous day\'s emotions');
    await page.getByRole('combobox', { name: 'Date range' }).selectOption('0');
    assert.deepStrictEqual(await cardValues(), windowCards.All, 'preset restores chart and summaries after an empty custom range');
    assert.equal(await page.evaluate(() => JSON.stringify(fixture.plugin.records)), rangeRecordsBefore, 'changing range does not alter records');
    assert.equal(await page.locator('.auto-mood-day').count(), historyBefore, 'changing range does not filter history');
    await page.evaluate(() => fixture.plugin.renderDashboard(document.getElementById('dashboard')));
    assert.equal(await page.getByRole('combobox', { name: 'Date range' }).inputValue(), '0', 'redrawing the same dashboard keeps the selected range');
    assert.deepStrictEqual(await cardValues(), windowCards.All);
    await page.evaluate(() => {
      for (const date of ['2099-03-26', '2099-03-27']) fixture.plugin.records[date].energyScore = null;
      fixture.plugin.renderDashboard(document.getElementById('dashboard'));
    });
    await page.getByRole('combobox', { name: 'Date range' }).selectOption('7');
    assert.equal((await cardValues())[2], '2.0', 'missing scores are excluded from the average');
    await page.evaluate(() => {
      fixture.plugin.records['2099-04-01'].energyScore = null;
      fixture.plugin.renderDashboard(document.getElementById('dashboard'));
    });
    await page.getByRole('combobox', { name: 'Date range' }).selectOption('7');
    assert.equal((await cardValues())[2], '—', 'a metric without scores in the selected window has no average');
    // Irregular calendar gaps and window boundaries must not become equally spaced observations.
    await page.evaluate(() => {
      fixture.configure({ paneWidth: 640, count: 4 });
      const values = Object.values(fixture.plugin.records);
      const dates = ['2099-01-01', '2099-01-02', '2099-01-11', '2099-04-01'];
      const emotions = [['calm', 'relief'], [], ['sadness', 'anxiety', 'lonely'], ['hopeful', 'joy']];
      fixture.plugin.records = Object.fromEntries(values.map((record, i) => [dates[i], { ...record, date: dates[i], dateBasis: 'detected-note-date', status: 'complete', emotions: emotions[i] }]));
      const paths = ['Journal/2099-01-01 # morning.md', 'Journal/2099-01-02 morning.md', 'Journal/2099-01-02 evening.md'];
      const files = new Map(paths.map(path => [path, Object.assign(new fixture.FixtureFile(), { path })]));
      fixture.plugin.app.vault = { getAbstractFileByPath: path => files.get(path) };
      fixture.plugin.app.workspace = { getLeaf: mode => ({
        openFile: async file => { window.openedSource = { mode, path: file.path }; }
      }) };
      fixture.plugin.records[dates[0]].sourcePaths = [paths[0], paths[0], 'Journal/removed.md'];
      fixture.plugin.records[dates[1]].sourcePaths = paths.slice(1);
      fixture.plugin.renderDashboard(document.getElementById('dashboard'));
      const range = document.querySelector('select[aria-label="Date range"]');
      range.value = '0';
      range.dispatchEvent(new Event('change'));
    });
    assert.equal(await page.locator('.auto-mood-card').filter({ hasText: 'AVG INTENSITY' }).locator('.auto-mood-card-value').innerText(), '3.5', 'intensity card averages scored records');
    await page.getByLabel('Group by', { exact: true }).selectOption('day');
    const positions = await page.locator('.auto-mood-svg circle[data-series="moodScore"]').evaluateAll(nodes => nodes.map(node => Number(node.getAttribute('cx'))));
    assert(Math.abs((positions[2] - positions[1]) / (positions[1] - positions[0]) - 9) < .01, 'calendar gaps use proportional spacing');
    const datePicker = page.getByRole('combobox', { name: 'Recorded date' });
    const recordedEmotions = () => page.locator('.auto-mood-explorer-emotion > span:last-child').allTextContents();
    const savedRecords = await page.evaluate(() => JSON.stringify(fixture.plugin.records));
    assert.deepStrictEqual(await recordedEmotions(), ['hopeful', 'joy'], 'the latest selected day shows its own emotions');
    assert.equal(await page.locator('.auto-mood-explorer-icon svg').count(), 7, 'the picker and five cards have their icons');
    assert.equal(await page.locator('.auto-mood-picker-label').innerText(), '2099-04-01');
    assert(await page.getByText('Source note unavailable', { exact: true }).isVisible(), 'legacy records without source paths display a status');
    await datePicker.focus();
    await page.keyboard.press('Home');
    assert.equal(await page.locator('.auto-mood-readout-date .auto-mood-readout-score').innerText(), '2099-01-01', 'keyboard selection updates the date');
    assert.equal(await page.locator('.auto-mood-trend-selection > strong').innerText(), 'Selected date · 2099-01-01');
    await page.getByRole('button', { name: 'Open source note', exact: true }).click();
    assert.deepEqual(await page.evaluate(() => window.openedSource), { mode: 'tab', path: 'Journal/2099-01-01 # morning.md' });
    assert.deepStrictEqual(await recordedEmotions(), ['calm', 'relief'], 'keyboard selection updates the day\'s emotions');
    for (const [paneWidth, columns] of [[1050, 5], [700, 3], [500, 2], [390, 1], [300, 1]]) {
      await page.evaluate(width => { document.getElementById('pane').style.width = width + 'px'; }, paneWidth);
      const geometry = await page.locator('.auto-mood-day-readout').evaluate(grid => {
        const cards = [...grid.children].map(card => card.getBoundingClientRect());
        return {
          count: cards.length,
          columns: cards.filter(card => card.top === cards[0].top).length,
          equal: cards.every(card => Math.abs(card.width - cards[0].width) < 1 && Math.abs(card.height - cards[0].height) < 1),
          gap: getComputedStyle(grid).gap
        };
      });
      assert.deepEqual(geometry, { count: 5, columns, equal: true, gap: '10px' }, `recorded-day grid at ${paneWidth}px`);
    }
    await page.evaluate(() => { document.getElementById('pane').style.width = '1100px'; });
    assert.equal(await datePicker.inputValue(), '0');
    assert.equal(await page.locator('.auto-mood-readout-value[data-metric="moodScore"] .auto-mood-readout-score').innerText(), '1/10');
    await datePicker.selectOption({ label: '2099-01-11' });
    assert.equal(await page.locator('.auto-mood-readout-date .auto-mood-readout-score').innerText(), '2099-01-11');
    assert.deepStrictEqual(await recordedEmotions(), ['sadness', 'anxiety', 'lonely'], 'date picker shows every saved emotion for that day');
    await datePicker.selectOption({ label: '2099-01-02' });
    await page.getByRole('button', { name: 'Journal/2099-01-02 evening.md' }).click();
    assert.equal(await page.evaluate(() => window.openedSource.path), 'Journal/2099-01-02 evening.md');
    assert.equal(await page.locator('.auto-mood-explorer-emotions-empty').innerText(), 'No emotions recorded for this day.');
    assert.deepStrictEqual(await recordedEmotions(), [], 'a day without emotions does not retain the prior selection');
    await datePicker.selectOption({ label: '2099-01-01' });
    const selectedX = await page.locator('.auto-mood-svg .selected-point').first().getAttribute('cx');
    assert.equal(Number(selectedX), positions[0], 'selected point follows the keyboard-selected day');
    await page.getByRole('combobox', { name: 'Date range' }).selectOption('90');
    assert.equal(await page.locator('.auto-mood-svg circle[data-series="moodScore"]').count(), 3, 'window includes its 90-day boundary and excludes older records');
    assert.equal(await page.locator('.auto-mood-readout-date .auto-mood-readout-score').innerText(), '2099-04-01');
    await page.getByRole('combobox', { name: 'Date range' }).selectOption('30');
    assert.equal(await page.locator('.auto-mood-svg circle[data-series="moodScore"]').count(), 1);
    assert(await datePicker.isDisabled(), 'one-day window has a disabled date picker');
    await page.getByRole('combobox', { name: 'Date range' }).selectOption('0');
    assert.equal(await page.locator('.auto-mood-svg circle[data-series="moodScore"]').count(), 4);
    await page.locator('.auto-mood-svg').click({ position: { x: 32, y: 80 } });
    assert.equal(await page.locator('.auto-mood-readout-date .auto-mood-readout-score').innerText(), '2099-01-01', 'chart selection picks the nearest recorded day');
    assert.deepStrictEqual(await recordedEmotions(), ['calm', 'relief'], 'chart selection updates the day\'s emotions');
    assert.equal(await page.evaluate(() => JSON.stringify(fixture.plugin.records)), savedRecords, 'selecting days and ranges does not alter saved records');
    assert.equal(await datePicker.inputValue(), '0', 'chart selection updates the picker');
    assert.equal(await page.locator('.auto-mood-explorer input[type="range"]').count(), 0, 'the explorer has no slider');
    await page.evaluate(() => fixture.configure({ paneWidth: 320 }));
    const recordsBefore = await page.evaluate(() => JSON.stringify(fixture.plugin.records));
    for (const [label, property] of [['Mood','moodScore'],['Energy','energyScore'],['Connection','connectionScore'],['Intensity','intensityScore']]) {
      const button = page.getByRole('button', { name: label, exact: true });
      await button.focus();
      await page.keyboard.press('Space');
      await page.waitForFunction(() => !fixture.plugin.savingChartVisibility);
      assert.equal(await button.getAttribute('aria-pressed'), 'false');
      assert.equal(await page.locator(`.auto-mood-svg [data-series="${property}"]:visible`).count(), 0, `${label} line and points hide together`);
      assert(await button.evaluate(el => el === document.activeElement), 'toggling preserves keyboard focus');
    }
    assert(await page.locator('.auto-mood-chart-empty').isVisible(), 'all-hidden state explains how to restore series');
    await inspectLayout(page, 'all four series hidden at narrow width');
    await page.evaluate(() => { fixture.plugin.refreshRenderers(); document.getElementById('pane').style.width='480px'; });
    await page.waitForTimeout(80);
    assert.equal(await page.locator('.auto-mood-svg [data-series]:visible').count(), 0, 'visibility survives refresh and resize');
    assert.equal(await page.evaluate(() => fixture.plugin.chartSeriesViews.size), 1, 'refresh disposes old chart controls');
    for (const label of ['Mood','Energy','Connection','Intensity']) {
      const button=page.getByRole('button', {name:label,exact:true});
      await button.focus();await page.keyboard.press('Enter');
      await page.waitForFunction(() => !fixture.plugin.savingChartVisibility);
      assert.equal(await button.getAttribute('aria-pressed'), 'true');
    }
    assert.equal(await page.locator('.auto-mood-svg .series:visible').count(),4);
    assert.equal(await page.evaluate(() => JSON.stringify(fixture.plugin.records)), recordsBefore, 'view toggles never alter saved scores or source records');
    assert.equal(await page.evaluate(() => fixture.calls.analyze),0,'view toggles never run analysis');
    await page.evaluate(() => { window.originalSave=fixture.plugin.savePluginData;fixture.plugin.savePluginData=async()=>{throw new Error('Fictional storage failure');}; });
    await page.getByRole('button',{name:'Mood',exact:true}).click();
    await page.waitForFunction(() => !fixture.plugin.savingChartVisibility);
    assert.equal(await page.getByRole('button',{name:'Mood',exact:true}).getAttribute('aria-pressed'),'true','save failure restores the previous visibility');
    await page.evaluate(() => { fixture.plugin.savePluginData=window.originalSave; });

    // The top ten are recalculated when the chart range changes.
    await page.evaluate(() => {
      fixture.configure({ paneWidth: 320, count: 11 });
      const emotions = [
        ...Array.from({ length: 5 }, () => ['alpha', 'bravo', 'charlie', 'delta', 'echo', 'foxtrot']),
        ['golf'], ['golf'], ['golf', 'hotel'], ['hotel'], ['india', 'juliet'], ['kilo', 'lima']
      ];
      Object.values(fixture.plugin.records).forEach((record, index) => {
        record.dateBasis = 'detected-note-date'; record.status = 'complete';
        record.moodScore = 3; record.emotions = emotions[index];
      });
      fixture.plugin.renderDashboard(document.getElementById('dashboard'));
    });
    await page.getByRole('combobox', { name: 'Date range' }).selectOption('14');
    const compositionRecordsBefore = await page.evaluate(() => JSON.stringify(fixture.plugin.records));
    assert.deepStrictEqual(await page.locator('.auto-mood-composition-legend li').allTextContents(),
      ['alpha', 'bravo', 'charlie', 'delta', 'echo', 'foxtrot', 'golf', 'hotel', 'india', 'juliet'], 'the legend contains the ten leaders within the selected dates');
    await datePicker.selectOption({ label: '2099-01-11' });
    assert.deepStrictEqual(await page.locator('.auto-mood-explorer-emotion > span:last-child').allTextContents(),
      ['kilo', 'lima'], 'selected-day emotions are shown even when they are outside the range-wide top ten');
    assert(!(await page.locator('.auto-mood-composition').textContent()).includes('Other emotions'), 'no grouped category is displayed');
    const dayEight = page.locator('.auto-mood-composition-chart rect[data-period="2099-01-08"]');
    assert.equal(await dayEight.count(), 2, 'both top-ten labels appear in the period');
    assert.equal(await dayEight.first().getAttribute('data-emotion'), 'golf');
    assert.equal(Number(await dayEight.first().getAttribute('data-share')), 50, 'share is normalized among displayed labels');
    assert.equal(await page.locator('.auto-mood-composition-chart rect[data-period="2099-01-11"][data-empty="true"]').count(), 1, 'a day with only excluded emotions uses a placeholder');
    assert((await page.locator('.auto-mood-composition-details').textContent()).includes('2099-01-11: No displayed emotions recorded.'), 'blank period is described accurately');
    const plot = await page.evaluate(() => {
      const svg = document.querySelector('.auto-mood-composition-chart svg');
      const marks = [...svg.querySelectorAll('rect[data-emotion]')].map(rect => ({ period: rect.dataset.period, share: +rect.dataset.share, x: +rect.getAttribute('x'), y: +rect.getAttribute('y'), width: +rect.getAttribute('width'), height: +rect.getAttribute('height') }));
      return { marks, viewBox: svg.getAttribute('viewBox'), ticks: [...svg.querySelectorAll('text')].map(node => node.textContent) };
    });
    assert(plot.viewBox.endsWith(' 180'), 'plot height matches Morning Pages');
    for (const tick of ['0%', '50%', '100%']) assert(plot.ticks.includes(tick), 'percentage axis is visible');
    const width = Number(plot.viewBox.split(' ')[2]);
    const slot = (width - 39 - 12) / 14;
    assert(Math.abs(plot.marks[0].width - Math.min(30, Math.max(1, slot * .7))) < 1e-6, 'short-range bars use the 180-day spacing');
    const firstDate = plot.marks.find(mark => mark.period === '2099-01-01');
    const laterDate = plot.marks.find(mark => mark.period === '2099-01-10');
    assert(Math.abs(laterDate.x - firstDate.x - 9 * slot) < 1e-6, 'bars use calendar-spaced positions across empty dates');
    for (const period of [...new Set(plot.marks.map(mark => mark.period))]) {
      const stack = plot.marks.filter(mark => mark.period === period);
      let bottom = 153;
      for (const mark of stack) {
        assert(Math.abs(mark.x - stack[0].x) < 1e-6 && Math.abs(mark.width - stack[0].width) < 1e-6, 'each period forms one aligned column');
        assert(Math.abs(mark.y + mark.height - bottom) < 1e-6, 'segments stack without gaps');
        assert(Math.abs(mark.height - 138 * mark.share / 100) < 1e-6, 'segment height represents its actual share');
        bottom = mark.y;
      }
      assert(Math.abs(bottom - 15) < 1e-6, 'each populated column reaches 100%');
    }
    assert(plot.marks.every(mark => Math.abs(mark.width - plot.marks[0].width) < 1e-6), 'all periods have equal-width columns');
    await page.getByRole('combobox', { name: 'Date range' }).selectOption('custom');
    await page.getByLabel('Start date', { exact: true }).fill('2099-01-08');
    await page.getByLabel('End date', { exact: true }).fill('2099-01-11');
    await page.getByRole('button', { name: 'Apply range', exact: true }).click();
    assert.deepStrictEqual(await page.locator('.auto-mood-composition-legend li').allTextContents(),
      ['hotel', 'golf', 'india', 'juliet', 'kilo', 'lima'], 'the custom range promotes emotions that were outside the top ten');
    assert.equal(await page.locator('.auto-mood-composition-chart rect[data-period="2099-01-08"]').count(), 2);
    assert.equal(await page.locator('.auto-mood-composition-chart rect[data-period="2099-01-11"][data-emotion]').count(), 2, 'the formerly gray period now shows both emotions');
    assert.equal(await page.evaluate(() => JSON.stringify(fixture.plugin.records)), compositionRecordsBefore, 'composition changes do not alter saved records');
    await inspectLayout(page, 'Morning Pages style composition at narrow width');
    await page.evaluate(() => {
      for (const date of ['2099-01-08', '2099-01-09', '2099-01-10']) {
        fixture.plugin.records[`legacy:${date}`] = { date, dateBasis: 'legacy-note-date', status: 'complete', moodScore: 3, emotions: ['archived-label'], summary: 'Fictional older result.' };
      }
      fixture.plugin.renderDashboard(document.getElementById('dashboard'));
    });
    assert(!(await page.locator('.auto-mood-composition-legend li').allTextContents()).includes('archived-label'), 'the ranking uses plotted records even when legacy history overlaps the range');
    await page.evaluate(() => fixture.configure({ paneWidth: 320 }));

    // The reported confusing labels and seven additional categories must be
    // distinct, matched to their keys, and separated against both themes.
    for (const theme of ['light', 'dark']) {
      await page.evaluate(theme => {
        fixture.configure({ paneWidth: 640, count: 7, theme });
        Object.values(fixture.plugin.records).forEach(record => {
          record.dateBasis = 'detected-note-date'; record.status = 'complete'; record.moodScore = 3;
          record.emotions = ['anxiety', 'frustration', 'sadness', 'joy', 'fear', 'anger', 'neutral', 'calm', 'curiosity', 'surprise'];
        });
        fixture.plugin.renderDashboard(document.getElementById('dashboard'));
      }, theme);
      await page.getByRole('combobox', { name: 'Date range' }).selectOption('0');
      const rendered = await page.evaluate(() => ({
        legend: Object.fromEntries([...document.querySelectorAll('.auto-mood-composition-legend li')].map(item => [item.textContent, getComputedStyle(item.querySelector('.auto-mood-composition-swatch')).backgroundColor])),
        marks: [...document.querySelectorAll('.auto-mood-composition-chart rect[data-emotion]')].map(rect => ({label: rect.dataset.emotion, fill: getComputedStyle(rect).fill})),
        common: [...document.querySelectorAll('.auto-mood-bar-row')].map(row => ({label: row.querySelector('.auto-mood-bar-label').textContent, fill: getComputedStyle(row.querySelector('.auto-mood-bar-fill')).backgroundColor})),
        axes: [...document.querySelectorAll('.auto-mood-composition-chart line')].length,
        details: document.querySelector('.auto-mood-composition-details').textContent
      }));
      assert.equal(Object.keys(rendered.legend).length, 10);
      assert.equal(new Set(Object.values(rendered.legend)).size, 10, `${theme}: ten distinct emotion colors`);
      for (const mark of rendered.marks) {
        assert.equal(mark.fill, rendered.legend[mark.label], `${theme}: legend matches each segment`);
      }
      for (const bar of rendered.common) assert.equal(bar.fill, rendered.legend[bar.label], `${theme}: common emotion matches composition color`);
      assert.equal(rendered.axes, 3, `${theme}: percentage grid has three guides`);
      for (const label of ['anxiety', 'frustration', 'sadness']) assert(rendered.details.includes(label), `${theme}: textual period details include ${label}`);
      await inspectLayout(page, `${theme} distinct emotion colors`);
    }
    // A theme may style all SVG rectangles and swatches. Actual rendered
    // colors must still match their labels and remain stable after reranking.
    const themeOverride = await page.addStyleTag({ content: '.auto-mood-composition-chart rect { fill: #000 !important; } .auto-mood-composition-swatch { background-color: #000 !important; }' });
    await page.evaluate(() => {
      fixture.configure({ paneWidth: 640, count: 10 });
      Object.values(fixture.plugin.records).forEach((record, index) => {
        record.dateBasis = 'detected-note-date'; record.status = 'complete'; record.moodScore = 3;
        record.emotions = index < 7 ? ['joy', 'constructor'] : ['sadness', 'constructor'];
      });
      fixture.plugin.renderDashboard(document.getElementById('dashboard'));
    });
    const compositionColors = () => page.evaluate(() => {
      const legend = Object.fromEntries([...document.querySelectorAll('.auto-mood-composition-legend li')].map(item => [item.textContent, getComputedStyle(item.querySelector('.auto-mood-composition-swatch')).backgroundColor]));
      const segments = [...document.querySelectorAll('.auto-mood-composition-chart rect[data-emotion]')].map(rect => [rect.dataset.emotion, getComputedStyle(rect).fill]);
      return { legend, segments };
    });
    const beforeColors = await compositionColors();
    assert.equal(beforeColors.legend.joy, 'rgb(243, 206, 83)', 'joy uses its assigned gold');
    assert.notEqual(beforeColors.legend.constructor, 'rgb(0, 0, 0)', 'custom labels do not collide with object prototype names');
    assert(beforeColors.segments.length > 0);
    for (const [emotion, fill] of beforeColors.segments) assert.equal(fill, beforeColors.legend[emotion], `${emotion} segment matches its legend`);
    await page.getByRole('combobox', { name: 'Date range' }).selectOption('custom');
    await page.getByLabel('Start date', { exact: true }).fill('2099-01-08');
    await page.getByLabel('End date', { exact: true }).fill('2099-01-10');
    await page.getByRole('button', { name: 'Apply range', exact: true }).click();
    const afterColors = await compositionColors();
    assert.deepEqual(Object.keys(afterColors.legend), ['constructor', 'sadness'], 'the legend drops emotions outside the new range');
    assert.equal(afterColors.legend.sadness, beforeColors.legend.sadness, 'an emotion keeps its color when its rank changes');
    assert.equal(afterColors.legend.constructor, beforeColors.legend.constructor, 'a custom emotion keeps its color across ranges');
    for (const [emotion, fill] of afterColors.segments) assert.equal(fill, afterColors.legend[emotion], `${emotion} segment matches its legend after reranking`);
    await themeOverride.evaluate(element => element.remove());

    // The dashboard shows only recorded-score trends, with no moving-average UI or traces.
    assert.equal(await page.locator('.auto-mood-average-toggle, .auto-mood-average-info, .moving-average-path, .moving-average-point, [data-average-for]').count(), 0);
    await page.evaluate(() => fixture.configure({ paneWidth: 320 }));

    assert.equal(await page.getByRole("button", { name: "Retry all with Groq", exact: true }).count(), 0);
    for (const [name, counter] of [["Analyze changed", "analyze"], ["Check Groq", "check"], ["Retry fallback entries", "recover"]]) {
      await page.getByRole("button", { name, exact: true }).click();
      await inspectLayout(page, `${name} busy state`);
      await page.waitForFunction(() => !fixture.plugin.activeScan && !fixture.plugin.checkingGroq);
      assert.strictEqual(await page.evaluate(key => fixture.calls[key], counter), 1);
    }
    await expandMonths(page);
    await page.locator(".auto-mood-day-date a").first().click();
    assert((await page.evaluate(() => window.lastOpenedEntry)).endsWith("(Automatic Mood History)"), "conflict-safe entry link is preserved");
    await page.evaluate(() => { for (let i = 0; i < 5; i++) fixture.plugin.refreshRenderers(); });
    assert.strictEqual(await page.evaluate(() => fixture.plugin.chartObservers.size), 2, "refreshes dispose old observers");
    await page.evaluate(() => fixture.configure({ mode: "empty", paneWidth: 320 }));
    assert.strictEqual(await page.evaluate(() => fixture.plugin.chartObservers.size), 0, "empty state leaves no observer");
    await page.evaluate(() => fixture.configure({ settingsView: true, paneWidth: 280 }));
    assert.equal(await page.getByRole("switch", { name: "Enable offline Moodring comparison" }).count(), 0, "retired comparison setting is absent");
    await page.getByRole("combobox", { name: "Default dashboard range" }).selectOption("days30");
    assert.strictEqual(await page.evaluate(() => fixture.plugin.settings.defaultRange), 30);
    await page.getByRole("combobox", { name: "Default dashboard range" }).selectOption("last");
    assert.strictEqual(await page.evaluate(() => fixture.plugin.settings.defaultRange), null);
    await page.getByRole("switch", { name: "Enable Groq analysis", exact: true }).click();
    assert.strictEqual(await page.evaluate(() => fixture.plugin.settings.enableGroq), false);
    await page.getByRole("textbox", { name: "Groq model", exact: true }).fill("long-fictional-model-name");
    await inspectLayout(page, "settings after toggle and typing input");
    await page.getByRole("combobox", { name: "Ambiguous numeric dates" }).selectOption("mdy");
    assert.strictEqual(await page.evaluate(() => fixture.plugin.settings.numericDateOrder), "mdy");
    await page.getByRole("combobox", { name: "Ambiguous numeric dates" }).selectOption({ label: "Year–month–day" });
    assert.strictEqual(await page.evaluate(() => fixture.plugin.settings.numericDateOrder), "ymd");
    await page.getByRole("combobox", { name: "Markdown history output" }).selectOption("none");
    await page.evaluate(() => {
      fixture.configure({ count: 1, paneWidth: 280 });
      const record = Object.values(fixture.plugin.records)[0];
      record.sourcePaths = ["Imported/2099-01-01 (2).md"];
      record.drivers = ["<script>Fictional text stays text</script>"];
      fixture.plugin.renderDashboard(document.getElementById("dashboard"));
    });
    await expandMonths(page);
    assert.strictEqual(await page.locator('.auto-mood-day-date a').count(), 0, "dashboard-only dates have no missing daily-note links");
    await page.getByText("Signals and source notes", { exact: true }).click();
    assert.strictEqual(await page.locator('.auto-mood-record-details a').getAttribute('data-href'), "Imported/2099-01-01 (2).md");
    assert.strictEqual(await page.locator('.auto-mood-record-details script').count(), 0, "details remain plain text");
    await inspectLayout(page, "expanded daily details in compact mode");
    await page.evaluate(() => {
      fixture.plugin.settings.entryOutput = "monthly";
      fixture.plugin.app.vault = { getAbstractFileByPath: () => new fixture.FixtureFile() };
      fixture.plugin.renderDashboard(document.getElementById("dashboard"));
    });
    await expandMonths(page);
    assert.strictEqual(await page.locator('.auto-mood-day-date a').getAttribute('data-href'), "Mood History/Months/2099-01#2099-01-01 (detected-note-date)");
    await page.evaluate(() => { fixture.plugin.onunload(); });
    assert.strictEqual(await page.evaluate(() => fixture.plugin.chartObservers.size), 0, "plugin unload disposes observers");
    assert.strictEqual(await page.evaluate(() => fixture.plugin.chartSeriesViews.size), 0, "unload disposes series controls");
    assert.deepStrictEqual(errors, [], "no browser runtime errors");
    console.log("layout: light/dark 240–1440px panes, 200% text, long text, 365 days, empty/insufficient/one-day states, buttons, links, settings, and observer cleanup passed without horizontal overflow");
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
