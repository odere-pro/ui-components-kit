import { test } from 'vitest';
import assert from 'node:assert/strict';
import { readTokens } from '../build.mjs';
import { contrastRatio, tokenResolver } from './contrast.ts';
import { read, tableRows } from './testing/rules.js';

const file = readTokens() as Record<string, unknown>;
const colour = read('docs/design/colour.md');
const series = tableRows(colour, '## Chart series (C-7)');
const modes = ['light', 'dark', 'print'] as const;
const resolvers = Object.fromEntries(modes.map((mode) => [mode, tokenResolver(file, mode)]));

const hex = (cell: string): string => {
  const found = /`(#[0-9A-F]{6})`/i.exec(cell);
  assert.ok(found, `${cell} has no colour`);
  return found[1].toUpperCase();
};

const value = (mode: (typeof modes)[number], path: string): string =>
  resolvers[mode](path).toUpperCase();

test('C-7 each series token has its light and dark value, and print keeps the light value', () => {
  assert.equal(series.length, 6);
  for (const [index, name, light, dark] of series) {
    const path = `color.series.${index}`;
    assert.equal(value('light', path), hex(light), `light ${name}`);
    assert.equal(value('dark', path), hex(dark), `dark ${name}`);
    assert.equal(value('print', path), hex(light), `print ${name}`);
  }
});

test('C-5 each series has its ratio on the page, the surface and the side of its mode, 3:1 or more', () => {
  const rows = tableRows(colour, '## Contrast (C-5)').filter(([pair]) => / series \d/.test(pair));
  assert.equal(rows.length, series.length * 3 * 2);
  assert.match(colour, /3:1 or more on the page, the surface and the side of its mode/);
  const keys = new Set<string>();
  for (const [pair, colours, ratio] of rows) {
    const found = /^(Light|Dark): series (\d) \(\w+\) on (page|surface|side)$/.exec(pair);
    assert.ok(found, pair);
    const mode = found[1].toLowerCase() as 'light' | 'dark';
    const fg = value(mode, `color.series.${found[2]}`);
    const bg = value(mode, `color.${found[3]}`);
    const cells = [...colours.matchAll(/`(#[0-9A-F]{6})`/gi)].map(([cell]) => hex(cell));
    assert.deepEqual(cells, [fg, bg], pair);
    keys.add(`${found[1]} ${found[2]} ${found[3]}`);
    const computed = Math.round(contrastRatio(fg, bg) * 100) / 100;
    assert.equal(computed, Number.parseFloat(ratio), pair);
    assert.ok(computed >= 3, pair);
  }
  assert.equal(keys.size, series.length * 3 * 2);
  for (const [index] of series)
    assert.ok(
      contrastRatio(value('print', `color.series.${index}`), value('print', 'color.page')) >= 3,
      `print series ${index}`,
    );
});
