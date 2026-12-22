import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';

const packageRoot = resolve(import.meta.dirname, '..');
let outDir;
let blocks;
let themes;

const HEX = /^#[0-9A-Fa-f]{6}$/;

beforeAll(() => {
  outDir = mkdtempSync(join(tmpdir(), 'auradata-infima-'));
  execFileSync(process.execPath, ['build.mjs', '--out', outDir], { cwd: packageRoot });
  const css = readFileSync(join(outDir, 'infima.css'), 'utf8');
  blocks = Object.fromEntries(
    [...css.matchAll(/^([^\s/][^{]*?) \{\n([^}]*)\}/gm)].map(([, selector, body]) => [
      selector,
      Object.fromEntries([...body.matchAll(/(--[\w-]+): ([^;]+);/g)].map((match) => [match[1], match[2]])),
    ]),
  );
  const light = blocks[':root'];
  themes = { light, dark: { ...light, ...blocks["[data-theme='dark']"], ...blocks["html[data-theme='dark']"] } };
});

afterAll(() => rmSync(outDir, { recursive: true, force: true }));

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((index) => {
    const channel = Number.parseInt(hex.slice(index, index + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

/** What is written, on what: every pair a Docusaurus page shows, by its Infima variable. */
const PAIRS = [
  ['font-color-base', ['background-color', 'background-surface-color', 'code-background', 'menu-color-background-hover', 'dropdown-hover-background-color']],
  ['font-color-secondary', ['background-color', 'background-surface-color']],
  ['heading-color', ['background-color', 'background-surface-color']],
  ['link-color', ['background-color', 'background-surface-color', 'code-background']],
  ['menu-color', ['background-color', 'menu-color-background-hover']],
  ['menu-color-active', ['menu-color-background-active', 'background-color']],
  ['navbar-link-color', ['navbar-background-color']],
  ['navbar-link-hover-color', ['navbar-background-color']],
  ['navbar-search-input-color', ['navbar-search-input-background-color']],
  ['navbar-search-input-placeholder-color', ['navbar-search-input-background-color']],
  ['dropdown-link-color', ['dropdown-background-color', 'dropdown-hover-background-color']],
  ['table-head-color', ['background-color']],
  ['toc-link-color', ['background-color']],
  ['blockquote-color', ['background-color']],
  ['footer-link-color', ['footer-background-color']],
  ['footer-title-color', ['footer-background-color']],
  // Infima draws labels and small text with the emphasis scale.
  ['color-emphasis-600', ['background-color']],
  ['color-emphasis-700', ['background-color', 'background-surface-color']],
  ...['primary', 'secondary', 'success', 'info', 'warning', 'danger'].map((note) => [
    `color-${note}-contrast-foreground`,
    [`color-${note}-contrast-background`],
  ]),
  // A link inside a note.
  ['link-color', ['color-primary-contrast-background', 'color-info-contrast-background']],
];

describe.each(['light', 'dark'])('infima.css, %s', (theme) => {
  test.each(PAIRS.flatMap(([text, surfaces]) => surfaces.map((surface) => [text, surface])))('--ifm-%s reads on --ifm-%s (AA)', (text, surface) => {
    const [a, b] = [themes[theme][`--ifm-${text}`], themes[theme][`--ifm-${surface}`]];
    expect(a, `--ifm-${text}`).toMatch(HEX);
    expect(b, `--ifm-${surface}`).toMatch(HEX);
    expect(contrast(a, b)).toBeGreaterThanOrEqual(4.5);
  });
});

test('a theme sets the same variables in light and dark', () => {
  const dark = { ...blocks["[data-theme='dark']"], ...blocks["html[data-theme='dark']"] };
  expect(Object.keys(dark).filter((name) => !(name in blocks[':root']))).toEqual([]);
  // Every color of the light theme has its dark one.
  const fixed = Object.entries(blocks[':root']).filter(([name, value]) => HEX.test(value) && !(name in dark));
  expect(fixed).toEqual([]);
});

// Infima writes its dark theme on `html[data-theme='dark']`, which beats `[data-theme='dark']` whatever the order.
test('what the dark theme of Infima sets is set at its own weight', () => {
  const strong = Object.keys(blocks["html[data-theme='dark']"]);
  for (const name of [
    'background-color', 'background-surface-color', 'color-content', 'color-content-secondary', 'code-background', 'hover-overlay',
    'table-stripe-background', 'toc-border-color', 'color-emphasis-0', 'color-emphasis-300', 'color-emphasis-1000',
    'color-info-contrast-background', 'color-secondary-contrast-foreground',
  ]) {
    expect(strong, name).toContain(`--ifm-${name}`);
  }
  // The rest keeps the weight a site overrides with `[data-theme='dark']`, as the Docusaurus docs teach.
  expect(strong).not.toContain('--ifm-color-primary');
  expect(blocks["[data-theme='dark']"]).toHaveProperty('--ifm-color-primary');
});

test('a note is a wash of its color, without the bar at its side', () => {
  expect(blocks[':root']).toMatchObject({ '--ifm-alert-border-left-width': '0px', '--ifm-alert-shadow': 'none' });
});
