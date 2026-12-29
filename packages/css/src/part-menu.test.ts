import { test } from 'vitest';
import assert from 'node:assert/strict';
import { blockOf, componentText, mediaOf, rulesOf } from './test/read.ts';

const css = componentText('part-menu');
const ROOT = '.ui-part-menu';
const ROW = '.ui-part-menu li > .ui-link';

const declarationsOf = (text: string, selector: string): string[] =>
  rulesOf(text)
    .filter((rule) => rule.selectors.includes(selector))
    .flatMap((rule) => rule.declarations);

test('S-6 a PartMenu does not show in a Frame with a column for the outline', () => {
  const wide = blockOf(css, '@container ui-frame (width >= 1266px)');
  assert.deepEqual(declarationsOf(wide, ROOT), ['display: none']);
});

test('S-6 the width is the one where the Frame gives the right slot its column', () => {
  const widths = (name: string) =>
    [...componentText(name).matchAll(/@container ui-frame \(width >= (\d+)px\)/g)].map(
      (match) => match[1],
    );
  assert.deepEqual(widths('part-menu'), ['1266']);
  assert.ok(widths('frame').includes('1266'));
});

test('C-8 a PartMenu does not print', () => {
  assert.deepEqual(declarationsOf(css, `[data-mode='print'] ${ROOT}`), ['display: none']);
  assert.deepEqual(declarationsOf(mediaOf(css, 'print'), ROOT), ['display: none']);
});

test('L-3 a Link fills its row: 34 px, and 55 px for a finger', () => {
  const height = (name: string) => `padding-block: calc((var(--ui-height-${name}) - 1lh) / 2)`;
  assert.ok(declarationsOf(css, ROW).includes(height('control')));
  assert.deepEqual(declarationsOf(mediaOf(css, '(pointer: coarse)'), ROW), [height('large')]);
});

test('Q-3 the trigger is the one of the Disclosure, so this style has no rule for it', () => {
  assert.doesNotMatch(css, /summary|trigger|chevron|ui-disclosure/);
});

test('DS-3 a PartMenu reads only the variables of the section Tokens of its spec', () => {
  const read = [...css.matchAll(/var\((--ui-[\w-]+)\)/g)].map((match) => match[1] ?? '');
  assert.deepEqual([...new Set(read)].sort(), [
    '--ui-height-control',
    '--ui-height-large',
    '--ui-space-4',
  ]);
});

test('L-1 the first Section is 34 px under a PartMenu, as it is under the head of the Part', () => {
  const part = componentText('part');
  assert.deepEqual(declarationsOf(part, '.ui-part > .ui-part-menu + .ui-section'), [
    'margin-block-start: var(--ui-space-6)',
  ]);
  assert.ok(
    declarationsOf(part, '.ui-part > header').includes('margin-block-end: var(--ui-space-6)'),
  );
});
