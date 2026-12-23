// The names of AuraData BI in the guide and the skill are the ones its interface uses.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const root = new URL('../../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');
const brand = 'docs/content/docs/brand/';

const names = ['tablero', 'gráfico', 'conjunto de datos', 'área de trabajo'];
/** What the guide used to say about AuraData BI. Other products may use these words. */
const old = /\b(informes?|gráficas?|datasets?|espacios? de trabajo)(?![\p{L}-])/iu;

test('the guide and the skill list the names AuraData BI uses', () => {
  const guide = read(`${brand}voz.mdx`).split('## Términos de producto')[1];
  const skill = read('skills/auradata/references/brand.md').split('\n').find((line) => line.includes('Product terms'));
  for (const name of names) {
    assert.ok(guide.includes(`**${name}**`), `voz.mdx does not list ${name}`);
    assert.ok(skill.includes(name), `brand.md does not list ${name}`);
  }
});

test('no rule about AuraData BI uses the old names', () => {
  const files = [
    ...['voz', 'layout', 'patrones', 'visualizacion-de-datos'].map((page) => `${brand}${page}.mdx`),
    'skills/auradata/references/brand.md',
    'skills/auradata/references/data-viz.md',
  ];
  const wrong = [];
  for (const file of files) {
    let section = '';
    for (const line of read(file).split('\n')) {
      if (line.startsWith('#')) section = line;
      // A section named after the product speaks of it in every line; elsewhere, only the line that names it.
      if (!`${section} ${line}`.includes('AuraData BI')) continue;
      // Anchors keep their old address; «(no dataset)» names the word to avoid.
      const text = line.replace(/\[#[^\]]+\]|`[^`]*`|\((?:no|not) [^)]*\)|\]\([^)]*\)/g, '');
      if (old.test(text)) wrong.push(`${file}: ${line.slice(0, 120)}`);
    }
  }
  assert.deepEqual(wrong, []);
});
