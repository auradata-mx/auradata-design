// Takes the picture of every component for the catalog and the home (public/previews), light and dark: the first
// example of its page, alone in the smallest window it fits, with its menu or dialog open when it has one.
//
//   npm run build -w docs && node docs/scripts/capture-previews.mjs [--only button,select]
//
// Run it again when a component changes how it looks. site.test.mjs fails when a component page has no picture.
import { mkdirSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import sharp from 'sharp';
import { serveOut } from './serve-out.mjs';

const require = createRequire(new URL('../../registry/package.json', import.meta.url));
const { chromium } = require('playwright');

const { values: args } = parseArgs({ options: { only: { type: 'string' }, workers: { type: 'string', default: '4' } } });
const pagesDir = fileURLToPath(new URL('../content/docs/components/', import.meta.url));
const to = fileURLToPath(new URL('../public/previews/', import.meta.url));
mkdirSync(to, { recursive: true });

const only = args.only?.split(',');
const names = readdirSync(pagesDir, { recursive: true })
  .filter((file) => /^\([a-z]+\)\/.+\.mdx$/.test(file))
  .map((file) => path.basename(file, '.mdx'))
  .filter((name) => !only || only.includes(name));

/** What shows only when it opens, and how: a click by default. */
const OPENS = {
  'alert-dialog': 'click', combobox: 'click', 'context-menu': 'context', 'date-picker': 'click', dialog: 'click', drawer: 'click',
  'dropdown-menu': 'click', filter: 'click', 'hover-card': 'hover', 'navigation-menu': 'click', select: 'click', sonner: 'click',
  'time-picker': 'click', tooltip: 'hover', tour: 'click',
};
/** The trigger, when it is not the first control of the example. */
const TRIGGERS = { tour: 'Ver el tour' };
/** 8:5 windows, the smallest first; the first one, only for what is tiny. */
const SIZES = [320, 440, 640, 880].map((width) => ({ width, height: (width * 5) / 8 }));

const { base, close } = await serveOut();
const browser = await chromium.launch();
const failed = [];

async function capture(context, name) {
  const page = await context.newPage();
  page.setDefaultTimeout(5000);
  await page.setViewportSize({ width: 1024, height: 640 });
  await page.goto(`${base}/docs/components/${name}/`, { waitUntil: 'load' });
  await page.waitForFunction(() => /\b(light|dark)\b/.test(document.documentElement.className));
  // The example alone, over an empty page. React listens on the document, so it keeps working from there.
  await page.evaluate((opens) => {
    const box = document.querySelector('[data-align]');
    box.id = 'shot';
    document.body.append(box);
    const style = document.createElement('style');
    style.textContent = `
      html { scrollbar-gutter: auto !important; overflow: hidden !important; }
      body > :not(#shot, [data-base-ui-portal], section[aria-label*="otifica"], [data-sonner-toaster]) { visibility: hidden !important; }
      #shot { position: fixed; inset: 0; z-index: 40; min-height: 0; padding: 24px; overflow: hidden; ${opens ? 'align-items: flex-start !important;' : ''} }`;
    document.head.append(style);
  }, name in OPENS);

  const fits = () =>
    page.evaluate(() => {
      const box = document.getElementById('shot');
      const popups = [...document.querySelectorAll('[data-base-ui-portal] [data-open]:not([data-slot$="overlay"])')];
      return (
        box.scrollHeight <= box.clientHeight + 1 &&
        box.scrollWidth <= box.clientWidth + 1 &&
        popups.every((popup) => {
          const { top, bottom, left, right, width } = popup.getBoundingClientRect();
          return width === 0 || (popup.scrollHeight <= popup.clientHeight + 1 && top >= 0 && left >= 0 && bottom <= innerHeight && right <= innerWidth);
        })
      );
    });
  const open = async () => {
    const shot = page.locator('#shot');
    const trigger = TRIGGERS[name] ? shot.getByText(TRIGGERS[name]) : shot.locator('button, [role="combobox"], input, [data-slot="context-menu-trigger"]').first();
    if (OPENS[name] === 'hover') await page.locator('#shot').locator('button, a').first().hover();
    else await trigger.click(OPENS[name] === 'context' ? { button: 'right' } : {});
    await page.waitForTimeout(700);
  };

  await page.setViewportSize(SIZES[1]);
  const tiny = await page.evaluate(() => {
    const range = document.createRange();
    range.selectNodeContents(document.getElementById('shot'));
    const { width, height } = range.getBoundingClientRect();
    return width < 240 && height < 60;
  });
  const sizes = tiny ? SIZES : SIZES.slice(1);
  for (const size of sizes) {
    await page.setViewportSize(size);
    await page.waitForTimeout(150);
    if (name in OPENS && size === sizes[0]) await open();
    if (await fits()) break;
  }
  for (const colorScheme of ['light', 'dark']) {
    await page.emulateMedia({ colorScheme });
    await page.waitForTimeout(250);
    const png = await page.screenshot();
    await sharp(png).resize(640, 400).webp({ quality: 82 }).toFile(path.join(to, `${name}-${colorScheme}.webp`));
  }
  await page.close();
}

async function worker() {
  const context = await browser.newContext({ deviceScaleFactor: 2, colorScheme: 'light', reducedMotion: 'reduce' });
  for (let name = names.shift(); name; name = names.shift()) {
    await capture(context, name).catch((error) => failed.push(`${name}: ${error.message.split('\n')[0]}`));
  }
  await context.close();
}

const total = names.length;
await Promise.all(Array.from({ length: Number(args.workers) }, worker));
await browser.close();
close();
console.log(`${total - failed.length} of ${total} previews`);
if (failed.length) {
  console.error(failed.join('\n'));
  process.exitCode = 1;
}
