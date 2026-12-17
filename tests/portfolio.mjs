import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('requestfailed', request => errors.push(request.url()));
  const entry = new URL('../index.html', import.meta.url).href;
  await page.goto(entry);
  assert.match(await page.title(), /Mohammad Banari/);
  assert.match(await page.locator('h1').innerText(), /process data/);
  assert.ok(await page.locator('.hero-figure img').evaluate(img => img.naturalWidth > 0));
  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 850 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'overflow at ' + width);
  }
  await page.getByRole('link', { name: /View AFM & XRD results/ }).click();
  assert.match(await page.locator('#epitaxy').innerText(), /27 nm/);
  assert.match(await page.locator('#separate-run + p').innerText(), /47 nm/);
  assert.equal(await page.locator('.evidence-grid img').count(), 4);
  for (const fig of await page.locator('.evidence-grid img').all()) {
    await fig.scrollIntoViewIfNeeded();
    assert.ok(await fig.evaluate(async image => {
      await image.decode();
      return image.naturalWidth > 0;
    }));
  }
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  assert.equal(await page.locator('#photodetectors a[href="https://creativecommons.org/licenses/by/4.0/"]').count(), 1);
  await page.goto(entry);
  await page.getByRole('link', { name: /Open interactive demo/ }).click();
  assert.match(await page.locator('#cards').innerText(), /43 of 48/);
  await page.getByRole('button', { name: 'W-036' }).click();
  assert.match(await page.locator('#reading').innerText(), /104.36/);
  assert.equal(await page.locator('#map rect').count(), 137);
  await page.getByRole('link', { name: /Portfolio/ }).click();
  await page.getByRole('link', { name: /printable career summary/ }).click();
  assert.match(await page.locator('h2').first().innerText(), /Thin-film research experience/);
  const experience = await page.locator('#experience').innerText();
  assert.match(experience, /IKZ/);
  assert.match(experience, /NbO₂/);
  assert.match(experience, /post-annealing in oxygen/);
  assert.match(experience, /CVD.*ALD/);
  assert.equal(await page.getByRole('link', {name:'Live demo', exact:true}).getAttribute('href'),
    'https://mohammad-banari.github.io/demo.html');
  await page.emulateMedia({media:'print'});
  assert.equal(await page.locator('.screen-only').first().isVisible(), false);
  assert.deepEqual(errors, []);
  console.log('Portfolio, mobile layout, WaferScope, and print summary passed.');
} finally {
  await browser.close();
}
