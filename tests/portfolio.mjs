import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.setDefaultTimeout(7500);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (response.status() >= 400) errors.push(response.url() + ' (' + response.status() + ')');
  });
  const url = file => new URL('../' + file, import.meta.url).href;
  const visit = file => page.goto(url(file));
  const noOverflow = async widths => {
    for (const width of widths) {
      await page.setViewportSize({ width, height: 850 });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        'horizontal overflow at ' + width + ' px on ' + page.url());
    }
  };

  await visit('index.html');
  assert.match(await page.title(), /Mohammad Banari/);
  assert.equal(await page.locator('h1').innerText(), 'Mohammad Banari');
  assert.match(await page.locator('.hero-focus').innerText(), /process data/);
  assert.match(await page.locator('.profile-role').innerText(), /Solid-State Physicist \(Ph\.D\.\)/);
  assert.match(await page.getByRole('link', {name:'Email me'}).getAttribute('href'), /^mailto:.+@.+/);
  assert.equal(await page.getByRole('link', {name:'Download CV (PDF)'}).getAttribute('href'), 'assets/Mohammad-Banari-CV.pdf');
  assert.equal(await page.locator('.profile-tags li').count(), 3);
  const portrait = page.getByRole('img', { name:'Portrait of Mohammad Banari', exact:true });
  await portrait.waitFor({state:'visible'});
  assert.deepEqual(await portrait.evaluate(async img => {
    await img.decode();
    return [img.naturalWidth, img.naturalHeight];
  }), [750, 1013]);
  assert.ok(await page.locator('.lab-spotlight img').evaluate(async img => {
    await img.decode();
    return img.naturalWidth > 0;
  }));
  assert.equal(await page.getByRole('navigation', { name:'Explore the portfolio' }).getByRole('link').count(), 3);
  for (const [width, maxPortraitWidth] of [[1440, 94], [390, 65], [320, 65]]) {
    await page.setViewportSize({ width, height: 850 });
    const { width: portraitWidth, height: portraitHeight } = await portrait.boundingBox();
    assert.ok(portraitWidth >= 48 && portraitWidth <= maxPortraitWidth,
      'portrait should stay compact at ' + width + ' px');
    assert.ok(Math.abs(portraitWidth - portraitHeight) < 1, 'portrait should be square');
  }
  await noOverflow([1440, 900, 768, 390, 320]);
  await page.getByRole('link', { name:/Explore the Visiting Scholar role/ }).click();
  assert.match(page.url(), /experience[.]html#lulea$/);
  for (const id of ['ikz','lulea','semnan','jaa']) assert.equal(await page.locator('#' + id).count(), 1);
  assert.match(await page.locator('#lulea').innerText(), /Luleå University of Technology/);
  assert.match(await page.locator('#lulea').innerText(), /2[.]69 µA\/W/);
  await noOverflow([320, 768, 1440]);
  await page.getByRole('navigation', { name:'Experience on this page' }).getByRole('link', { name:'Semnan University' }).click();
  assert.match(page.url(), /#semnan$/);
  await page.getByRole('link', { name:/View the photodetector case study/ }).click();
  assert.match(page.url(), /research[.]html#photodetectors$/);
  const epitaxy = await page.locator('#epitaxy').innerText();
  assert.match(epitaxy, /27 nm/);
  assert.match(epitaxy, /0\.16 nm.*0\.20 nm/);
  assert.match(epitaxy, /largest reported shift .* 600 °C/);
  assert.match(await page.locator('#separate-run + p').innerText(), /47 nm/);
  assert.equal(await page.locator('#publications .publications li').count(), 4);
  assert.equal(await page.locator('#photodetectors a[href="https://creativecommons.org/licenses/by/4.0/"]').count(), 1);
  assert.equal(await page.locator('.evidence-grid img').count(), 4);
  for (const fig of await page.locator('.evidence-grid img').all()) {
    await fig.scrollIntoViewIfNeeded();
    assert.ok(await fig.evaluate(async image => {
      await image.decode();
      return image.naturalWidth > 0;
    }));
  }
  await noOverflow([1440, 768, 390, 320]);
  const enlarge = page.getByRole('link', { name:'Enlarge figure', exact:true }).first();
  await enlarge.click();
  const figure = page.getByRole('dialog');
  await figure.waitFor({ state:'visible' });
  assert.match(await figure.getByRole('heading').innerText(), /AFM/);
  await page.keyboard.press('Escape');
  await figure.waitFor({ state:'hidden' });
  await page.waitForFunction(() => document.activeElement?.textContent.includes('Enlarge figure'));

  await visit('index.html');
  await page.getByRole('link', { name:/Open interactive demo/ }).click();
  assert.match(await page.locator('#cards').innerText(), /43 of 48/);
  await page.getByRole('button', { name:'W-036' }).click();
  assert.match(await page.locator('#reading').innerText(), /104.36/);
  assert.equal(await page.locator('#map rect').count(), 137);
  await noOverflow([1440, 390, 320]);
  await page.getByRole('link', { name:/Portfolio/ }).click();
  await page.getByRole('link', { name:/View printable résumé/ }).click();
  const experience = await page.locator('#experience').innerText();
  for (const item of [/IKZ/, /NbO₂/, /PLD/, /AFM/, /post-annealing in oxygen/, /CVD.*ALD/, /Visiting Scholar/, /Laboratory Data Analyst/]) {
    assert.match(experience, item);
  }
  assert.equal(await page.getByRole('link', { name:'Live demo', exact:true }).getAttribute('href'),
    'https://mohammad-banari.github.io/demo.html');
  await noOverflow([1440, 390, 320]);
  assert.match(await page.locator('.resume-aside').innerText(), /ellipsometry/);
  assert.equal(await page.getByRole('link', {name:'Download CV (PDF)'}).getAttribute('href'), 'assets/Mohammad-Banari-CV.pdf');
  await page.emulateMedia({media:'print'});
  assert.equal(await page.locator('.print-button').isVisible(), false);
  assert.equal(await page.locator('.site-header').isVisible(), false);
  const printed = await page.pdf({format:'A4', preferCSSPageSize:true});
  assert.equal((printed.toString('latin1').match(/\/Type \/Page\b/g) || []).length, 1, 'Résumé should print on one A4 page');
  assert.deepEqual(errors, []);
  console.log('Experience and research links, four figures, keyboard zoom, responsive layout, WaferScope, and one-page résumé passed.');
} finally {
  await browser.close();
}
