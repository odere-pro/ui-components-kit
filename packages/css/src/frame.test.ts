import { test } from 'vitest';
import assert from 'node:assert/strict';
import { blockOf, componentText, mediaOf, rulesOf } from './test/read.ts';

const css = componentText('frame');
const narrow = blockOf(css, '@container ui-frame (width < 880px)');

const declarationsOf = (text: string, selector: string): string[] =>
  rulesOf(text)
    .filter((rule) => rule.selectors.includes(selector))
    .flatMap((rule) => rule.declarations);

const RANGE = '(var(--ui-space-9) + var(--ui-space-7))';
const widthOf = (side: string, less = ''): string =>
  `calc(var(--ui-space-9) + var(--ui-space-6) + ${RANGE} * var(--ui-side-${side})${less})`;
const plain = (texts: string[]): string[] =>
  texts.map((text) => text.replace(/\( /g, '(').replace(/ \)/g, ')'));
const wide = blockOf(css, '@container ui-frame (width >= 880px)');
const widest = blockOf(css, '@container ui-frame (width >= 1266px)');

test('L-2, S-6 a side column has its own width, and the content takes the rest with no gutter', () => {
  assert.ok(
    plain(declarationsOf(css, '.ui-frame')).includes(
      `grid-template-columns: minmax(0, ${widthOf('left')}) minmax(0, 1fr) minmax(0, ${widthOf('right')})`,
    ),
  );
  assert.doesNotMatch(css, /column-gap|repeat\(13/);
});

test('S-6 a control shows only next to its column, and never on the top bar step or in print', () => {
  for (const side of ['left', 'right'])
    for (const part of ['toggle', 'handle'])
      assert.ok(
        declarationsOf(css, `.ui-frame > [data-part='${side}-${part}']`).includes('display: none'),
        `${side} ${part}`,
      );
  assert.ok(
    declarationsOf(wide, ".ui-frame > [data-part='left-handle']").includes('display: grid'),
  );
  assert.ok(
    declarationsOf(widest, ".ui-frame > [data-part='right-handle']").includes('display: grid'),
  );
  assert.doesNotMatch(narrow, /data-part='(left|right)-/);
});

test('S-6 a saved collapse has no effect on a Frame with no control to undo it', () => {
  for (const { selectors } of rulesOf(css))
    for (const selector of selectors.filter((text) => text.includes('-collapsed]')))
      assert.match(selector, /\.ui-frame\[data-ui-side-controls\]/);
});

test('S-1 the side ground is behind each side column, over each row of the Frame', () => {
  for (const [side, columns] of [
    ['.ui-frame::before', '1 / -1 / 2'],
    [".ui-frame:has(> [data-slot='right'])::after", '3 / -1 / -1'],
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
  for (const name of ['left', 'right'])
    assert.ok(
      plain(declarationsOf(css, `.ui-frame > [data-slot='${name}']`)).includes(
        `grid-template-columns: ${widthOf(name, ' - 2 * var(--ui-space-4)')}`,
      ),
      name,
    );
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

test('S-1 the slot top is a bar of 55 px over each column, and it stays at the top', () => {
  const bar = declarationsOf(css, ".ui-frame > [data-slot='top']");
  for (const line of [
    'position: sticky',
    'inset-block-start: 0',
    'grid-area: 1 / 1 / -1 / -1',
    'block-size: var(--ui-height-large)',
    'background: var(--ui-color-side)',
  ])
    assert.ok(bar.includes(line), line);
  for (const [text, side] of [
    [wide, 'left'],
    [widest, 'right'],
  ] as const) {
    const column = declarationsOf(
      text,
      `.ui-frame:has(> [data-slot='top']) > [data-slot='${side}']`,
    );
    assert.ok(column.includes('inset-block-start: var(--ui-height-large)'), side);
    assert.ok(column.includes('block-size: calc(100dvh - var(--ui-height-large))'), side);
  }
});

test('S-1 the slot top covers no target of a link and does not print', () => {
  for (const each of ['', ' *'])
    assert.ok(
      declarationsOf(
        css,
        `.ui-frame:has(> [data-slot='top']) > :is(main, [data-slot='right'])${each}`,
      ).includes('scroll-margin-block-start: var(--ui-height-large)'),
    );
  assert.ok(
    declarationsOf(mediaOf(css, 'print'), ".ui-frame > [data-slot='top']").includes(
      'display: none',
    ),
  );
});

test('S-1 the links of a top bar wrap out of view only when a script counts them', () => {
  const nav = blockOf(componentText('app-nav'), '@container ui-frame (width >= 880px)');
  const cut = "[data-slot='top'] > .ui-app-nav:has(> [data-part='more']) > ul";
  const scripted = blockOf(nav, '@media (scripting: enabled)');
  assert.ok(declarationsOf(scripted, cut).includes('overflow: hidden'));
  assert.ok(
    declarationsOf(nav, "[data-slot='top'] > .ui-app-nav > ul").includes('overflow-x: auto'),
  );
});
