import { test } from 'vitest';
import assert from 'node:assert/strict';
import { componentText, mediaOf, rulesOf } from './test/read.ts';

const css = componentText('inline-command');
const declared = (text: string, selector: string, declaration: string) =>
  rulesOf(text).some(
    (rule) => rule.selectors.includes(selector) && rule.declarations.includes(declaration),
  );
const ROOT = '.ui-inline-command';
const BUTTON = `button${ROOT}`;
const COMMAND = `${BUTTON} > [data-part='command']`;

test('T-1 the command has the text of its sentence, in italics and in the colour of an option', () => {
  for (const selector of [ROOT, `${ROOT} > [data-part='command']`])
    for (const line of [
      'font: inherit',
      'font-style: italic',
      'color: var(--ui-color-code-option)',
    ])
      assert.ok(declared(css, selector, line), `${selector} ${line}`);
});

test('K-11 only the button has the dotted line, 3 px under the text and strong on hover', () => {
  for (const line of [
    'text-decoration: underline dotted var(--ui-color-subtle) var(--ui-border-width)',
    'text-underline-offset: var(--ui-space-1)',
  ])
    assert.ok(declared(css, COMMAND, line), line);
  assert.ok(
    declared(
      css,
      `${BUTTON}:hover > [data-part='command']`,
      'text-decoration-color: var(--ui-color-strong)',
    ),
  );
  assert.ok(declared(css, BUTTON, 'cursor: copy'));
});

test('L-4 the root has the focus ring with corners of 5 px', () => {
  for (const line of [
    'outline: var(--ui-focus-width) solid var(--ui-color-focus)',
    'outline-offset: var(--ui-focus-offset)',
    'border-radius: var(--ui-radius-small)',
  ])
    assert.ok(declared(css, `${BUTTON}:focus-visible`, line), line);
});

test('M-2 the icon of a good copy takes no place, and the icon of a fault is in the line', () => {
  assert.ok(declared(css, `${ROOT} > [data-part='icon']`, 'position: absolute'));
  assert.ok(declared(css, `${ROOT}[data-state='error'] > [data-part='icon']`, 'position: static'));
});

test('C-8 print shows no dotted line', () => {
  const line = 'text-decoration-line: none';
  assert.ok(declared(mediaOf(css, 'print'), COMMAND, line));
  assert.ok(declared(css, `[data-mode='print'] ${COMMAND}`, line));
});

test('M-5 the fade of the line stops with reduced motion', () => {
  assert.ok(
    declared(mediaOf(css, '(prefers-reduced-motion: reduce)'), COMMAND, 'transition: none'),
  );
});

test('DS-3 the InlineCommand reads only the variables of its spec', () => {
  const listed =
    /^--ui-(color-(code-option|subtle|strong|text|focus)|border-width|space-[12]|radius-small|focus-(width|offset)|(duration|easing)-hover)$/;
  for (const [, variable] of css.matchAll(/var\((--ui-[\w-]+)\)/g))
    assert.match(variable ?? '', listed);
});
