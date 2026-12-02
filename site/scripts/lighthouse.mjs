import lighthouse from 'lighthouse';
import desktopConfig from 'lighthouse/core/config/lr-desktop-config.js';
import { launch } from 'chrome-launcher';
import { mkdir, writeFile } from 'node:fs/promises';
import { executablePath } from './browser.mjs';

await mkdir('qa', { recursive:true });
const chrome = await launch({ chromePath:executablePath, chromeFlags:['--headless','--no-sandbox','--disable-dev-shm-usage'] });
const scores = [];
const desktop = process.argv.includes('--desktop');
try {
  for (const route of ['/', '/work/iot-telemetry/']) {
    const result = await lighthouse((process.env.QA_URL || 'http://localhost:3000')+route, { port:chrome.port, output:['html','json'], logLevel:'error', onlyCategories:['performance','accessibility','best-practices','seo'] }, desktop ? desktopConfig : undefined);
    const name = (route === '/' ? 'home' : 'case') + (desktop ? '-desktop' : '');
    await writeFile(`qa/lighthouse-${name}.html`, result.report[0]);
    await writeFile(`qa/lighthouse-${name}.json`, result.report[1]);
    const entry = { route, ...Object.fromEntries(Object.entries(result.lhr.categories).map(([name,category]) => [name,Math.round(category.score*100)])) };
    scores.push(entry);
    console.log(JSON.stringify(entry));
  }
  await writeFile(`qa/lighthouse-scores${desktop ? '-desktop' : ''}.json`, JSON.stringify(scores,null,2));
  if (scores.some(entry => Object.entries(entry).some(([key,value]) => key !== 'route' && value < 95))) process.exitCode = 1;
} finally { await chrome.kill(); }
