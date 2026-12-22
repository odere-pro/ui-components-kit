import { test } from 'vitest';
import assert from 'node:assert/strict';
import { group, read, resolve, tableRows } from './testing/rules.js';

const rows = tableRows(read('docs/design/icons-and-motion.md'), '## Motion (M-3)');
const motions: [string, string][] = [
  ['hover', 'Hover'],
  ['enter', 'New content'],
  ['menu', 'Menus and popovers'],
  ['working', 'Working text'],
];

const rule = (motion: string): string => {
  const row = rows.find(([name]) => name === motion);
  assert.ok(row, `M-3 has no row ${motion}`);
  return row[2];
};

const milliseconds = (cell: string): number => {
  const match = /(\d+(?:\.\d+)?) (ms|s)\b/.exec(cell);
  assert.ok(match, `no time in ${cell}`);
  return Number(match[1]) * (match[2] === 's' ? 1000 : 1);
};

const curve = (cell: string): number[] => {
  if (/\blinear\b/.test(cell)) return [0, 0, 1, 1];
  const match = /cubic-bezier\(([^)]+)\)/.exec(cell);
  assert.ok(match, `no curve in ${cell}`);
  return match[1].split(',').map(Number);
};

test('T-2d the duration and easing groups hold one token for each named motion', () => {
  const names = motions.map(([name]) => name).sort();
  assert.deepEqual(
    group('duration').sort(),
    names.map((n) => `duration.${n}`),
  );
  assert.deepEqual(
    group('easing').sort(),
    names.map((n) => `easing.${n}`),
  );
});

test('T-2d each duration token is the time of its M-3 row', () => {
  for (const [name, motion] of motions) {
    const value = String(resolve(`duration.${name}`).$value);
    assert.match(value, /^\d+ms$/, name);
    assert.equal(Number.parseInt(value, 10), milliseconds(rule(motion)), name);
  }
});

test('T-2d each easing token is the curve of its M-3 row', () => {
  for (const [name, motion] of motions)
    assert.deepEqual(resolve(`easing.${name}`).$value, curve(rule(motion)), name);
});
