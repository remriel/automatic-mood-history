const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const { fixtureHTML } = require("./layout-fixture");

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 1000 } });
    await page.setContent(fixtureHTML());
    for (const width of [280, 320, 640, 1000]) for (const largeText of [false, true]) {
      await page.evaluate(options => fixture.configure(options), { paneWidth: width, largeText, count: 20 });
      const layout = await page.evaluate(() => {
        const filters = document.querySelector('.auto-mood-trend-filters');
        const display = document.querySelector('.auto-mood-trend-display');
        const rect = element => {
          const box = element.getBoundingClientRect();
          return { top: box.top, left: box.left, right: box.right };
        };
        const controls = [...document.querySelectorAll('.auto-mood-trend-controls select, .auto-mood-trend-controls button')];
        const overflow = controls.filter(element => {
          if (!element.getClientRects().length) return false;
          const panel = element.closest('.auto-mood-trend-filters, .auto-mood-trend-display').getBoundingClientRect();
          const box = element.getBoundingClientRect();
          return box.left < panel.left - 1 || box.right > panel.right + 1;
        }).map(element => element.getAttribute('aria-label') || element.textContent);
        return {
          filters: rect(filters),
          display: rect(display),
          overflow,
          tooltips: document.querySelectorAll('.auto-mood-trend-controls [title], .auto-mood-svg title').length
        };
      });
      assert.deepEqual(layout.overflow, [], String(width) + 'px: controls fit inside their panels');
      assert.equal(layout.tooltips, 6, 'period navigation and all four series controls have hover labels');
      if (width === 1000 && !largeText) {
        assert(Math.abs(layout.filters.top - layout.display.top) < 2, 'wide panes place the two panels side by side');
      }
      if (width === 280 || largeText) {
        assert(layout.display.top > layout.filters.top, 'narrow or enlarged panes stack the panels');
      }
      await page.getByRole('combobox', { name: 'Date range' }).selectOption('custom');
      assert(await page.getByRole('button', { name: 'Apply range' }).isVisible(), 'custom dates remain available');
    }
    console.log('PASS compact trend controls, responsive panels, custom dates, and hover labels');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
