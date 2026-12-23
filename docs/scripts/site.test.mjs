// Checks of the exported site (docs/out): run `npm run build -w docs` first.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { before, test } from 'node:test';

const out = fileURLToPath(new URL('../out', import.meta.url));
const site = 'https://design.auradata.mx';
/** Served beside the docs by nginx, not part of this build. */
const served = ['/storybook/', '/r/'];

const read = (file) => readFileSync(path.join(out, file), 'utf8');
/** Without scripts and styles: Next.js repeats the page inside them as data. */
const markup = (html) => html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '');

let pages = [];
before(() => {
  assert.ok(existsSync(out), 'docs/out does not exist: run `npm run build -w docs` first.');
  pages = readdirSync(out, { recursive: true })
    .filter((file) => file.endsWith('index.html') && !file.startsWith('_'))
    .map((file) => ({ url: `/${file.slice(0, -'index.html'.length)}`, html: markup(read(file)) }));
  assert.ok(pages.length > 100, `only ${pages.length} pages were exported`);
});

/** The file nginx answers with for a site address (`try_files $uri $uri/ $uri.html`). */
function fileFor(url) {
  const clean = decodeURI(url.split(/[?#]/)[0]);
  const file = path.join(out, clean);
  return [file, path.join(file, 'index.html'), `${file.replace(/\/$/, '')}.html`].find(
    (candidate) => existsSync(candidate) && statSync(candidate).isFile(),
  );
}

test('every link of llms.txt opens a Markdown page', () => {
  const links = [...read('llms.txt').matchAll(/\]\((\/[^)]+)\)/g)].map((match) => match[1]);
  assert.ok(links.length > 100, `only ${links.length} links`);
  assert.deepEqual(links.filter((link) => !fileFor(link)), []);
  for (const link of links) assert.match(readFileSync(fileFor(link), 'utf8'), /^# .+/, link);
});

test('the 404 page speaks Spanish and offers the search and the sections', () => {
  const html = markup(read('404.html'));
  assert.doesNotMatch(html, /could not be found/i);
  assert.match(html, /No encontramos esta página/);
  assert.match(html, /Buscar en la documentación/);
  for (const href of ['/docs/installation/', '/docs/components/', '/docs/charts/', '/docs/blocks/', '/docs/brand/', '/docs/ia/']) {
    assert.ok(html.includes(`href="${href}"`), `no link to ${href}`);
  }
});

test('sitemap.xml lists every page once', () => {
  const urls = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  const expected = pages.map((page) => site + page.url).filter((url) => !/\/(404|_not-found)\/$/.test(url));
  assert.deepEqual(urls.toSorted(), expected.toSorted());
});

test('every page has exactly one h1', () => {
  const wrong = pages
    .map(({ url, html }) => [url, html.match(/<h1[\s>]/g)?.length ?? 0])
    .filter(([, count]) => count !== 1);
  assert.deepEqual(wrong, []);
});

// The browser closes a paragraph when another block starts inside it, so React finds a different tree: error 418.
test('no paragraph holds another block', () => {
  const blocks = /<(\/?)(p|div|ul|ol|table|pre|section|article|figure|h[1-6]|blockquote)\b[^>]*>/g;
  const wrong = [];
  for (const { url, html } of pages) {
    let open = false;
    for (const [tag, close, name] of html.matchAll(blocks)) {
      if (name === 'p') {
        if (open && !close) wrong.push(`${url} ${tag.slice(0, 90)}`);
        open = !close;
      } else if (open && !close) wrong.push(`${url} ${tag.slice(0, 90)}`);
    }
  }
  assert.deepEqual(wrong, []);
});

test('no internal link is broken, and every anchor exists', () => {
  const byFile = new Map();
  const broken = new Set();
  for (const { url, html } of pages) {
    for (const [, raw] of html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)) {
      const href = raw.replaceAll('&amp;', '&');
      if (!/^[/#]/.test(href) || served.some((prefix) => href.startsWith(prefix))) continue;
      const target = href.startsWith('#') ? url + href : href;
      const file = fileFor(target);
      const id = decodeURIComponent(target.split('#')[1] ?? '');
      if (!file) broken.add(`${url} -> ${href}`);
      else if (id && file.endsWith('.html')) {
        if (!byFile.has(file)) byFile.set(file, markup(readFileSync(file, 'utf8')));
        // Examples link to places of an imaginary app (`#informes`); only links between pages are checked for the anchor.
        if (!href.startsWith('#') && !byFile.get(file).includes(`id="${id}"`)) broken.add(`${url} -> ${href}`);
      }
    }
  }
  assert.deepEqual([...broken], []);
});

test('every component page has its picture for the catalog, light and dark', () => {
  const components = pages.map(({ url }) => url.match(/^\/docs\/components\/([^/]+)\/$/)?.[1]).filter(Boolean);
  assert.ok(components.length > 70, `only ${components.length} component pages`);
  const missing = components.flatMap((name) => ['light', 'dark'].map((theme) => `previews/${name}-${theme}.webp`)).filter((file) => !existsSync(path.join(out, file)));
  assert.deepEqual(missing, [], 'run `node docs/scripts/capture-previews.mjs`');
});

test('the catalog shows every component page', () => {
  const catalog = pages.find(({ url }) => url === '/docs/components/').html;
  const components = pages.map(({ url }) => url).filter((url) => /^\/docs\/components\/[^/]+\/$/.test(url));
  assert.deepEqual(components.filter((url) => !catalog.includes(`src="/previews/${url.split('/')[3]}-light.webp"`)), []);
});
