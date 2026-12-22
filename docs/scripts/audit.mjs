// Opens every page of the exported site and reports what a reader would find broken: errors in the console (a failed
// hydration, a missing file) and pages wider than the screen, at 390, 1024 and 1440 px in light and dark. One is printed.
//
//   npm run build -w docs && npm run audit -w docs                 the whole site, about a minute
//   npm run audit -w docs -- --axe [--only /docs/brand]            also WCAG AA (contrast, names, roles) with axe
//
// One load per page: the screen is resized and the theme switched in place. Playwright comes from the registry.
import { readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { cpus } from 'node:os';
import { parseArgs } from 'node:util';
import { out, serveOut } from './serve-out.mjs';

const require = createRequire(new URL('../../registry/package.json', import.meta.url));
const { chromium } = require('playwright');
const { default: AxeBuilder } = require('@axe-core/playwright');

const { values: args } = parseArgs({
  options: {
    only: { type: 'string', default: '/' },
    axe: { type: 'boolean', default: false },
    workers: { type: 'string', default: String(Math.min(4, Math.max(1, cpus().length >> 1))) },
  },
});

const { base, close } = await serveOut();

const urls = readdirSync(out, { recursive: true })
  .filter((file) => file.endsWith('index.html') && !file.startsWith('_') && !file.startsWith('404'))
  .map((file) => `/${file.slice(0, -'index.html'.length)}`)
  .concat('/404.html')
  .filter((url) => url.startsWith(args.only))
  .toSorted();
const total = urls.length;

const problems = [];
const browser = await chromium.launch();

async function worker() {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: 'light', reducedMotion: 'reduce' });
  for (let url = urls.shift(); url; url = urls.shift()) {
    const page = await context.newPage();
    const report = (what) => problems.push(`${url}  ${what}`);
    page.on('pageerror', (error) => report(`error: ${error.message.slice(0, 200)}`));
    page.on('console', (message) => message.type() === 'error' && report(`console: ${message.text().slice(0, 200)}`));
    page.on('response', (response) => response.status() >= 400 && response.url().startsWith(base) && report(`${response.status()} ${response.url().slice(base.length)}`));
    await page.goto(base + url, { waitUntil: 'load' });
    // The theme class and the first effects are in: the page is interactive.
    await page.waitForFunction(() => /\b(light|dark)\b/.test(document.documentElement.className));
    for (const colorScheme of ['light', 'dark']) {
      await page.emulateMedia({ colorScheme });
      for (const width of [1440, 1024, 390]) {
        await page.setViewportSize({ width, height: 900 });
        await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 60))));
        const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (extra > 0) report(`${extra} px too wide at ${width} (${colorScheme})`);
      }
      if (args.axe) {
        await page.waitForTimeout(200);
        const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).exclude('iframe').analyze();
        for (const { id, nodes } of violations) report(`axe ${id} (${colorScheme}) ×${nodes.length}: ${nodes[0].target} ${nodes[0].failureSummary?.split('\n')[1]?.trim().slice(0, 160) ?? ''}`);
      }
    }
    await page.close();
  }
  await context.close();
}

await Promise.all(Array.from({ length: Number(args.workers) }, worker));

// On paper, from the dark theme: the text is dark and starts on the first sheet (a tall leftover pushes it to the next).
if ('/docs/brand/voz/'.startsWith(args.only)) {
  const page = await browser.newPage({ colorScheme: 'dark', viewport: { width: 1280, height: 900 } });
  await page.goto(`${base}/docs/brand/voz/`, { waitUntil: 'load' });
  await page.waitForFunction(() => document.documentElement.classList.contains('dark'));
  await page.emulateMedia({ media: 'print', colorScheme: 'dark' });
  const paper = await page.evaluate(() => {
    window.dispatchEvent(new Event('beforeprint'));
    const luminance = (color) => { const context = document.createElement('canvas').getContext('2d'); context.fillStyle = color; context.fillRect(0, 0, 1, 1); return context.getImageData(0, 0, 1, 1).data[0]; };
    const leftovers = [...document.querySelector('#nd-docs-layout').children].filter((node) => !node.querySelector('h1') && node.getBoundingClientRect().height > 1 && getComputedStyle(node).visibility !== 'hidden');
    return { text: luminance(getComputedStyle(document.querySelector('h1')).color), leftovers: leftovers.map((node) => node.id || node.outerHTML.slice(0, 80)) };
  });
  if (paper.text > 60) problems.push('/docs/brand/voz/  print: the text is not dark');
  for (const leftover of paper.leftovers) problems.push(`/docs/brand/voz/  print: ${leftover} takes room on paper`);
}
await browser.close();
close();

console.log(problems.toSorted().join('\n'));
console.log(`${total} pages, ${problems.length} problems`);
process.exitCode = problems.length ? 1 : 0;
