import { test } from 'vitest';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { blockOf, components, componentText, mediaOf, rulesOf, withImports } from './test/read.ts';

const own = componentText('bar-list');
const css = withImports(join(components, 'bar-list.css'));

const declared = (text: string, selector: string, declaration: string): boolean =>
  rulesOf(text).some(
    (rule) => rule.selectors.includes(selector) && rule.declarations.includes(declaration),
  );

const ROW = ".ui-bar-list [data-part='row']";
const BAR = ".ui-bar-list [data-part='bar']";

test('K-9 a bar is 8 px high, and a bar of 0 with no track is 3 px wide', () => {
  assert.ok(declared(css, BAR, 'block-size: var(--ui-space-3)'));
  assert.ok(declared(css, `${BAR} > rect:only-child[width='0%']`, 'width: var(--ui-space-1)'));
});

test('K-9 a bar is grey, a bar on a track is ink, and the marked bar has the seal', () => {
  assert.ok(declared(css, `${BAR} > rect`, 'fill: var(--ui-color-chart-context)'));
  assert.ok(declared(css, `${BAR} > rect + rect`, 'fill: var(--ui-color-text)'));
  assert.ok(declared(css, `${ROW}[data-marked] rect`, 'fill: var(--ui-color-seal)'));
});

test('K-7 a row is 34 px high, and 55 px on a touch screen', () => {
  const height = (size: string) =>
    `padding-block: calc((var(--ui-size-row-${size}) - var(--ui-type-body-line-height)) / 2)`;
  assert.ok(declared(css, ROW, height('compact')));
  const touch = mediaOf(own, '(pointer: coarse)');
  assert.ok(declared(touch, ROW, height('comfortable')));
  const last = own.slice(own.lastIndexOf('@media (pointer: coarse)'));
  assert.ok(declared(last, `${ROW}:has(> .ui-link)`, height('comfortable')));
  assert.ok(own.indexOf('@container ui-bar-list') < own.lastIndexOf('@media (pointer: coarse)'));
});

test('K-9 a container under 440 px puts the bar and the note on lines of their own', () => {
  const narrow = blockOf(css, '@container ui-bar-list (width < 440px)');
  assert.ok(declared(narrow, BAR, 'grid-area: 2 / 1 / auto / -1'));
  assert.ok(declared(narrow, '.ui-bar-list .ui-badge', 'grid-area: 3 / 1 / auto / -1'));
});

test('L-4 forced colours give the filled part the text colour and the track an edge', () => {
  const forced = mediaOf(css, '(forced-colors: active)');
  assert.ok(declared(forced, `${BAR} > rect`, 'fill: CanvasText'));
  assert.ok(declared(forced, `${BAR} > rect + rect`, 'fill: CanvasText'));
  assert.ok(declared(forced, `${BAR} > rect:not(:only-child):first-child`, 'fill: Canvas'));
  assert.ok(
    declared(forced, `${BAR}:has(rect + rect)`, 'outline: var(--ui-border-width) solid CanvasText'),
  );
});
