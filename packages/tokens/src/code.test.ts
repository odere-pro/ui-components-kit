import { test } from 'vitest';
import assert from 'node:assert/strict';
import { readTokens } from '../build.mjs';
import { contrastRatio, pairsByMode, tokenResolver } from './contrast.ts';
import { read, tableRows } from './testing/rules.js';

const file = readTokens() as Record<string, unknown>;
const colour = read('docs/design/colour.md');
const heading = '## Code colours (C-11)';
const modes = ['light', 'dark', 'print'] as const;
const parts = ['option', 'name', 'string', 'comment'];
const grounds = ['page', 'surface', 'side'] as const;

const tables = () => {
  const rows = tableRows(colour, heading);
  const values = rows.filter(([, token]) => token.startsWith('`color.code.'));
  const ratios = rows.filter(([part, first]) => parts.includes(part) && first.endsWith(':1'));
  return { values, ratios };
};

const column = (mode: (typeof modes)[number], ground: (typeof grounds)[number]): number => {
  if (mode === 'print') return 6;
  if (mode === 'light') return ground === 'page' ? 1 : 2;
  return 3 + grounds.indexOf(ground);
};

test('C-11 each code token has the value of its row in each mode, in both themes', () => {
  const { values } = tables();
  assert.deepEqual(
    values.map(([part, token]) => [part, token]),
    parts.map((part) => [part, `\`color.code.${part}\``]),
  );
  for (const [part, , ...cells] of values)
    for (const [index, mode] of modes.entries())
      for (const theme of [mode, `classic-${mode}`])
        assert.equal(
          `\`${tokenResolver(file, theme)(`color.code.${part}`).toUpperCase()}\``,
          cells[index],
          `${theme} ${part}`,
        );
});

test('C-11 each code colour has the ratio of its row on the page, the surface and the side', () => {
  const { ratios } = tables();
  assert.deepEqual(
    ratios.map(([part]) => part),
    parts,
  );
  for (const row of ratios)
    for (const mode of modes)
      for (const ground of grounds) {
        const resolve = tokenResolver(file, mode);
        const ratio = contrastRatio(resolve(`color.code.${row[0]}`), resolve(`color.${ground}`));
        assert.equal(`${ratio.toFixed(2)}:1`, row[column(mode, ground)], `${mode} ${row[0]}`);
      }
});

test('C-11 a code colour is text, so each mode checks it at 4.5:1 on its 3 grounds', () => {
  for (const mode of modes)
    for (const part of parts)
      assert.deepEqual(
        pairsByMode[mode]
          .filter((pair) => pair.fg === `color.code.${part}`)
          .map((pair) => `${String(pair.bg)} ${String(pair.need)}`),
        grounds.map((ground) => `color.${ground} 4.5`),
        `${mode} ${part}`,
      );
});
