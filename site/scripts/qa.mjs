import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { browserOptions } from './browser.mjs';

await mkdir('qa', { recursive:true });
const base = process.env.QA_URL || 'http://localhost:3000';
const browser = await chromium.launch(browserOptions);
const results = [];
const errors = [];
try {
  const context = await browser.newContext({ viewport:{ width:1440, height:1000 }, colorScheme:'light', reducedMotion:'reduce' });
  const page = await context.newPage();
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto(base, { waitUntil:'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path:'qa/home-desktop.png', fullPage:true });
  await page.screenshot({ path:'qa/preview-desktop.png', fullPage:false });
  const links = await page.locator('.work-copy h3 a').evaluateAll(elements => elements.map(element => element.getAttribute('href')));
  assert.equal(links.length, 7);
  const routes = ['/', ...links];
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height:1000 });
    for (const route of routes) {
      const response = await page.goto(base + route, { waitUntil:'networkidle' });
      assert.equal(response.status(), 200, route);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      assert.equal(overflow, false, `Horizontal overflow: ${route} at ${width}`);
      assert.equal(await page.locator('h1').count(), 1, `One h1: ${route}`);
      const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      results.push({ route, width, violations:axe.violations });
      assert.equal(axe.violations.length, 0, JSON.stringify({ route, width, violations:axe.violations }, null, 2));
      if (route === '/') await page.screenshot({ path:`qa/home-${width}.png`, fullPage:true });
      if (route === '/work/iot-telemetry/') await page.screenshot({ path:`qa/case-${width}.png`, fullPage:true });
    }
  }
  await page.goto(base);
  await page.keyboard.press('Tab');
  assert.equal(await page.locator('.skip-link').evaluate(element => element === document.activeElement), true);
  await page.keyboard.press('Enter');
  assert.equal(new URL(page.url()).hash, '#main-content');
  await page.getByRole('button', { name:'Menu', exact:true }).click();
  assert.equal(await page.getByRole('button', { name:'Close', exact:true }).getAttribute('aria-expanded'), 'true');
  await page.keyboard.press('Escape');
  assert.equal(await page.getByRole('button', { name:'Menu', exact:true }).getAttribute('aria-expanded'), 'false');
  await page.getByRole('button', { name:'Menu', exact:true }).click();
  await page.getByRole('navigation', { name:'Main navigation' }).getByRole('link', { name:'About', exact:true }).click();
  assert.equal(new URL(page.url()).hash, '#about');
  assert.equal(await page.getByRole('button', { name:'Menu', exact:true }).getAttribute('aria-expanded'), 'false');
  await page.getByRole('button', { name:'Switch to dark theme' }).click();
  await page.reload({ waitUntil:'networkidle' });
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
  const darkAxe = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
  assert.equal(darkAxe.violations.length, 0, JSON.stringify(darkAxe.violations, null, 2));
  await page.screenshot({ path:'qa/home-dark-mobile.png', fullPage:true });
  await page.setViewportSize({ width:1440, height:1000 });
  await page.goto(base, { waitUntil:'networkidle' });
  await page.screenshot({ path:'qa/home-dark-desktop.png', fullPage:true });
  await context.grantPermissions(['clipboard-read','clipboard-write'], { origin:base });
  await page.getByRole('button', { name:'Copy email' }).click();
  assert.equal(await page.getByRole('status').textContent(), 'Email copied');
  const anchors = await page.locator('a').evaluateAll(elements => elements.map(element => element.getAttribute('href')).filter(Boolean));
  for (const href of new Set(anchors)) {
    const url = new URL(href, base);
    if (url.origin !== base) continue;
    const response = await context.request.get(url.origin + url.pathname);
    assert.equal(response.status(), 200, href);
    if (url.hash && url.pathname === '/') assert.equal(await page.locator(`[id="${url.hash.slice(1)}"]`).count(), 1, href);
  }
  for (const route of ['/robots.txt','/sitemap.xml','/opengraph.png','/resume.pdf','/icon.svg']) assert.equal((await context.request.get(base+route)).status(),200,route);
  assert.equal((await context.request.get(base+'/missing-page/')).status(),404);
  assert.equal(errors.length,0,JSON.stringify(errors));
  await writeFile('qa/accessibility.json', JSON.stringify({ pages:results, darkThemeViolations:darkAxe.violations, browserErrors:errors, interactions:'skip link, mobile menu, Escape, hash navigation, theme persistence, copy email, internal links, assets, 404' },null,2));
  console.log(`PASS: ${results.length} page/viewport accessibility and overflow checks, dark theme, navigation, clipboard, links, assets, and 404.`);
} finally { await browser.close(); }
