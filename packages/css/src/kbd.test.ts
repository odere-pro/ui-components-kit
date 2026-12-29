import { test } from 'vitest';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import {
  blockOf,
  components,
  componentText,
  rulesOf,
  withImports,
  type Rule,
} from './test/read.ts';

const has = (rules: Rule[], selector: string, declaration: string) =>
  rules.some(
    (rule) => rule.selectors.includes(selector) && rule.declarations.includes(declaration),
  );

const SET = ".ui-kbd > [data-part='keys']";
const SIGN = `${SET} > [data-part='sign']`;

test('L-4 a sign of a Kbd is a small box with a 1 px line and no fill', () => {
  const rules = rulesOf(componentText('kbd'));
  for (const declaration of [
    'display: inline-flex',
    'box-sizing: border-box',
    'min-inline-size: var(--ui-height-small)',
    'min-block-size: var(--ui-height-small)',
    'padding-inline: calc(var(--ui-space-3) - var(--ui-border-width))',
    'border: var(--ui-border-width) solid var(--ui-color-line)',
    'border-radius: var(--ui-radius-small)',
  ])
    assert.ok(has(rules, SIGN, declaration), declaration);
  assert.doesNotMatch(componentText('kbd'), /background|transition|animation/);
});

test('L-3 a set of a Kbd stays on 1 line', () => {
  const rules = rulesOf(componentText('kbd'));
  for (const declaration of ['display: inline-flex', 'flex-wrap: nowrap', 'white-space: nowrap'])
    assert.ok(has(rules, SET, declaration), declaration);
});

test('L-4 with forced colours the edge of a sign has the text colour of the system', () => {
  const forced = rulesOf(blockOf(componentText('kbd'), '@media (forced-colors: active)'));
  assert.ok(has(forced, SIGN, 'border-color: CanvasText'));
});

test('DS-3 a Kbd reads only the variables of the section Tokens of its spec', () => {
  const listed =
    /^--ui-(color-muted|color-line|border-width|height-small|radius-small|space-[123]|font-sans|type-small-[a-z-]+)$/;
  const read = [...componentText('kbd').matchAll(/var\((--ui-[\w-]+)\)/g)].map((match) => match[1]);
  assert.ok(read.length > 0);
  for (const variable of read) assert.match(variable ?? '', listed);
});

test('DS-1 a set of a Kbd with hidden does not show, because the reset wins over the component', () => {
  const base = readFileSync(join(components, '../theme/base.css'), 'utf8');
  const reset = rulesOf(blockOf(base, '@layer reset {'));
  assert.ok(has(reset, "[hidden]:not([hidden='until-found'])", 'display: none !important'));
  assert.doesNotMatch(withImports(join(components, 'kbd.css')), /!important/);
});

test('C-8 in print the edge of a sign is ink, because the line token is the text colour there', () => {
  const tokens = readFileSync(
    fileURLToPath(import.meta.resolve('@odere-pro/ui-components-kit-tokens/tokens.css')),
    'utf8',
  );
  const print = rulesOf(blockOf(tokens, '@media print'));
  const valueOf = (name: string) =>
    print
      .flatMap((rule) => rule.declarations)
      .find((line) => line.startsWith(`${name}: `))
      ?.slice(name.length + 2);
  assert.ok(valueOf('--ui-color-text'));
  assert.equal(valueOf('--ui-color-line'), valueOf('--ui-color-text'));
  const edges = rulesOf(componentText('kbd'))
    .flatMap((rule) => rule.declarations)
    .filter((line) => /^border(-color)?:/.test(line));
  assert.deepEqual(edges, [
    'border: var(--ui-border-width) solid var(--ui-color-line)',
    'border-color: CanvasText',
  ]);
});
