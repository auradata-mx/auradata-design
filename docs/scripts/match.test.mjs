import assert from 'node:assert/strict';
import { test } from 'node:test';
import { matches } from '../src/lib/match.mjs';

test('the filter ignores accents and capitals', () => {
  assert.ok(matches('grafica', 'Gráfica de líneas'));
  assert.ok(matches('LÍNEAS', 'Gráfica de lineas'));
});

test('every word must be there, in any order', () => {
  assert.ok(matches('tabla filtro', 'Un filtro para una tabla'));
  assert.ok(!matches('tabla mapa', 'Un filtro para una tabla'));
});

test('nothing typed matches everything', () => {
  assert.ok(matches('', 'Button'));
  assert.ok(matches('  ', 'Button'));
});
