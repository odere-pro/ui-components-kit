import { test } from 'vitest';
import assert from 'node:assert/strict';
import { componentText, mediaOf, rulesOf } from './test/read.ts';

const css = componentText('card-grid');
const has = (text: string, end: string, declaration: string) =>
  rulesOf(text).some(
    ({ selectors, declarations }) =>
      selectors.some((selector) => selector.endsWith(end)) && declarations.includes(declaration),
  );

test('S-3 a grid has even columns, and a wide card takes the full row with no fill of a gap', () => {
  assert.match(css, /auto-fill,\s*minmax\(min\(100%, calc\(2 \* var\(--ui-space-9\)\)\), 1fr\)/);
  assert.ok(has(css, "[data-part='grid']", 'gap: var(--ui-space-5)'));
  assert.ok(has(css, '[data-wide]', 'grid-column: 1 / -1'));
  assert.doesNotMatch(css, /dense|\border:/);
});

test('K-2 a button that cannot move fades only its icon, so its ring keeps the full colour', () => {
  const disabled = ".ui-button[aria-disabled='true']";
  assert.ok(has(css, `${disabled} > svg`, 'opacity: 0.4'));
  assert.ok(has(css, disabled, 'cursor: default'));
  assert.ok(!has(css, disabled, 'opacity: 0.4'));
});

test('L-4 the line at the new place is a border, so forced colours show it', () => {
  const line = 'var(--ui-border-width) solid var(--ui-color-strong)';
  assert.ok(has(css, "[data-axis='inline']", `border-inline-start: ${line}`));
  assert.ok(has(css, "[data-axis='block']", `border-block-start: ${line}`));
});

test('L-3 each button of a card is 55 by 55 px on a touch screen', () => {
  const touch = mediaOf(css, '(pointer: coarse)');
  assert.ok(has(touch, '.ui-button', 'inline-size: var(--ui-height-large)'));
  assert.ok(has(touch, '.ui-button', 'min-block-size: var(--ui-height-large)'));
});

test('C-8 in print the cards have 1 column and no button', () => {
  const print = mediaOf(css, 'print');
  assert.ok(has(print, "[data-part='grid']", 'grid-template-columns: minmax(0, 1fr)'));
  assert.ok(has(print, "[data-part='cell']", 'break-inside: avoid'));
  assert.ok(has(print, "[data-part='tools']", 'display: none'));
  assert.match(css, /\[data-mode='print'\][^{]*\[data-part='tools'\] \{\s*display: none/);
});

test('DS-3 the CardGrid reads only the variables of its spec and of the Button', () => {
  const listed =
    /^--ui-(space-[359]|color-(muted|strong|fill-quiet)|border-width|height-large|font-sans|type-label-[a-z-]+)$/;
  for (const [, variable] of css.matchAll(/var\((--ui-[\w-]+)\)/g))
    assert.match(variable ?? '', listed);
});
