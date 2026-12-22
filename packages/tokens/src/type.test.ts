import { test } from 'vitest';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { cssPath } from '../build.mjs';
import { group, read, resolve, tableRows } from './testing/rules.js';

const type = read('docs/design/type.md');
const roles = tableRows(type, '## Roles (T-2)');
const fonts = tableRows(type, '## Fonts (T-1)');
const properties = ['size', 'line-height', 'weight', 'letter-spacing'] as const;
const key = (role: string): string => role.toLowerCase();

test('TYPE-1 T-2 has 12 roles and each role has 4 type tokens, and no other type token exists', () => {
  assert.equal(roles.length, 12);
  const expected = roles.flatMap(([role]) =>
    properties.map((property) => `type.${key(role)}.${property}`),
  );
  assert.deepEqual(group('type').sort(), expected.sort());
});

test('TYPE-1 each type token has the value of its row in T-2', () => {
  for (const [role, size, lineHeight, weight, spacing] of roles) {
    const at = (property: string): unknown => resolve(`type.${key(role)}.${property}`).$value;
    assert.equal(at('size'), `${size}px`, `${role} size`);
    assert.equal(at('line-height'), `${lineHeight}px`, `${role} line height`);
    assert.equal(Number(at('weight')), Number(weight), `${role} weight`);
    assert.equal(at('letter-spacing'), spacing, `${role} letter spacing`);
  }
});

test('TYPE-1 font.sans and font.mono are the fonts of T-1, each with one generic fallback', () => {
  const font = (use: string): string => {
    const row = fonts.find(([role]) => role.startsWith(use));
    assert.ok(row, `T-1 has no row ${use}`);
    return row[1];
  };
  assert.deepEqual(resolve('font.sans').$value, [font('All text'), 'sans-serif']);
  assert.deepEqual(resolve('font.mono').$value, [font('Code only'), 'monospace']);
  assert.deepEqual(group('font').sort(), ['font.mono', 'font.sans']);
});

test('TYPE-1 the built CSS holds the type and font variables', () => {
  const css = readFileSync(cssPath, 'utf8');
  const root = css.slice(css.indexOf(':root {'), css.indexOf('}', css.indexOf(':root {')));
  const declared = new Map(
    [...root.matchAll(/(--ui-[\w-]+): ([^;]+);/g)].map(([, name, value]) => [name, value]),
  );
  for (const [role, size, lineHeight, weight, spacing] of roles) {
    const css = `--ui-type-${key(role)}`;
    assert.equal(declared.get(`${css}-size`), `${size}px`, role);
    assert.equal(declared.get(`${css}-line-height`), `${lineHeight}px`, role);
    assert.equal(declared.get(`${css}-weight`), weight, role);
    assert.equal(declared.get(`${css}-letter-spacing`), spacing, role);
  }
  assert.match(root, /--ui-font-sans: Geist, sans-serif;/);
  assert.match(root, /--ui-font-mono: 'Fragment Mono', monospace;/);
});

test('TYPE-2 the T-2 table follows its line-height note, except the roles the note names', () => {
  const note =
    /2 roles are exceptions: Code has (\d+) px, so code lines up with body text, and Display has (\d+) px/.exec(
      type,
    );
  assert.ok(note, 'the T-2 note names no exceptions');
  const exceptions = new Map([
    ['Code', note[1]],
    ['Display', note[2]],
  ]);
  for (const [role, size, lineHeight] of roles) {
    if (exceptions.has(role)) {
      assert.equal(lineHeight, exceptions.get(role), role);
      continue;
    }
    if (Number(size) <= 16)
      assert.equal(Number(lineHeight), Math.round(Number(size) * 1.618), role);
    else if (/^H[1-3]$/.test(role)) {
      const ratio = Number(lineHeight) / Number(size);
      assert.ok(ratio > 1.1 && ratio < 1.2, `${role} ${ratio}`);
    }
  }
});
