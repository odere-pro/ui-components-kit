import { test } from 'vitest';
import assert from 'node:assert/strict';
import { flattenSet, read, resolve, section, tableRows } from './testing/rules.js';

type Token = { $type: string; $value: unknown };

const component = flattenSet('component');
const modes = ['light', 'dark'] as const;
const semantic = (mode: (typeof modes)[number]): Map<string, Token> =>
  new Map([...flattenSet('semantic'), ...flattenSet(mode)]);
const primitives = flattenSet('primitive');

const reference = (value: unknown): { target: string; alpha: number } => {
  const text = String(value);
  const alias = /^\{([^}]+)\}$/.exec(text);
  if (alias) return { target: alias[1], alpha: 1 };
  const mix = /^rgba\(\{([^}]+)\}, (0(?:\.\d+)?|1)\)$/.exec(text);
  assert.ok(mix, `${text} is not an alias or an rgba() mix`);
  return { target: mix[1], alpha: Number(mix[2]) };
};

const hex = (mode: (typeof modes)[number], path: string): string => {
  const token = semantic(mode).get(path);
  assert.ok(token, `${mode}: ${path} is missing`);
  const primitive = primitives.get(reference(token.$value).target);
  assert.ok(primitive, `${mode}: ${path} does not resolve`);
  return String(primitive.$value).toUpperCase();
};

const channels = (value: string): number[] =>
  [1, 3, 5].map((i) => Number.parseInt(value.slice(i, i + 2), 16));

const over = (top: string, alpha: number, ground: string): string =>
  '#' +
  channels(top)
    .map((c, i) => Math.round(c * alpha + channels(ground)[i] * (1 - alpha)))
    .map((c) => c.toString(16).padStart(2, '0').toUpperCase())
    .join('');

const components = read('docs/design/components.md');
const colour = read('docs/design/colour.md');
const componentRules = read('docs/design/component-rules.md');

test('T-2b the component set exists and each component token refers only to the semantic layer', () => {
  assert.ok(component.size > 0);
  for (const mode of modes) {
    for (const [path, token] of component) {
      const { target } = reference(token.$value);
      assert.ok(semantic(mode).has(target), `${mode}: ${path} points to ${target}`);
      assert.ok(!primitives.has(target), `${path} points to a primitive`);
      assert.equal(semantic(mode).get(target)?.$type, token.$type, `${path} type`);
    }
  }
});

test('T-2b the quiet fills are ink at the K-1 and K-2 shares of the text colour', () => {
  const quiet = /Quiet \| Ink at (\d+)% of its background/.exec(
    section(components, '## Buttons (K-1)'),
  );
  const states = section(componentRules, '## Button states (K-2)');
  const hover = /Hover \| [^|]+\| Ink at (\d+)%/.exec(states);
  const pressed = /Pressed \| [^|]+\| Ink at (\d+)%/.exec(states);
  assert.ok(quiet && hover && pressed, 'K-1 or K-2 gives no share');
  for (const [path, share] of [
    ['color.fill.quiet', quiet[1]],
    ['color.fill.quiet-hover', hover[1]],
    ['color.fill.quiet-pressed', pressed[1]],
  ]) {
    const token = component.get(path);
    assert.ok(token, `${path} is missing`);
    assert.deepEqual(
      reference(token.$value),
      { target: 'color.text', alpha: Number(share) / 100 },
      path,
    );
  }
});

test('T-2b the quiet fill on the page gives the B1 ground of C-5 in each mode', () => {
  const rows = tableRows(colour, '## Contrast (C-5)');
  const alpha = reference(component.get('color.fill.quiet')?.$value).alpha;
  for (const mode of modes) {
    const label = `${mode === 'light' ? 'Light' : 'Dark'}: text on B1 on the page`;
    const row = rows.find(([pair]) => pair === label);
    assert.ok(row, `C-5 has no row ${label}`);
    const ground = /on `(#[0-9A-F]{6})`/i.exec(row[1]);
    assert.ok(ground, label);
    assert.equal(
      over(hex(mode, 'color.text'), alpha, hex(mode, 'color.page')),
      ground[1].toUpperCase(),
      mode,
    );
  }
});

test('T-2b the focus and strong colours are the L-4 edges in each mode', () => {
  const rows = tableRows(componentRules, '## Borders (L-4)');
  for (const [edge, path] of [
    ['Focus', 'color.focus'],
    ['Strong', 'color.strong'],
  ]) {
    const row = rows.find(([name]) => name === edge);
    assert.ok(row, `L-4 has no row ${edge}`);
    const token = component.get(path);
    assert.ok(token, `${path} is missing`);
    const target = reference(token.$value).target;
    modes.forEach((mode, i) =>
      assert.equal(
        hex(mode, target),
        row[1 + i].replace(/`/g, '').toUpperCase(),
        `${mode} ${path}`,
      ),
    );
  }
});

test('T-2b the row heights are the comfortable and compact rows of K-7', () => {
  const rows = tableRows(components, '## Table rows (K-7)');
  for (const [part, path] of [
    ['Comfortable row', 'size.row.comfortable'],
    ['Compact row', 'size.row.compact'],
  ]) {
    const row = rows.find(([name]) => name === part);
    assert.ok(row, `K-7 has no row ${part}`);
    const token = component.get(path);
    assert.ok(token, `${path} is missing`);
    const primitive = primitives.get(
      reference(semantic('light').get(reference(token.$value).target)?.$value).target,
    );
    assert.equal(primitive?.$value, row[1].replace(' ', ''), path);
  }
});

const luminance = (value: string): number => {
  const [r, g, b] = channels(value).map((c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: string, b: string): number => {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
};

test('T-2b text and muted icons stay readable on each quiet fill, on each ground, in each mode (DS-2)', () => {
  const fills = ['color.fill.quiet', 'color.fill.quiet-hover', 'color.fill.quiet-pressed'];
  let count = 0;
  for (const mode of modes) {
    for (const path of fills) {
      const { target, alpha } = reference(component.get(path)?.$value);
      for (const ground of ['color.page', 'color.surface', 'color.side']) {
        const fill = over(hex(mode, target), alpha, hex(mode, ground));
        const text = contrast(hex(mode, 'color.text'), fill);
        const icon = contrast(hex(mode, 'color.muted'), fill);
        assert.ok(text >= 4.5, `${mode} text on ${path} on ${ground}: ${text.toFixed(2)}`);
        assert.ok(icon >= 3, `${mode} muted icon on ${path} on ${ground}: ${icon.toFixed(2)}`);
        count += 2;
      }
    }
  }
  assert.equal(count, modes.length * 3 * 3 * 2);
});

test('K-8 the least width of the Dialog is the value of the rule', () => {
  const least = /\| Width \|[^\n]*?(\d+) px \(`width\.dialog`\) or more/.exec(components);
  assert.ok(least, 'K-8 gives no least width');
  assert.equal(resolve('width.dialog').$value, `${String(least[1])}px`);
});
