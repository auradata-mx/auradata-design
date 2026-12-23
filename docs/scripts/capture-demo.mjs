// Takes the demo picture and video of the docs from the dashboard block, always in the same window, theme and data, so
// they are taken again with one command when the block changes. Needs ffmpeg.
//
//   npm run build -w docs && node docs/scripts/capture-demo.mjs
//
// They land in registry/src/assets/demo: Storybook imports them, and copy-brand-assets.mjs copies them to the docs.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { serveOut } from './serve-out.mjs';

const require = createRequire(new URL('../../registry/package.json', import.meta.url));
const { chromium } = require('playwright');

const to = fileURLToPath(new URL('../../registry/src/assets/demo/', import.meta.url));
const frames = mkdtempSync(path.join(tmpdir(), 'auradata-demo-'));
const size = { width: 1280, height: 720 };
const FPS = 12;

const { base, close } = await serveOut();
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: size, deviceScaleFactor: 1.5, colorScheme: 'light' });
context.setDefaultTimeout(5000);
const page = await context.newPage();
// The block shows alone inside a frame (block-viewport.tsx), so the capture page is one frame.
await page.route('**/capture', (route) =>
  route.fulfill({
    contentType: 'text/html',
    body: `<body style="margin:0;overflow:hidden"><iframe src="/docs/blocks/dashboard/?preview=1#block-preview-placeholder" style="border:0;width:100vw;height:100vh"></iframe>
      <svg id="cursor" width="22" height="22" viewBox="0 0 24 24" style="position:fixed;left:0;top:0;pointer-events:none;transform:translate(700px,420px)"><path d="M5 3l14 8-6 1.5L10 19z" fill="#0a0a0f" stroke="#fff" stroke-width="1.5"/></svg></body>`,
  }),
);
await page.goto(`${base}/capture`);
const app = page.frameLocator('iframe');
await app.getByRole('heading', { level: 1 }).waitFor();
await page.waitForTimeout(800);

let frame = 0;
const shoot = async (count = 1) => {
  for (let i = 0; i < count; i++) await page.screenshot({ path: path.join(frames, `${String(frame++).padStart(4, '0')}.png`) });
};
let at = { x: 700, y: 420 };
/** The pointer travels to a place, one frame at a time. */
const move = async (target, steps = 10) => {
  const from = at;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const ease = t * t * (3 - 2 * t);
    at = { x: from.x + (target.x - from.x) * ease, y: from.y + (target.y - from.y) * ease };
    await page.mouse.move(at.x, at.y);
    await page.locator('#cursor').evaluate((node, { x, y }) => node.setAttribute('style', `position:fixed;left:0;top:0;pointer-events:none;transform:translate(${x}px,${y}px)`), at);
    await shoot();
  }
};
const center = async (locator) => {
  const box = await locator.boundingBox();
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
};

await page.locator('#cursor').evaluate((node) => (node.style.visibility = 'hidden'));
await page.screenshot({ path: path.join(to, 'tablero.jpg'), type: 'jpeg', quality: 84 });
await page.locator('#cursor').evaluate((node) => (node.style.visibility = ''));

await shoot(6);
const period = app.locator('[data-slot="dashboard-filters"] button').first();
await move(await center(period), 12);
await page.mouse.click(at.x, at.y);
await shoot(10);
const preset = app.getByRole('button', { name: 'Este año' });
await move(await center(preset), 10);
await page.mouse.click(at.x, at.y);
await shoot(10);
await page.keyboard.press('Escape');
await shoot(5);
const chart = await app.locator('[data-slot="chart-card"]').filter({ hasText: 'Ventas por mes' }).first().boundingBox();
await move({ x: chart.x + chart.width * 0.3, y: chart.y + chart.height * 0.45 }, 12);
await shoot(6);
await move({ x: chart.x + chart.width * 0.8, y: chart.y + chart.height * 0.35 }, 20);
await shoot(12);

// A narrow picture (a panel), for the examples that put one beside its text.
const phone = await browser.newContext({ viewport: { width: 390, height: 900 }, deviceScaleFactor: 2, colorScheme: 'light' });
const panel = await phone.newPage();
await panel.goto(`${base}/docs/components/filter/`);
await panel.getByRole('button', { name: /nov 2026/ }).first().click();
// Solid, so nothing of the page behind shows through the glass.
await panel.addStyleTag({ content: '[data-slot="popover-content"] { --popover: #fff !important; backdrop-filter: none !important; }' });
await panel.waitForTimeout(400);
await panel.locator('[data-slot="popover-content"]').screenshot({ path: path.join(to, 'periodo.jpg'), type: 'jpeg', quality: 86 });

await browser.close();
close();

execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(frames, '%04d.png'), '-vf', 'scale=1280:-2:flags=lanczos', '-c:v', 'libx264', '-preset', 'slow', '-crf', '26', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', path.join(to, 'periodo.mp4')]);
console.log(`${frame} frames, ${(frame / FPS).toFixed(1)} s`);
if (process.env.KEEP) console.log(frames); else rmSync(frames, { recursive: true, force: true });
