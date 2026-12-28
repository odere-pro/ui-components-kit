import { test } from 'vitest';
import assert from 'node:assert/strict';
import { componentText, mediaOf, rulesOf } from './test/read.ts';

const css = componentText('page-foot');
const ROOT = '.ui-page-foot';
const LINK = `${ROOT} .ui-link`;
const TOP = `${ROOT} > [data-part='top']`;

const linesOf = (text: string, selector: string): string[] =>
  rulesOf(text)
    .filter((rule) => rule.selectors.includes(selector))
    .flatMap((rule) => rule.declarations);

test('T-2, L-4, C-1 the PageFoot is a muted row in the Small role with a line above it', () => {
  const root = linesOf(css, ROOT);
  for (const line of [
    'border-block-start: var(--ui-border-width) solid var(--ui-color-line)',
    'padding-block-start: var(--ui-space-5)',
    'color: var(--ui-color-muted)',
    'font-size: var(--ui-type-small-size)',
    'line-height: var(--ui-type-small-line-height)',
  ])
    assert.ok(root.includes(line), line);
});

test('L-1 the parts wrap in their order, with 21 px between 2 parts and 8 px between 2 rows', () => {
  const root = linesOf(css, ROOT);
  assert.ok(root.includes('flex-wrap: wrap'));
  assert.ok(root.includes('gap: var(--ui-space-3) var(--ui-space-5)'));
  assert.doesNotMatch(css, /[^-]order:/);
});

test('L-3 the PageFoot has no outer margin', () => {
  assert.ok(!linesOf(css, ROOT).some((line) => line.startsWith('margin')));
});

test('L-3, S-5 each Link is 55 px high on a touch screen', () => {
  const touch = linesOf(mediaOf(css, '(pointer: coarse)'), LINK);
  assert.ok(touch.includes('min-block-size: var(--ui-height-large)'));
  assert.ok(touch.includes('display: inline-block'));
});

test('C-8, Q-2 only the Link to the top does not print', () => {
  const hidden = { selectors: [TOP], declarations: ['display: none'] };
  assert.deepEqual(rulesOf(mediaOf(css, 'print')), [hidden]);
  assert.deepEqual(linesOf(css, `[data-mode='print'] ${TOP}`), ['display: none']);
});

test('DS-3 the PageFoot reads only the variables of the section Tokens of its spec', () => {
  const listed =
    /^--ui-(color-muted|color-line|border-width|space-[35]|height-large|font-sans|type-small-[a-z-]+)$/;
  const read = [...css.matchAll(/var\((--ui-[\w-]+)\)/g)].map((match) => match[1]);
  assert.ok(read.length > 0);
  for (const variable of read) assert.match(variable ?? '', listed);
});
