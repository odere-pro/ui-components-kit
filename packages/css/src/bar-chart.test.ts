import { test } from 'vitest';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { componentText, rulesOf } from './test/read.ts';

const rules = rulesOf(componentText('bar-chart'));

const tokens = readFileSync(
  fileURLToPath(import.meta.resolve('@odere-pro/ui-components-kit-tokens/tokens.css')),
  'utf8',
);

const number = ".ui-bar-chart [data-part='number']";
const marked = `${number}:has(~ [data-marked])`;

const declarationsOf = (selector: string): string[] =>
  rules.filter((rule) => rule.selectors.includes(selector)).flatMap((rule) => rule.declarations);

test('K-9 each number is muted with the small weight and tabular figures', () => {
  for (const declaration of [
    'color: var(--ui-color-muted)',
    'font-weight: var(--ui-type-small-weight)',
    'font-variant-numeric: tabular-nums',
  ])
    assert.ok(declarationsOf(number).includes(declaration), declaration);
});

test('K-9 the number of the marked bar is in the text colour with the weight 500', () => {
  for (const declaration of [
    'color: var(--ui-color-text)',
    'font-weight: var(--ui-type-label-weight)',
  ])
    assert.ok(declarationsOf(marked).includes(declaration), declaration);
});

test('K-9 the weights of the numbers are 400 and 500', () => {
  assert.match(tokens, /--ui-type-small-weight: 400;/);
  assert.match(tokens, /--ui-type-label-weight: 500;/);
});

test('CF-2 each bar has a least height of 3 px', () => {
  const bar = declarationsOf(".ui-bar-chart [data-part='bar']");
  assert.ok(bar.includes('min-block-size: var(--ui-space-1)'));
  assert.match(tokens, /--ui-space-1: 3px;/);
});

test('K-9 a number sits 5 px above its bar, and above the target line when it is lifted', () => {
  assert.ok(declarationsOf(number).includes('margin-block-end: var(--ui-space-2)'));
  assert.match(tokens, /--ui-space-2: 5px;/);
  const spaced = rules.filter(
    (rule) =>
      rule.selectors.some((selector) => selector.endsWith('> svg')) &&
      rule.declarations.some((declaration) => declaration.startsWith('margin')),
  );
  assert.equal(spaced.length, 0);
});

test('K-9 the space under a lifted number does not add the least height of a bar of 0', () => {
  const spacer = `${number} + svg:has(+ [height='0%'])`;
  assert.ok(
    declarationsOf(spacer).includes('margin-block-end: calc(-1 * var(--ui-space-1))'),
    spacer,
  );
});

test('Q-14 a number stays in the column of its bar and wraps', () => {
  const wider = rules.filter(
    (rule) =>
      rule.selectors.some((selector) => selector.includes("[data-part='number']")) &&
      rule.declarations.some((declaration) =>
        /^(inline-size: max-content|max-inline-size: \d{3}%|white-space: nowrap|align-self: flex-(start|end))$/.test(
          declaration,
        ),
      ),
  );
  assert.equal(wider.length, 0);
});
