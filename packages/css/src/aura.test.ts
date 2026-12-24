import { test } from 'vitest';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { blockOf, components, componentText, mediaOf, withImports } from './test/read.ts';

const oneLine = (css: string): string => css.replace(/\s+/g, ' ');
const aura = withImports(join(components, 'agent-aura.css'));
const layers = ['::before', '::after'];

const hosts = ["[data-ui-aura] > [data-part='aura']", "[data-ui-aura] [data-part='box']"];

const stops = (block: string, declaration: string) => {
  const text = oneLine(block);
  for (const layer of layers)
    for (const host of hosts) assert.ok(text.includes(`${host}${layer}`), `${layer} of ${host}`);
  assert.ok(text.includes(declaration), declaration);
};

test('A-4 the AgentAura and the Composer read the same style of the aura', () => {
  const own = ['agent-aura', 'composer'].map((name) => componentText(name));
  for (const css of own) {
    assert.ok(css.includes("@import url('../shared/aura.css');"));
    assert.doesNotMatch(css, /--ui-aura-|ui-aura-pulse/);
  }
});

test('A-4 the aura knows no other part by its class, so a new part works with no change', () => {
  const names = [...aura.matchAll(/\.ui-[\w-]+/g)].map(([name]) => name);
  assert.deepEqual([...new Set(names)], ['.ui-agent-aura']);
});

test('A-4 with no script the line keeps its space to each content but a button', () => {
  const unread =
    /\.ui-agent-aura:is\( ?\[data-no-edge\], :not\(\[data-ui-bound\], :has\(> button:first-child\)\) ?\)/;
  const part = /\[data-part='aura'\]/;
  for (const layer of layers)
    assert.match(
      oneLine(aura),
      new RegExp(`${unread.source} > ${part.source}${layer} \\{ margin: calc\\(-1`),
    );
});

test('A-4 the aura is paint only, so it never makes a page wider', () => {
  for (const part of [
    "[data-ui-aura] > [data-part='aura']",
    "[data-ui-aura] > * > [data-part='box']",
  ])
    assert.match(blockOf(aura, `:where(${part})`), /contain: layout;/, part);
});

test('A-4 the aura is not in print and not in forced colours', () => {
  stops(mediaOf(aura, 'print'), 'display: none;');
  stops(mediaOf(aura, '(forced-colors: active)'), 'display: none;');
  for (const layer of layers)
    assert.ok(oneLine(aura).includes(`[data-mode='print'] ${hosts[0]}${layer}`));
});

test('A-4 the aura stands still with reduced motion, and its steady look stays', () => {
  const still = mediaOf(aura, '(prefers-reduced-motion: reduce)');
  stops(still, 'transition: none; animation: none;');
  assert.doesNotMatch(still, /opacity|display/);
});

test('A-4 the pulse goes 2 times to its full strength and starts after the fade', () => {
  assert.equal(oneLine(blockOf(aura, '@keyframes ui-aura-pulse')).trim(), '50% { opacity: 1; }');
  assert.match(
    oneLine(aura),
    /animation: ui-aura-pulse calc\(\(var\(--ui-aura-motion\) - var\(--ui-duration-menu\)\) \/ 2\) ease-in-out var\(--ui-duration-menu\) 2;/,
  );
});
