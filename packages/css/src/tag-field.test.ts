import { test } from 'vitest';
import assert from 'node:assert/strict';
import { componentText, importsOf, mediaOf, rulesOf } from './test/read.ts';

const css = componentText('tag-field');
const box = "[data-part='box']";
const has = (text: string, end: string, declaration: string, start = '') =>
  rulesOf(text).some(
    ({ selectors, declarations }) =>
      selectors.some((selector) => selector.startsWith(start) && selector.endsWith(end)) &&
      declarations.includes(declaration),
  );

test('K-4 the TagField has the field and the list of the Autocomplete', () => {
  assert.deepEqual(importsOf(css), ['./autocomplete.css']);
});

test('L-3 the entries wrap with 8 px between them, and a long one wraps inside its Button', () => {
  assert.ok(has(css, "[data-part='entries']:not([hidden])", 'flex-wrap: wrap'));
  assert.ok(has(css, "[data-part='entries']:not([hidden])", 'gap: var(--ui-space-3)'));
  assert.ok(has(css, "> [data-part='label']", 'overflow-wrap: anywhere'));
});

test('K-2 the disabled Button fades 1 time, because the box has the opacity', () => {
  assert.ok(has(css, "[data-part='add']:disabled", 'opacity: 1'));
});

test('C-8 print shows each entry as a text, and no field, no Button and no icon', () => {
  const entries = `:has(> [data-part='entries']:not([hidden])) > ${box}`;
  for (const [text, start] of [
    [mediaOf(css, 'print'), '.ui-tag-field'],
    [css, "[data-mode='print'] .ui-tag-field"],
  ] as const) {
    for (const end of [entries, "[data-part='add']", '> svg'])
      assert.ok(has(text, end, 'display: none', start), end);
    assert.ok(has(text, "[data-part='entry'] > .ui-button", 'background: none', start));
  }
});

test('DS-3 the TagField reads only the variables of its spec', () => {
  const listed = /^--ui-(space-[23]|height-control|border-width)$/;
  for (const [, variable] of css.matchAll(/var\((--ui-[\w-]+)\)/g))
    assert.match(variable ?? '', listed);
});
