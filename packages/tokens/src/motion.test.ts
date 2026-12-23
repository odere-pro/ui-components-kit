import { test } from 'vitest';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { cssPath } from '../build.mjs';
import { group, read, resolve, semantic, tableRows } from './testing/rules.js';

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

const motionText = read('docs/design/icons-and-motion.md');

test('MOTION-2 the distance and scale tokens are the numbers of M-3', () => {
  const text = (motion: string): string => rows.find(([name]) => name === motion)?.[1] ?? '';
  const enter = /rises (\d+) px/.exec(text('New content'));
  const grow = /grows from (\d+)% and (\d+) px lower/.exec(text('Menus and popovers'));
  assert.ok(enter && grow, 'M-3 gives no distance');
  assert.equal(resolve('distance.enter').$value, `${enter[1]}px`);
  assert.equal(resolve('distance.menu').$value, `${grow[2]}px`);
  assert.equal(Number(resolve('scale.menu').$value), Number(grow[1]) / 100);
  assert.deepEqual(group('distance').sort(), ['distance.enter', 'distance.menu']);
  assert.deepEqual(group('scale'), ['scale.menu']);
});

test('MOTION-1 one prefers-reduced-motion block sets each duration to 0s, before the print block', () => {
  assert.match(motionText, /The tokens set each duration to 0 s/);
  const css = readFileSync(cssPath, 'utf8');
  const start = css.indexOf('@media (prefers-reduced-motion: reduce) {');
  assert.ok(start >= 0, 'no reduced motion block');
  assert.equal(css.indexOf('@media (prefers-reduced-motion', start + 1), -1, 'more than one block');
  assert.ok(start < css.indexOf('@media print {'), 'the print block must stay last');
  const body = css.slice(start, css.indexOf('\n}', start));
  const set = [...body.matchAll(/(--ui-[\w-]+): ([^;]+);/g)].map(([, name, value]) => [
    name,
    value,
  ]);
  assert.deepEqual(
    set.map(([name]) => name).sort(),
    [...semantic]
      .filter(([, token]) => token.$type === 'duration')
      .map(([path]) => `--ui-${path.replace(/\./g, '-')}`)
      .sort(),
  );
  for (const [name, value] of set) assert.equal(value, '0s', name);
  const outside = (css.slice(0, start) + css.slice(start + body.length))
    .split('\n}')
    .filter(
      (block) =>
        !/^\s*:root \{/.test(block) && /--ui-(duration|aura-(turn|pulse|motion))/.test(block),
    );
  assert.deepEqual(outside, [], 'a duration outside :root would win over the reduced motion block');
});
