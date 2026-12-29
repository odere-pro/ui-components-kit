import { test } from 'vitest';
import assert from 'node:assert/strict';
import { group, read, resolve, section, tableRows } from './testing/rules.js';

const layout = read('docs/design/layout.md');
const componentRules = read('docs/design/component-rules.md');
const px = (value: string): string => `${value}px`;

test('T-2c the check box, the first row of L-5, takes its radius from the spacing scale', () => {
  const [checkBox] = tableRows(componentRules, '## Corners (L-5)');
  assert.deepEqual(checkBox, ['3', 'Check box']);
  assert.equal(resolve('space.1').$value, px(checkBox[0]));
});

test('T-2c each radius token is the radius of its L-5 row', () => {
  const [, ...rows] = tableRows(componentRules, '## Corners (L-5)');
  const names = ['small', 'control', 'large', 'dialog'];
  assert.equal(rows.length, names.length);
  assert.deepEqual(group('radius').sort(), names.map((n) => `radius.${n}`).sort());
  names.forEach((name, i) => assert.equal(resolve(`radius.${name}`).$value, px(rows[i][0]), name));
});

test('T-2c each height token is the height of its L-3 control row', () => {
  const rows = tableRows(componentRules, '## The padding rule of components (L-3)');
  const names = ['small', 'control', 'large'];
  assert.deepEqual(group('height').sort(), names.map((n) => `height.${n}`).sort());
  names.forEach((name, i) => {
    assert.match(rows[i][1], /^\d+$/, `${name} has no fixed height in L-3`);
    assert.equal(resolve(`height.${name}`).$value, px(rows[i][1]), name);
  });
});

test('T-2c the radius of each L-3 row equals the L-5 radius of the same size', () => {
  const rows = tableRows(componentRules, '## The padding rule of components (L-3)');
  const radii = new Set(group('radius').map((path) => resolve(path).$value));
  for (const row of rows) assert.ok(radii.has(px(row[5])), `${row[0]}: ${row[5]} px`);
});

test('T-2c the border and focus widths are the values of L-4', () => {
  const rule = section(componentRules, '## Borders (L-4)');
  const border = /Every border is (\d+) px/.exec(rule);
  const focus = /focus ring is a (\d+) px outline with an offset of (\d+) px/.exec(rule);
  assert.ok(border && focus, 'L-4 gives no width');
  assert.deepEqual(group('border'), ['border.width']);
  assert.deepEqual(group('focus').sort(), ['focus.offset', 'focus.width']);
  assert.equal(resolve('border.width').$value, px(border[1]));
  assert.equal(resolve('focus.width').$value, px(focus[1]));
  assert.equal(resolve('focus.offset').$value, px(focus[2]));
});

test('SIZE-1 L-3 says that the small height is never pressable', () => {
  assert.match(componentRules, /`height\.small` is for display only\. It is never pressable/);
  assert.match(componentRules, /A pressable part uses `height\.control` or larger/);
});

test('L-2 body text takes the full width, and the measure is the limit that a page can set', () => {
  const rule = section(layout, '## Grid (L-2)');
  assert.match(rule, /A line of body text takes the full width of its content/);
  const limit = /A page can limit it to (\d+) px/.exec(rule);
  const measure = /keep the limit of (\d+) px \(`width\.measure`\)/.exec(rule);
  assert.ok(limit && measure, 'L-2 gives no measure');
  assert.deepEqual(group('width'), ['width.text', 'width.measure', 'width.dialog']);
  assert.equal(resolve('width.text').$value, '100%');
  assert.equal(resolve('width.measure').$value, px(measure[1]));
  assert.equal(limit[1], measure[1]);
});

test('S-1 the side tokens are the start widths of the side columns', () => {
  const rule = section(layout, '## The width of a side column (S-6)');
  const width = /from (\d+) px to (\d+) px/.exec(rule);
  const start =
    /The left column starts at (\d+)% of that range, and the right column at (\d+)%/.exec(rule);
  assert.ok(width && start, 'S-6 gives no width');
  const step = (n: number): number => Number.parseInt(resolve(`space.${n}`).$value as string, 10);
  assert.equal(step(9) + step(6), Number(width[1]));
  assert.equal(2 * step(9) + step(8), Number(width[2]));
  assert.deepEqual(group('side').sort(), [
    'side.left',
    'side.now.left',
    'side.now.right',
    'side.right',
  ]);
  for (const side of ['left', 'right'])
    assert.equal(resolve(`side.now.${side}`).$value, resolve(`side.${side}`).$value);
  assert.equal(Number(resolve('side.left').$value) * 100, Number(start[1]));
  assert.equal(Number(resolve('side.right').$value) * 100, Number(start[2]));
});
