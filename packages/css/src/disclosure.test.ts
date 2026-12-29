import { test } from 'vitest';
import assert from 'node:assert/strict';
import { componentText, mediaOf, rulesOf } from './test/read.ts';

const css = componentText('disclosure');
const TRIGGER = ".ui-disclosure > [data-part='trigger']";
const OPEN = ".ui-disclosure[open] > [data-part='trigger']";
const CLOSED = ".ui-disclosure:not([open]) > [data-part='trigger']";

const declarationsOf = (text: string, selector: string): string[] =>
  rulesOf(text)
    .filter((rule) => rule.selectors.includes(selector))
    .flatMap((rule) => rule.declarations);

const all = (text: string, selector: string, declarations: string[]) => {
  const found = declarationsOf(text, selector);
  for (const declaration of declarations)
    assert.ok(found.includes(declaration), `${selector} ${declaration}`);
};

const outsideMedia = css.slice(0, css.indexOf('@media'));

test('K-1 an open trigger has the ink fill, also in print', () => {
  assert.deepEqual(declarationsOf(outsideMedia, OPEN), [
    'background: var(--ui-color-text)',
    'color: var(--ui-color-page)',
    'print-color-adjust: exact',
  ]);
  assert.doesNotMatch(css, /@media print|data-mode/);
});

test('K-1 in forced colours, an open trigger has the colours of a selected text', () => {
  all(mediaOf(css, '(forced-colors: active)'), OPEN, [
    'forced-color-adjust: none',
    'background: Highlight',
    'color: HighlightText',
  ]);
});

test('K-2 only a closed trigger changes on hover and while held', () => {
  all(css, `${CLOSED}:hover`, ['background: var(--ui-color-fill-quiet-hover)']);
  all(css, `${CLOSED}:active`, ['background: var(--ui-color-fill-quiet-pressed)']);
  for (const { selectors } of rulesOf(css))
    for (const selector of selectors.filter(
      (text) => text.includes(':hover') || text.includes(`:active`),
    ))
      assert.ok(selector.startsWith(CLOSED), selector);
});

test('DS-1 a browser draws no triangle of its own next to the chevron', () => {
  all(css, TRIGGER, ['display: flex', 'list-style: none']);
  assert.deepEqual(declarationsOf(css, `${TRIGGER}::-webkit-details-marker`), ['display: none']);
});

test('L-3 a trigger is 34 px high, and 55 px for a finger', () => {
  all(outsideMedia, TRIGGER, ['min-block-size: var(--ui-height-control)']);
  all(mediaOf(css, '(pointer: coarse)'), TRIGGER, ['min-block-size: var(--ui-height-large)']);
});

test('M-5 the fill does not fade with reduced motion, and the block opens at once', () => {
  all(mediaOf(css, '(prefers-reduced-motion: reduce)'), TRIGGER, ['transition: none']);
  assert.match(css, /transition-property: background-color, color;/);
  assert.doesNotMatch(css, /details-content|animation/);
});

test('DS-3 a Disclosure reads only the variables of the section Tokens of its spec', () => {
  const listed =
    /^--ui-(color-(fill-quiet(-hover|-pressed)?|text|page|muted|focus)|focus-(width|offset)|height-(control|large)|radius-control|border-width|space-[34]|font-sans|type-button-[a-z-]+|(duration|easing)-hover)$/;
  const read = [...css.matchAll(/var\((--ui-[\w-]+)\)/g)].map((match) => match[1] ?? '');
  assert.ok(read.length > 0);
  for (const variable of read) assert.match(variable, listed);
});
