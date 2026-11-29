#!/usr/bin/env node
// Company profile PDFs: renders /{lang}/profile to public/profile/databayt-profile-{lang}.pdf.
// Run (dev server up):
//   PLAYWRIGHT=<path>/node_modules/playwright-core/index.mjs node scripts/profile-pdf.mjs [baseUrl]
// playwright-core is deliberately not a dependency here: point PLAYWRIGHT at any installed copy
// (default: 'playwright-core'). CHROME=<executable> overrides the browser; otherwise the newest
// ~/Library/Caches/ms-playwright Chromium is used. Base URL defaults to http://localhost:3000.
import { mkdirSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(process.env.PLAYWRIGHT || 'playwright-core');

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const base = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');

function findChrome() {
  if (process.env.CHROME) return process.env.CHROME;
  const cache = join(homedir(), 'Library/Caches/ms-playwright');
  if (!existsSync(cache)) return undefined; // let playwright-core resolve its own
  const dirs = readdirSync(cache).filter((d) => /^chromium-\d+$/.test(d)).sort().reverse();
  for (const d of dirs) {
    const macos = join(cache, d, 'chrome-mac-arm64');
    if (!existsSync(macos)) continue;
    for (const app of readdirSync(macos).filter((n) => n.endsWith('.app'))) {
      const bin = join(macos, app, 'Contents/MacOS');
      const exe = readdirSync(bin)[0];
      if (exe) return join(bin, exe);
    }
  }
  return undefined;
}

mkdirSync(join(root, 'public/profile'), { recursive: true });
const browser = await chromium.launch({ executablePath: findChrome() });
try {
  for (const lang of ['en', 'ar']) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(`${base}/${lang}/profile`, { waitUntil: 'load' });
    await page.waitForSelector('[data-slot="profile-print-sheet"] > *', { state: 'attached' });
    await page.evaluate(async () => {
      await document.fonts.ready;
      const imgs = [...document.querySelectorAll('[data-profile-sheet] img')]; // the sheets only
      await Promise.all(
        imgs.map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; }))),
      );
      if (imgs.some((i) => !i.complete || !i.naturalWidth)) throw new Error('an image failed to load');
    });
    const path = join(root, `public/profile/databayt-profile-${lang}.pdf`);
    await page.pdf({ path, format: 'A4', printBackground: true, preferCSSPageSize: true });
    console.log('profile-pdf:', path);
    await page.close();
  }
} finally {
  await browser.close();
}
