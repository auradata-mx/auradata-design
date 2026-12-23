import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { agentMarkdown } from '../src/lib/agent-markdown.mjs';

test('guides become a list of links with their line', () => {
  const page = '<Guides>\n<Guide title="Voz" href="/docs/brand/voz/" icon={{"displayName":"MessageCircle"}}>\nCómo escribe AuraData.\n</Guide>\n\n<Guide title="Color" href="/docs/brand/color/" icon={{}}>\nLa paleta.\n</Guide>\n</Guides>\n\nFin.';
  assert.equal(agentMarkdown(page, {}), '- [Voz](/docs/brand/voz/): Cómo escribe AuraData.\n- [Color](/docs/brand/color/): La paleta.\n\nFin.');
});

test('a component that draws a list is written as that list, and a nameless example goes', () => {
  assert.equal(agentMarkdown('<ComponentCatalog />\n\n<p />\n\nFin.', { ComponentCatalog: '- uno' }), '- uno\n\nFin.');
});

test('code stays as it is', () => {
  const code = '```tsx\n<Guides>\n<Ab />\n</Guides>\n```';
  assert.equal(agentMarkdown(code, {}), code);
});

const out = new URL('../out/', import.meta.url);
const read = (file) => readFileSync(new URL(file, out), 'utf8');

test('the exported indexes keep what they draw', { skip: !existsSync(out) && 'build the docs first' }, () => {
  const components = read('docs/components.md');
  for (const name of ['button', 'data-table', 'heatmap', 'marquee', 'steps']) assert.ok(components.includes(`(/docs/components/${name}/)`), name);
  assert.match(read('docs/charts.md'), /partes de un total\]\(\/docs\/components\/donut-chart\/\)/);
  assert.match(read('docs.md'), /\[Marca\]\(\/docs\/brand\/\)/);
  assert.match(read('docs/brand.md'), /- \[Voz\]\(\/docs\/brand\/voz\/\): /);
  const all = read('llms-full.txt').replace(/^```[\s\S]*?^```$/gm, '');
  assert.doesNotMatch(all, /displayName|^<[A-Za-z]{1,2} \/>$|^<(SectionGuides|ComponentCatalog|ChartGuides) \/>$/m);
});
