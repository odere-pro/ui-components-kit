import { test } from 'vitest';
import assert from 'node:assert/strict';
import { readTokens } from '../build.mjs';
import { composite, contrastRatio, parseColour, tokenResolver, withAlpha } from './contrast.ts';
import { read, tableRows } from './testing/rules.js';

const file = readTokens() as Record<string, unknown>;
const screens = read('docs/design/screens.md');
const colour = read('docs/design/colour.md');
const rows = tableRows(screens, '## The mesh (S-2)');
const themes = ['light', 'dark', 'classic-light', 'classic-dark'] as const;

const percent = (text: string | undefined, pattern: RegExp): number => {
  const found = pattern.exec(text ?? '')?.[1];
  assert.ok(found, `${text ?? ''} has no strength ${String(pattern)}`);
  return Number(found) / 100;
};

const strength = (field: string): string => {
  const row = rows.find(([name]) => name === field);
  assert.ok(row, `S-2 has no field ${field}`);
  return row[2] ?? '';
};

const sealStrength = (theme: (typeof themes)[number]): number =>
  theme.startsWith('classic')
    ? percent(colour, /In classic, the seal field of the mesh \(S-2\) has (\d+)%/)
    : percent(strength('Seal'), theme === 'light' ? /(\d+)% in light/ : /(\d+)% in dark/);

const fields = (theme: string) => {
  const token = tokenResolver(file, theme);
  return {
    token,
    side: token('color.side'),
    ink: token('color.mesh.ink'),
    seal: token('color.mesh.seal'),
  };
};

test('S-2 each field of the mesh has the strength of its row', () => {
  assert.equal(rows.length, 3);
  for (const theme of themes) {
    const token = tokenResolver(file, theme);
    const alpha = (path: string): number => parseColour(token(path)).a;
    assert.equal(alpha('color.mesh.ink'), percent(strength('Ink'), /^(\d+)%$/), theme);
    assert.equal(alpha('color.mesh.ink-soft'), percent(strength('Soft ink'), /^(\d+)%$/), theme);
    assert.equal(alpha('color.mesh.seal'), sealStrength(theme), theme);
  }
});

test('S-2 the seal field has the seal of its theme', () => {
  for (const theme of themes) {
    const token = tokenResolver(file, theme);
    const seal = withAlpha(token('color.seal'), sealStrength(theme));
    assert.deepEqual(parseColour(token('color.mesh.seal')), parseColour(seal), theme);
  }
});

test('C-9 the classic mesh spot is the 2 strongest fields at full strength', () => {
  for (const theme of ['classic-light', 'classic-dark']) {
    const { token, side, ink, seal } = fields(theme);
    assert.equal(composite(seal, composite(ink, side)), token('color.mesh-spot'), theme);
  }
});

test('C-5 the title and the lead pass on the 2 strongest fields in the order that the browser draws', () => {
  for (const theme of themes) {
    const { token, side, ink, seal } = fields(theme);
    const spot = composite(ink, composite(seal, side));
    assert.ok(contrastRatio(token('color.text'), spot) >= 4.5, `${theme} title on ${spot}`);
    assert.ok(contrastRatio(token('color.muted'), spot) >= 3, `${theme} lead on ${spot}`);
  }
});
