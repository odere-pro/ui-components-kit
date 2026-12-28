import { test } from 'vitest';
import assert from 'node:assert/strict';
import { blockOf, componentText } from './test/read.ts';

const text = componentText('pager').replace(/\s+/g, ' ');
const bodyOf = (from: string, selector: string): string => {
  const body = blockOf(from, `${selector} {`);
  assert.notEqual(body, '', selector);
  return body;
};
const has = (from: string, selector: string, declarations: string[]) => {
  const body = bodyOf(from, selector);
  for (const declaration of declarations) assert.ok(body.includes(`${declaration};`), declaration);
};
const NUMBER = ".ui-pager [data-part='number']";

test('Q-1 the current number has the strong edge, and each other one has no edge and no fill', () => {
  has(text, `} ${NUMBER}`, [
    'border: var(--ui-border-width) solid transparent',
    'background: transparent',
  ]);
  has(text, `${NUMBER}[aria-current='page']`, ['border-color: var(--ui-color-strong)']);
});

test('K-4 the fill of a number shows on hover and while held, but not when it is disabled', () => {
  has(text, `${NUMBER}:hover:not([aria-disabled='true'])`, [
    'background: var(--ui-color-fill-quiet)',
  ]);
  has(text, `${NUMBER}:active:not([aria-disabled='true'])`, [
    'background: var(--ui-color-fill-quiet-pressed)',
  ]);
});

test('K-2 a disabled control fades its content, so its focus ring keeps the full colour', () => {
  has(text, ".ui-pager[aria-busy='true'] > [data-part='size'] svg", ['opacity: 0.4']);
  has(text, ".ui-pager > [data-part='size'] select[aria-disabled='true']", [
    'color: color-mix(in srgb, var(--ui-color-text) 40%, transparent)',
  ]);
  has(text, `${NUMBER}[aria-current='page'][aria-disabled='true']`, [
    'border-color: color-mix(in srgb, var(--ui-color-strong) 40%, transparent)',
  ]);
  assert.match(text, /\.ui-pager \[aria-disabled='true'\] > \*,/);
  assert.equal(text.match(/opacity:/g)?.length, 1);
});

test('S-5 a number is 34 px or more, and each control is 55 px high for a finger', () => {
  has(text, ".ui-pager [data-part='gap']", [
    'min-inline-size: var(--ui-height-control)',
    'min-block-size: var(--ui-height-control)',
  ]);
  const coarse = blockOf(text, '@media (pointer: coarse)');
  assert.equal(coarse.match(/min-block-size: var\(--ui-height-large\)/g)?.length, 2);
  assert.match(coarse, /\.ui-button, \.ui-pager > \[data-part='size'\] select/);
});

test('under 440 px "Previous", the range and "Next" are in 1 row, and the size is below', () => {
  const narrow = blockOf(text, '@container ui-pager (width < 440px)');
  has(narrow, "> [data-part='pages']", ['display: contents']);
  has(narrow, 'li:first-child', ['order: 1']);
  has(narrow, 'li:not(:first-child, :last-child)', ['display: none']);
  has(narrow, "> [data-part='range']", ['order: 2', 'min-inline-size: 0']);
  has(narrow, 'li:last-child', ['order: 3']);
  has(narrow, "> [data-part='size']", ['order: 4', 'flex-basis: 100%']);
  has(narrow, "li:has(> [aria-current='page'])", ['display: flex', 'order: 2']);
});

test('C-8 print shows only the range', () => {
  const parts = ".ui-pager > :is([data-part='pages'], [data-part='size'])";
  has(blockOf(text, '@media print'), parts, ['display: none']);
  has(text, `[data-mode='print'] ${parts}`, ['display: none']);
});

test('M-5 with reduced motion no fill fades, and forced colours mark the current number', () => {
  has(blockOf(text, '@media (prefers-reduced-motion: reduce)'), NUMBER, ['transition: none']);
  has(blockOf(text, '@media (forced-colors: active)'), `${NUMBER}[aria-current='page']`, [
    'border-color: Highlight',
  ]);
});

test('DS-3 the Pager reads only the variables of its spec and of the Select', () => {
  const listed =
    /^--ui-(color-(text|muted|strong|subtle|fill-quiet(-pressed)?|focus)|focus-(width|offset)|height-(control|large)|radius-control|border-width|space-[1345]|font-sans|type-(button|small|body)-[a-z-]+|(duration|easing)-hover)$/;
  const read = [...text.matchAll(/var\((--ui-[\w-]+)\)/g)].map((match) => match[1] ?? '');
  assert.ok(read.length > 0);
  for (const variable of read) assert.match(variable, listed);
});
