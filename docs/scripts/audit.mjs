// Opens every page of the exported site and reports what a reader would find broken: errors in the console (a failed
// hydration, a missing file) and pages wider than the screen, at 390, 1024 and 1440 px in light and dark.
//
//   npm run build -w docs && npm run audit -w docs                 the whole site, about a minute
//   npm run audit -w docs -- --axe [--only /docs/brand]            also WCAG AA (contrast, names, roles) with axe
//
// One load per page: the screen is resized and the theme switched in place. Playwright comes from the registry.
import { createServer } from 'node:http';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { cpus } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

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

const out = fileURLToPath(new URL('../out', import.meta.url));
const TYPES = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.txt': 'text/plain', '.xml': 'text/xml',
  '.md': 'text/markdown', '.mp4': 'video/mp4', '.vtt': 'text/vtt',
};
const isFile = (file) => existsSync(file) && statSync(file).isFile();

/** The same answers as nginx: the file, its folder's index, or 404.html. */
const server = createServer((request, response) => {
  const file = path.join(out, decodeURIComponent(new URL(request.url, 'http://localhost').pathname));
  const found = [file, path.join(file, 'index.html'), `${file}.html`].find(isFile);
  const body = readFileSync(found ?? path.join(out, '404.html'));
  response.writeHead(found ? 200 : 404, { 'content-type': `${TYPES[path.extname(found ?? '.html')] ?? 'application/octet-stream'}; charset=utf-8` });
  response.end(body);
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}`;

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
await browser.close();
server.close();

console.log(problems.toSorted().join('\n'));
console.log(`${total} pages, ${problems.length} problems`);
process.exitCode = problems.length ? 1 : 0;
