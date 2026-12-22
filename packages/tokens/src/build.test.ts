import { test } from 'vitest';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildCss, cssPath, modes, readTokens, systemModes, tokenPaths } from '../build.mjs';

type File = Record<string, unknown> & {
  $metadata: { tokenSetOrder: string[] };
};

const file = readTokens() as File;
const css = await buildCss(file);
const order = file.$metadata.tokenSetOrder;
const outputSets = order.filter((set) => set !== 'primitive');
const semanticPaths = [...new Set(outputSets.flatMap((set) => tokenPaths(file[set])))];
const primitivePaths = tokenPaths(file.primitive) as string[];
const cssName = (path: string): string => `--ui-${path.replace(/\./g, '-')}`;

const declared = (text: string): string[] =>
  [...text.matchAll(/^\s*(--[\w-]+):/gm)].map(([, name]) => name);

const blockBody = (selector: string, text = css): string => {
  const start = text.indexOf(`${selector} {`);
  assert.ok(start >= 0, `no block ${selector}`);
  let depth = 0;
  for (let i = text.indexOf('{', start); i < text.length; i += 1) {
    if (text[i] === '{') depth += 1;
    if (text[i] === '}') depth -= 1;
    if (depth === 0) return text.slice(start, i + 1);
  }
  throw new Error(`open block ${selector}`);
};

const modeValues = (mode: string): Map<string, string> => {
  const own = [...blockBody(`[data-mode='${mode}']`).matchAll(/(--[\w-]+): ([^;]+);/g)];
  const shared = [...blockBody(':root').matchAll(/(--[\w-]+): ([^;]+);/g)];
  return new Map([...shared, ...own].map(([, name, value]) => [name, value]));
};

test('T-3 each semantic token builds to exactly one --ui- variable in each mode', () => {
  assert.ok(semanticPaths.length > 0);
  for (const mode of modes) {
    const names = [...modeValues(mode).keys()].sort();
    assert.deepEqual(names, semanticPaths.map(cssName).sort(), mode);
  }
});

test('T-3 each variable has the --ui- prefix and no primitive is written', () => {
  const names = declared(css);
  assert.ok(names.length > 0);
  for (const name of names) assert.match(name, /^--ui-/);
  for (const path of primitivePaths) assert.ok(!names.includes(cssName(path)), path);
});

test('T-3 light and dark have a data-mode block and a prefers-color-scheme block with equal values', () => {
  for (const mode of systemModes) {
    const attribute = blockBody(`[data-mode='${mode}']`);
    const media = blockBody(`@media (prefers-color-scheme: ${mode})`);
    const system = blockBody(':root:not([data-mode])', media);
    assert.deepEqual(declared(system), declared(attribute), mode);
    assert.equal(
      system.replace(/^.*\{/, '').replace(/\s+/g, ' '),
      attribute.replace(/^.*\{/, '').replace(/\s+/g, ' '),
      mode,
    );
  }
});

test('T-3 the build resolves each alias to its primitive value', () => {
  const light = modeValues('light');
  const dark = modeValues('dark');
  assert.equal(light.get('--ui-color-page'), '#f5f4f0');
  assert.equal(dark.get('--ui-color-page'), '#171717');
  assert.equal(light.get('--ui-space-4'), '13px');
  assert.equal(light.get('--ui-duration-hover'), '0.15s');
  assert.equal(light.get('--ui-easing-working'), 'cubic-bezier(0, 0, 1, 1)');
  for (const [, value] of [...light, ...dark]) assert.doesNotMatch(value, /\{|\}/);
});

test('T-3 the build gives the same CSS on each run', async () => {
  assert.equal(await buildCss(readTokens()), css);
});

test('T-3 dist/tokens.css is the output of the build', () => {
  assert.equal(readFileSync(cssPath, 'utf8'), css);
});

test('T-3 each name is declared once for each mode, and a value that no mode changes is only in :root', () => {
  const shared = declared(blockBody(':root'));
  assert.ok(shared.length > 0);
  for (const mode of modes) {
    const own = declared(blockBody(`[data-mode='${mode}']`));
    const all = [...shared, ...own];
    assert.equal(new Set(all).size, all.length, mode);
  }
  const values = modes.map((mode) => modeValues(mode));
  for (const name of values[0].keys()) {
    const same = values.every((v) => v.get(name) === values[0].get(name));
    assert.equal(shared.includes(name), same, name);
  }
});

const defaultBlock = (): string => {
  const media = css.indexOf('@media');
  const start = css.indexOf(':root:not([data-mode]) {');
  assert.ok(start >= 0 && start < media, 'no default block before the media blocks');
  return blockBody(':root:not([data-mode])', css.slice(start));
};

test('T3-2 with no data-mode and no system preference the dark values apply', () => {
  const values = (block: string): string[] =>
    [...block.matchAll(/(--[\w-]+): ([^;]+);/g)].map(([, name, value]) => `${name}: ${value}`);
  assert.deepEqual(values(defaultBlock()), values(blockBody("[data-mode='dark']")));
  const light = blockBody(
    ':root:not([data-mode])',
    blockBody('@media (prefers-color-scheme: light)'),
  );
  assert.deepEqual(values(light), values(blockBody("[data-mode='light']")));
  assert.ok(css.indexOf('@media (prefers-color-scheme: light)') > css.indexOf(defaultBlock()));
});

test('T3-3 each mode block sets the CSS color-scheme of its mode', () => {
  for (const mode of modes) {
    assert.match(
      blockBody(`[data-mode='${mode}']`),
      new RegExp(`color-scheme: ${mode === 'print' ? 'light' : mode};`),
      mode,
    );
  }
  for (const mode of systemModes) {
    const media = blockBody(`@media (prefers-color-scheme: ${mode})`);
    assert.match(media, new RegExp(`color-scheme: ${mode};`), mode);
  }
  assert.match(defaultBlock(), /color-scheme: dark;/);
});
