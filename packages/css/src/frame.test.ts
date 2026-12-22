import { test } from 'vitest';
import assert from 'node:assert/strict';
import { blockOf, componentText, mediaOf, rulesOf } from './test/read.ts';

const css = componentText('frame');
const narrow = blockOf(css, '@container ui-frame (width < 880px)');

const declarationsOf = (text: string, selector: string): string[] =>
  rulesOf(text)
    .filter((rule) => rule.selectors.includes(selector))
    .flatMap((rule) => rule.declarations);

test('L-2 no gutter is between a side column and the content', () => {
  assert.ok(
    declarationsOf(css, '.ui-frame').includes('grid-template-columns: repeat(13, minmax(0, 1fr))'),
  );
  assert.doesNotMatch(css, /column-gap/);
});

test('S-1 the side ground is behind each side column, over each row of the Frame', () => {
  for (const [side, columns] of [
    ['.ui-frame::before', '1 / -1 / span 3'],
    [".ui-frame:has(> [data-slot='right'])::after", '11 / -1 / -1'],
  ] as const) {
    const [ground = ''] = css.split(`${side} {`).slice(1);
    const rule = ground.slice(0, ground.indexOf('}'));
    assert.ok(rule.includes(`grid-area: 1 / ${columns};`), side);
    assert.ok(rule.includes('align-self: stretch;'), side);
    assert.ok(rule.includes('background: var(--ui-color-side);'), side);
  }
});

test('L-4 a header does not cover the focus ring of the main slot', () => {
  const main = ".ui-frame > main:has(> [data-slot='content']):focus-visible";
  assert.ok(declarationsOf(css, main).includes('outline: none'));
  const ring = declarationsOf(css, `${main}::after`);
  assert.ok(ring.includes('outline: var(--ui-focus-width) solid var(--ui-color-focus)'));
  assert.ok(ring.includes('pointer-events: none'));
});

test('M-4 the space of the scrollbar stays reserved, also in the top bar', () => {
  assert.ok(declarationsOf(css, '.ui-frame > aside').includes('scrollbar-gutter: stable'));
  assert.doesNotMatch(css, /scrollbar-gutter: auto/);
});

test('M-4 the space of the scrollbar is a part of the padding at the end side', () => {
  const side = declarationsOf(css, '.ui-frame > aside');
  assert.ok(side.includes('padding-inline: var(--ui-space-4) 0'));
  assert.ok(side.includes('grid-template-columns: calc(100cqi * 3 / 13 - 2 * var(--ui-space-4))'));
  const space = declarationsOf(narrow, ".ui-frame > [data-slot='left']::after");
  assert.ok(space.includes('inline-size: calc(2 * var(--ui-space-5) - 100cqi + 100%)'));
});

test('C-8 print shows the main slot alone, with no side ground', () => {
  const print = mediaOf(css, 'print');
  assert.ok(declarationsOf(print, '.ui-frame::before').includes('display: none'));
  assert.ok(declarationsOf(print, '.ui-frame::after').includes('display: none'));
  const main = declarationsOf(print, '.ui-frame > main');
  assert.ok(main.includes('margin: 0') && main.includes('padding: 0'));
});
