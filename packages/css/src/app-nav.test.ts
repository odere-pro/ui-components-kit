import { test } from 'vitest';
import assert from 'node:assert/strict';
import { blockOf, componentText, rulesOf } from './test/read.ts';

const css = componentText('app-nav');
const LINK = ".ui-app-nav [data-part='link']";
const RAIL =
  ":root[data-left-collapsed] .ui-frame[data-ui-left-rail] > [data-slot='left'] > .ui-app-nav";
const PHONE = "[data-slot='phone-nav'] > .ui-app-nav";

const all = (text: string, selector: string, declarations: string[]) => {
  const found = rulesOf(text)
    .filter((rule) => rule.selectors.some((one) => one.replace(/\s+/g, ' ') === selector))
    .flatMap((rule) => rule.declarations);
  for (const declaration of declarations)
    assert.ok(found.includes(declaration), `${selector} ${declaration}`);
};

test('T-2 a count has the Small role in the muted colour, and the colour of the row when it is lit', () => {
  all(css, ".ui-app-nav [data-part='count']", [
    'margin-inline-start: auto',
    'color: var(--ui-color-muted)',
    'font-size: var(--ui-type-small-size)',
  ]);
  for (const lit of [':hover', "[aria-current='page']"])
    all(css, `${LINK}${lit} > [data-part='count']`, ['color: inherit']);
});

test('S-1 a button item has no look of its own', () => {
  all(css, ".ui-app-nav button[data-part='link']", ['border: 0', 'background: none']);
});

test('S-6 a rail keeps each label for a screen reader, and only with a Frame that has the rail', () => {
  const wide = blockOf(css, '@container ui-frame (width >= 880px)');
  all(wide, `${RAIL} [data-part='icon'] ~ span:not([data-part])`, [
    'position: absolute',
    'block-size: var(--ui-border-width)',
    'clip-path: inset(50%)',
  ]);
  all(wide, `${RAIL} [data-part='count']`, [
    'inline-size: var(--ui-border-width)',
    'clip-path: inset(50%)',
  ]);
  all(wide, `${RAIL} [data-part='link']:has(> [data-part='count'])::after`, [
    'inline-size: var(--ui-space-2)',
    'background: var(--ui-color-text)',
  ]);
  all(wide, `${RAIL} [aria-current='page']::before`, ['background: currentcolor']);
  for (const { selectors } of rulesOf(css))
    for (const selector of selectors.filter((text) => text.includes('-collapsed]')))
      assert.match(selector, /\.ui-frame\[data-ui-left-rail\]/);
});

test('S-5 a bar at the bottom of a phone shows each item with no button before it', () => {
  const narrow = blockOf(css, '@container ui-frame (width < 880px)');
  all(narrow, `${PHONE} > ul`, ['position: static', 'display: flex', 'flex-direction: row']);
  all(narrow, `${PHONE} > ul li`, ['flex: 1 1 0', 'min-inline-size: 0']);
});
