import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium, devices } from 'playwright-core';

const target = process.argv[2] || new URL('../demo.html', import.meta.url).href;
const executablePath = process.env.PORTFOLIO_CHROMIUM_PATH;
const browser = await chromium.launch(executablePath ? { executablePath } : { channel: 'chrome' });
const phone = devices['Pixel 7'];
try {
  for (const [label, options] of [
    ['Desktop private context', { viewport: { width: 1366, height: 900 } }],
    ['Pixel 7 touch emulation, private context', phone],
  ]) {
    // Separate non-persistent storage per context; no signed-in session or cookies.
    const context = await browser.newContext({ ...options, acceptDownloads: true });
    try {
      assert.deepEqual(await context.storageState(), { cookies: [], origins: [] });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.setDefaultTimeout(7500);
      const response = await page.goto(target, { waitUntil: 'load', timeout: 25000 });
      if (target.startsWith('http')) assert.ok(response?.ok(), 'Live demo did not load');
      const use = (locator) => options.hasTouch ? locator.tap() : locator.click();
      assert.match(await page.title(), /WaferScope/);
      assert.match(await page.locator('#cards').innerText(), /43 of 48/);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        'WaferScope should fit the viewport; the data table scrolls within its panel');

      await use(page.getByRole('button', { name: 'W-036', exact: true }));
      assert.match(await page.locator('#reading').innerText(), /104\.36/);
      assert.equal(await page.locator('#map rect').count(), 137);

      await use(page.getByRole('button', { name: 'Wafer log', exact: true }));
      await page.getByRole('searchbox', { name: 'Search wafer ID' }).fill('W-036');
      const rows = page.locator('#rows tr');
      assert.equal(await rows.count(), 1);
      assert.match(await rows.innerText(), /W-036/);
      const exporting = page.waitForEvent('download');
      await use(page.getByRole('button', { name: 'Export' }));
      const download = await exporting;
      assert.equal(download.suggestedFilename(), 'wafer-report.csv');
      const csv = await readFile(await download.path(), 'utf8');
      assert.match(csv, /^wafer_id,lot,tool,/);
      assert.match(csv, /\r\nW-036,/);
      assert.equal(csv.split(/\r?\n/).length, 2);
      assert.deepEqual(errors, []);
      console.log(label + ': sample data, wafer map, log search, and CSV export passed.');
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}
