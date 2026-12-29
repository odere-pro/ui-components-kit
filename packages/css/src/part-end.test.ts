import { test } from 'vitest';
import assert from 'node:assert/strict';
import { blockOf, componentText, mediaOf, rulesOf } from './test/read.ts';

const css = componentText('part-end');
const declared = (text: string, selector: string, declaration: string) =>
  rulesOf(text).some(
    (rule) => rule.selectors.includes(selector) && rule.declarations.includes(declaration),
  );
const ROOT = '.ui-part-end';
const LINK = `${ROOT} > .ui-link`;
const PREVIOUS = "[data-part='previous']";

test('L-1 the Links are 1 row with 21 px between them, and 8 px between 2 rows', () => {
  for (const line of [
    'display: flex',
    'flex-wrap: wrap',
    'gap: var(--ui-space-3) var(--ui-space-5)',
  ])
    assert.ok(declared(css, ROOT, line), line);
  assert.ok(declared(css, LINK, 'overflow-wrap: anywhere'));
});

test('L-1 in a narrow container each Link has its own line', () => {
  const narrow = blockOf(css, '@container ui-part-end (width < 440px)');
  assert.ok(declared(css, ROOT, 'container: ui-part-end / inline-size'));
  assert.ok(declared(narrow, LINK, 'flex-basis: 100%'));
});

test('the source is at the end side', () => {
  assert.ok(declared(css, `${ROOT} > [data-part='source']`, 'margin-inline-start: auto'));
});

test('M-1 the icon of the part before is 8 px in front of its text', () => {
  assert.ok(declared(css, `${ROOT} > ${PREVIOUS} > svg`, 'margin-inline: 0 var(--ui-space-3)'));
});

test('M-2 from right to left the 2 icons change their direction, and the icon of the source does not', () => {
  const turned = rulesOf(css).filter(({ declarations }) => declarations.includes('scale: -1 1'));
  assert.deepEqual(
    turned.map(({ selectors }) => selectors),
    [[`${ROOT}:is([dir='rtl']`, `[dir='rtl'] *) > :is(${PREVIOUS}`, "[data-part='next']) > svg"]],
  );
});

test('S-5 each Link is 55 px high on a touch screen', () => {
  assert.ok(
    declared(mediaOf(css, '(pointer: coarse)'), LINK, 'min-block-size: var(--ui-height-large)'),
  );
  assert.ok(declared(css, LINK, 'align-content: center'));
});

test('C-8 the PartEnd does not print', () => {
  assert.ok(declared(mediaOf(css, 'print'), ROOT, 'display: none'));
  assert.ok(declared(css, `[data-mode='print'] ${ROOT}`, 'display: none'));
});

test('L-3 the PartEnd has no outer margin, and a Part gives it 55 px at its end', () => {
  assert.ok(
    !rulesOf(css).some(
      ({ selectors, declarations }) =>
        selectors.includes(ROOT) && declarations.some((line) => line.startsWith('margin')),
    ),
  );
  assert.ok(
    declared(
      componentText('part'),
      '.ui-part > .ui-part-end:last-child',
      'margin-block-start: var(--ui-space-7)',
    ),
  );
});

test('DS-3 the PartEnd reads only the variables of its spec', () => {
  const read = [...css.matchAll(/var\((--ui-[\w-]+)\)/g)].map((match) => match[1] ?? '');
  assert.ok(read.length > 0);
  for (const variable of read)
    assert.match(variable, /^--ui-(space-[35]|height-large|font-sans|type-body-[a-z-]+)$/);
});
