import { test } from 'vitest';
import assert from 'node:assert/strict';
import { componentText, mediaOf, rulesOf } from './test/read.ts';

const css = componentText('figure');

const declared = (text: string, selector: string, declaration: string): boolean =>
  rulesOf(text).some(
    (rule) => rule.selectors.includes(selector) && rule.declarations.includes(declaration),
  );

test('K-8 the window of a Figure is the viewport less 13 px at each side, with a padding of 13 px', () => {
  const layer = '.ui-figure > .ui-dialog:modal';
  for (const line of [
    'inline-size: calc(100% - var(--ui-space-4) * 2)',
    'block-size: calc(100% - var(--ui-space-4) * 2)',
    'padding: calc(var(--ui-space-4) - var(--ui-border-width))',
  ])
    assert.ok(declared(css, layer, line), line);
});

test('Q-10 a wide drawing is 6 times 144 px wide or more, and only on a screen', () => {
  const drawing = ".ui-figure [data-part='scroll-box'] > *";
  assert.ok(declared(css, drawing, 'min-inline-size: calc(var(--ui-space-9) * 6)'));
  assert.ok(declared(mediaOf(css, 'print'), drawing, 'min-inline-size: 0'));
  assert.ok(declared(css, `[data-mode='print'] ${drawing}`, 'min-inline-size: 0'));
});

test('C-8 the open button of a Figure does not print', () => {
  const button = ".ui-figure > [data-part='open']";
  assert.ok(declared(mediaOf(css, 'print'), button, 'display: none'));
  assert.ok(declared(css, `[data-mode='print'] ${button}`, 'display: none'));
});

test('C-8 the open window of a Figure does not print', () => {
  const shown = '.ui-figure > .ui-dialog:modal';
  assert.ok(declared(css, shown, 'display: flex'));
  assert.ok(declared(mediaOf(css, 'print'), shown, 'display: none'));
});
