import { test } from 'vitest';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildCss, classicCssPath, cssPath, readTokens, themes } from '../build.mjs';
import { checkPairs, pairsByMode, tokenResolver } from './contrast.ts';
import { read, root, tableRows } from './testing/rules.js';

type Tree = { [key: string]: Tree | { $value: unknown } };

const file = readTokens() as Record<string, unknown>;
const colour = read('docs/design/colour.md');
const rows = tableRows(colour, '## Classic theme (C-9)');
const modes = ['light', 'dark', 'print'] as const;
const states = ['working', 'waiting for input', 'error', 'done'];

const value = (theme: string, path: string): string =>
  tokenResolver(file, theme)(path).toUpperCase();

const hex = (cell: string): string => {
  const found = /`(#[0-9A-F]{6})`/i.exec(cell);
  assert.ok(found, `${cell} has no colour`);
  return found[1].toUpperCase();
};

const pathOf = (role: string): string => {
  if (role.startsWith('series ')) return `color.series.${role.slice('series '.length)}`;
  if (states.includes(role)) return `color.agent.${role.replace(/ /g, '-')}`;
  return `color.${role.replace(/ /g, '-')}`;
};

const paths = (tree: Tree, base = ''): string[] =>
  Object.entries(tree).flatMap(([key, node]) => {
    const path = base ? `${base}.${key}` : key;
    return '$value' in node ? [path] : paths(node as Tree, path);
  });

const selectors = (css: string): string[] =>
  css.split('\n').filter((line) => line.trimEnd().endsWith('{'));

const variables = (css: string): string[] =>
  [...new Set([...css.matchAll(/(--ui-[\w-]+):/g)].map(([, name]) => name))].sort();

test('C-9 each classic role has the light and the dark value of its row', () => {
  assert.equal(rows.length, 19);
  for (const [role, light, dark] of rows) {
    assert.equal(value('classic-light', pathOf(role)), hex(light), `light ${role}`);
    assert.equal(value('classic-dark', pathOf(role)), hex(dark), `dark ${role}`);
  }
});

test('C-9 a role that C-9 does not list keeps the default value, and classic print is C-8', () => {
  const listed = new Set(rows.map(([role]) => pathOf(role)));
  const colours = paths(file.light as Tree);
  assert.ok(colours.length > listed.size);
  for (const path of colours) {
    if (!listed.has(path)) {
      assert.equal(value('classic-light', path), value('light', path), `light ${path}`);
      assert.equal(value('classic-dark', path), value('dark', path), `dark ${path}`);
    }
    assert.equal(value('classic-print', path), value('print', path), `print ${path}`);
  }
});

test('C-9 each classic mode set holds the same paths as the default mode set', () => {
  for (const mode of ['light', 'dark'])
    assert.deepEqual(
      paths(file[`classic-${mode}`] as Tree).sort(),
      paths(file[mode] as Tree).sort(),
    );
});

test('C-9 each pair of the classic theme meets DS-2 in each mode', () => {
  for (const mode of modes) checkPairs(tokenResolver(file, `classic-${mode}`), pairsByMode[mode]);
});

test('T-1 the classic fonts are the stacks of the T-1 classic note', () => {
  const type = read('docs/design/type.md');
  const stack = (label: string): string[] => {
    const found = new RegExp(`${label}: ((?:\`[^\`]+\`(?:, )?)+)\\.`, 'i').exec(type);
    assert.ok(found, `T-1 has no classic ${label}`);
    return [...found[1].matchAll(/`([^`]+)`/g)].map(([, name]) => name);
  };
  const fonts = (file.classic as { font: Record<string, { $value: string }> }).font;
  const primitive = (ref: string): unknown =>
    ref
      .slice(1, -1)
      .split('.')
      .reduce<unknown>((node, key) => (node as Record<string, unknown>)[key], file.primitive);
  assert.deepEqual((primitive(fonts.sans.$value) as { $value: unknown }).$value, stack('all text'));
  assert.deepEqual((primitive(fonts.mono.$value) as { $value: unknown }).$value, stack('code'));
  const quote = (name: string): string => (name.includes(' ') ? `'${name}'` : name);
  const classic = readFileSync(classicCssPath, 'utf8');
  for (const [role, label] of [
    ['sans', 'all text'],
    ['mono', 'code'],
  ])
    assert.ok(classic.includes(`--ui-font-${role}: ${stack(label).map(quote).join(', ')};`), role);
  assert.match(type, /The classic Button uses weight 500/);
  assert.match(classic, /--ui-type-button-weight: 500;/);
  assert.match(readFileSync(cssPath, 'utf8'), /--ui-type-button-weight: 450;/);
});

test('T-5 the build writes one CSS file for each theme, with the same variables', async () => {
  const main = readFileSync(cssPath, 'utf8');
  const classic = readFileSync(classicCssPath, 'utf8');
  assert.equal(main, await buildCss(file, themes.default));
  assert.equal(classic, await buildCss(file, themes.classic));
  assert.deepEqual(variables(classic), variables(main));
  assert.deepEqual(selectors(classic), selectors(main));
  assert.notEqual(classic, main);
});

test('T-5 the package exports the CSS file of each theme', () => {
  const pkg = JSON.parse(read('packages/tokens/package.json')) as {
    exports: Record<string, unknown>;
  };
  assert.equal(pkg.exports['./tokens.css'], './dist/tokens.css');
  assert.equal(pkg.exports['./classic.css'], './dist/classic.css');
  for (const target of Object.values(pkg.exports).filter((v) => typeof v === 'string'))
    assert.ok(existsSync(join(root, 'packages/tokens', String(target))), String(target));
});
