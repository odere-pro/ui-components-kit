import { test } from 'vitest';
import assert from 'node:assert/strict';
import { composite, contrastRatio, tokenResolver, withAlpha } from './contrast.js';
import { group, read, resolve, section, tableRows } from './testing/rules.js';

const rule = section(read('docs/design/agent-parts.md'), '## Agent aura (A-4)');
const found = (pattern: RegExp): number => {
  const match = pattern.exec(rule);
  assert.ok(match, `A-4 has no ${String(pattern)}`);
  return Number(match[1]);
};

const values = {
  'aura.motion': `${String(found(/The motion stops after (\d+) s/) * 1000)}ms`,
  'aura.width': `${String(found(/A line of (\d+) px/))}px`,
  'aura.rest': found(/The light goes from (\d+)%/) / 100,
  'aura.seal': found(/The seal has (\d+)%/) / 100,
  'aura.working': found(/the working colour has (\d+)%/) / 100,
  'aura.blur': `${String(found(/a blur of (\d+) px/))}px`,
};

test('A-4 each aura token has the value of the rule, and no other aura token is there', () => {
  assert.deepEqual(group('aura').sort(), Object.keys(values).sort());
  for (const [path, value] of Object.entries(values))
    assert.equal(resolve(path).$value, value, path);
});

test('A-4 the motion stops after 5 s or less, as WCAG 2.2.2 asks', () => {
  assert.ok(found(/The motion stops after (\d+) s/) <= 5);
});

const file = JSON.parse(read('packages/tokens/tokens.json')) as Parameters<typeof tokenResolver>[0];

const weakest = (theme: string, ground: string): number => {
  const colour = tokenResolver(file, theme);
  const steps = Array.from({ length: 101 }, (_, step) => step / 100);
  return Math.min(
    ...steps.map((share) =>
      contrastRatio(
        composite(withAlpha(colour('color.seal'), share), colour('color.agent.working')),
        colour(`color.${ground}`),
      ),
    ),
  );
};

test('C-6 the weakest point of the aura edge has the ratio of its row, 3:1 or more, in each theme', () => {
  const lines = section(read('docs/design/colour.md'), '## Rules from the contrast check (C-6)');
  const rows = tableRows(lines, '| Weakest point of the aura edge');
  const themes = ['light', 'dark', 'classic-light', 'classic-dark'];
  assert.deepEqual(
    rows.map(([name]) => name.toLowerCase().replace('default, ', '').replace(', ', '-')),
    themes,
  );
  for (const [at, theme] of themes.entries())
    for (const [column, ground] of ['page', 'surface', 'side'].entries()) {
      const ratio = weakest(theme, ground);
      assert.ok(ratio >= 3, `${theme} on ${ground}: ${String(ratio)}`);
      assert.equal(rows[at][column + 1], `${ratio.toFixed(2)}:1`, `${theme} on ${ground}`);
    }
});
