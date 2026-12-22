import { test } from 'vitest';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { components, componentText, rulesOf, withImports } from './test/read.ts';

const lists = {
  'change-preview': '.ui-change-preview > ol',
  'inline-diff': '.ui-inline-diff > [data-ui-hunk] > ol',
};

const has = (name: string, selector: string, declaration: string): boolean =>
  rulesOf(withImports(join(components, `${name}.css`))).some(
    (rule) => rule.selectors.includes(selector) && rule.declarations.includes(declaration),
  );

test('A-5 a removed line has the error wash, an added line the done wash, and a same line is muted', () => {
  for (const [name, list] of Object.entries(lists))
    for (const [change, declaration] of [
      ['removed', 'background: var(--ui-color-agent-error-wash)'],
      ['added', 'background: var(--ui-color-agent-done-wash)'],
      ['same', 'color: var(--ui-color-muted)'],
    ] as const)
      assert.ok(
        has(name, `${list} > li[data-change='${change}']`, declaration),
        `${name} ${change}`,
      );
});

test('A-5 the line through a removed line leaves its sign free, and the sign column grows with the text', () => {
  for (const [name, list] of Object.entries(lists)) {
    const removed = `${list} > li[data-change='removed']`;
    assert.ok(has(name, `${removed} > code`, 'text-decoration-line: line-through'), name);
    assert.ok(!has(name, removed, 'text-decoration-line: line-through'), name);
    assert.ok(has(name, `${list} > li`, 'grid-template-columns: 2ch minmax(0, 1fr)'), name);
  }
});

test('A-5 the lines sit in a box with the 1 px line edge and the corners of a code block', () => {
  for (const [name, list] of Object.entries(lists))
    for (const declaration of [
      'border: var(--ui-border-width) solid var(--ui-color-line)',
      'border-radius: var(--ui-radius-control)',
      'overflow: clip',
    ])
      assert.ok(has(name, list, declaration), `${name} ${declaration}`);
  assert.ok(has('change-preview', lists['change-preview'], 'background: var(--ui-color-page)'));
  assert.ok(has('inline-diff', lists['inline-diff'], 'background: var(--ui-color-side)'));
});

test('A-5 the file name of the InlineDiff and its count are muted, and the count is under a line', () => {
  const file = '.ui-inline-diff > [data-ui-hunk] > div > p';
  assert.ok(has('inline-diff', file, 'color: var(--ui-color-muted)'));
  assert.ok(has('inline-diff', '.ui-inline-diff [data-ui-count]', 'color: var(--ui-color-muted)'));
  assert.ok(
    has(
      'inline-diff',
      '.ui-inline-diff > [data-ui-foot]',
      'border-block-start: var(--ui-border-width) solid var(--ui-color-line)',
    ),
  );
});

test('JS-1 a line above a part takes no space when it has nothing to show, also in print', () => {
  const row = '.ui-inline-diff > [data-ui-hunk] > div';
  assert.ok(has('inline-diff', row, 'row-gap: 0'));
  assert.ok(has('inline-diff', `${row} > *`, 'margin-block: 0 var(--ui-space-3)'));
  const hunk = rulesOf(componentText('inline-diff')).find((rule) =>
    rule.selectors.includes('.ui-inline-diff > [data-ui-hunk]'),
  );
  assert.ok(hunk?.declarations.every((line) => !line.startsWith('gap')));
});

test('A-6 a swatch is a square of 13 px with an edge, 5 px from its value, in print and forced colours too', () => {
  for (const [name, list] of Object.entries(lists)) {
    for (const declaration of [
      'inline-size: var(--ui-space-4)',
      'block-size: var(--ui-space-4)',
      'margin-inline-end: var(--ui-space-2)',
      'border: var(--ui-border-width) solid var(--ui-color-muted)',
      'forced-color-adjust: none',
      'print-color-adjust: exact',
    ])
      assert.ok(has(name, `${list} [data-ui-swatch]`, declaration), `${name} ${declaration}`);
    assert.ok(has(name, `${list} [data-ui-colour]`, 'white-space: nowrap'), name);
  }
});

test('A-5 the 2 quiet buttons of a part are 5 px apart', () => {
  assert.ok(
    has('inline-diff', '.ui-inline-diff [data-ui-pending]:not([hidden])', 'gap: var(--ui-space-2)'),
  );
});
