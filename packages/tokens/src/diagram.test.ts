import { test } from 'vitest';
import assert from 'node:assert/strict';
import { readTokens } from '../build.mjs';
import { contrastRatio, tokenResolver } from './contrast.ts';
import { flatten, read, resolve, section, tableRows } from './testing/rules.js';

const file = readTokens() as Record<string, unknown>;
const colour = read('docs/design/colour.md');
const heading = '## Diagrams (C-11)';
const rows = tableRows(colour, heading);
const themes = ['light', 'dark', 'print', 'classic-light', 'classic-dark', 'classic-print'];
const value = (theme: string, role: string): string =>
  tokenResolver(file, theme)(`color.diagram.${role}`).toUpperCase();
const ratio = (theme: string, role: string, ground: string): number =>
  Math.round(contrastRatio(value(theme, role), value(theme, ground)) * 100) / 100;

test('C-11 each role of a Diagram has the value of its row in each mode of both themes', () => {
  assert.equal(rows.length, 11);
  for (const theme of themes) {
    const dark = theme.endsWith('dark');
    for (const [role, light, night] of rows)
      assert.equal(
        `\`${value(theme, role.replace(' ', '-'))}\``,
        dark ? night : light,
        `${theme} ${role}`,
      );
  }
});

test('C-11 the table has each diagram token, and no other', () => {
  const paths = [...flatten(file.light as Parameters<typeof flatten>[0]).keys()];
  assert.deepEqual(
    paths.filter((path) => path.startsWith('color.diagram.')).sort(),
    rows.map(([role]) => `color.diagram.${role.replace(' ', '-')}`).sort(),
  );
});

test('C-11 a wash is 14% of its colour on the ground', () => {
  const share = Number(/A wash is (\d+)% of its colour/.exec(section(colour, heading))?.[1]) / 100;
  const parts = (hex: string): number[] =>
    [1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16));
  for (const mode of ['light', 'dark'])
    for (const role of ['pass', 'fail', 'model']) {
      const ground = parts(value(mode, 'ground'));
      const mixed = parts(value(mode, role)).map((part, i) =>
        Math.round(part * share + ground[i] * (1 - share)),
      );
      assert.deepEqual(parts(value(mode, `${role}-wash`)), mixed, `${mode} ${role}`);
    }
});

test('C-11 the words pass 4.5:1, and the rule names each pair that does not', () => {
  const washes = ['pass', 'fail', 'model'];
  for (const mode of ['light', 'dark', 'print']) {
    for (const role of ['text', 'muted', 'fail'])
      for (const ground of ['ground', 'raised'])
        assert.ok(ratio(mode, role, ground) >= 4.5, `${mode} ${role} on ${ground}`);
    for (const wash of washes) assert.ok(ratio(mode, 'text', `${wash}-wash`) >= 4.5, mode);
  }
  const rule = section(colour, heading);
  for (const wash of washes) {
    assert.ok(ratio('light', 'muted', `${wash}-wash`) >= 4.5, wash);
    const low = ratio('dark', 'muted', `${wash}-wash`).toFixed(2);
    assert.ok(rule.includes(`${low}:1 on ${wash}`), `${low} on ${wash}`);
  }
  assert.ok(rule.includes(`${ratio('light', 'fail', 'fail-wash').toFixed(2)}:1 in the light mode`));
  assert.ok(ratio('dark', 'fail', 'fail-wash') >= 4.5);
});

test('C-11 the words of a Diagram use the font of the system', () => {
  assert.deepEqual(resolve('font.diagram').$value, [
    'system-ui',
    '-apple-system',
    'Segoe UI',
    'Roboto',
    'sans-serif',
  ]);
});
