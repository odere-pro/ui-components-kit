import { test } from 'vitest';
import assert from 'node:assert/strict';
import { componentText, mediaOf, rulesOf } from './test/read.ts';

const css = componentText('status-bar');
const BAR = '.ui-status-bar';
const CONTROL = `${BAR} [data-part='item'] >`;
const OPEN = `${CONTROL} button[aria-expanded='true']`;

const declarationsOf = (text: string, selector: string): string[] =>
  rulesOf(text)
    .filter((rule) => rule.selectors.includes(selector))
    .flatMap((rule) => rule.declarations);

const all = (text: string, selector: string, declarations: string[]) => {
  const found = declarationsOf(text, selector);
  for (const declaration of declarations)
    assert.ok(found.includes(declaration), `${selector} ${declaration}`);
};

test('T-2, L-4 the bar has the Small role in the muted colour with a line above it', () => {
  all(css, BAR, [
    'border-block-start: var(--ui-border-width) solid var(--ui-color-line)',
    'background: var(--ui-color-page)',
    'color: var(--ui-color-muted)',
    'font-size: var(--ui-type-small-size)',
    'font-variant-numeric: tabular-nums',
  ]);
});

test('S-3 no item goes away in a narrow container, and the bar keeps no place of its own', () => {
  all(css, `${BAR} > [data-part='list']`, ['flex-wrap: wrap']);
  for (const { selectors, declarations } of rulesOf(css))
    if (declarations.includes('display: none'))
      for (const selector of selectors) assert.match(selector, /\.ui-status-bar( \.ui-kbd)?$/);
  assert.doesNotMatch(css, /position: (fixed|sticky)|animation/);
});

test('K-4 a link and a Button have the quiet fill on hover and 15% while held', () => {
  for (const control of ['a', 'button']) {
    all(css, `${CONTROL} ${control}:hover`, [
      'background: var(--ui-color-fill-quiet)',
      'color: var(--ui-color-text)',
    ]);
    all(css, `${CONTROL} ${control}:active`, ['background: var(--ui-color-fill-quiet-pressed)']);
  }
});

test('K-1 an open Button has the ink fill, and it comes after hover and held', () => {
  all(css, OPEN, [
    'outline-color: var(--ui-color-page)',
    'background: var(--ui-color-text)',
    'color: var(--ui-color-page)',
  ]);
  assert.ok(css.indexOf(`${OPEN} {`) > css.indexOf(`${CONTROL} button:active`));
  all(mediaOf(css, '(forced-colors: active)'), OPEN, [
    'forced-color-adjust: none',
    'background: Highlight',
    'color: HighlightText',
  ]);
});

test('K-3 each tone has the mark of its state, 5 px square', () => {
  const mark = "[data-part='mark']";
  all(css, `${BAR} ${mark}`, ['inline-size: var(--ui-space-2)', 'block-size: var(--ui-space-2)']);
  for (const [tone, state] of [
    ['pass', 'done'],
    ['fail', 'error'],
    ['warn', 'waiting-for-input'],
    ['working', 'working'],
  ] as const)
    all(css, `${BAR} [data-tone='${tone}'] ${mark}`, [
      `background: var(--ui-color-agent-${state})`,
    ]);
});

test('L-3 a link and a Button are 34 px high, and 55 px for a finger', () => {
  all(css, `${CONTROL} *`, ['min-block-size: var(--ui-height-control)']);
  for (const control of ['a', 'button'])
    all(mediaOf(css, '(pointer: coarse)'), `${CONTROL} ${control}`, [
      'min-block-size: var(--ui-height-large)',
    ]);
});

test('C-8 the bar does not print, and M-5 the fill does not fade with reduced motion', () => {
  all(mediaOf(css, 'print'), BAR, ['display: none']);
  all(css, `[data-mode='print'] ${BAR}`, ['display: none']);
  all(mediaOf(css, '(prefers-reduced-motion: reduce)'), `${CONTROL} *`, ['transition: none']);
});

test('DS-3 a StatusBar reads only the variables of the section Tokens of its spec', () => {
  const listed =
    /^--ui-(color-(muted|text|page|line|focus|fill-quiet(-pressed)?|agent-(done|error|waiting-for-input|working))|focus-(width|offset)|height-(control|large)|border-width|space-[234]|font-sans|type-small-[a-z-]+|(duration|easing)-hover)$/;
  const read = [...css.matchAll(/var\((--ui-[\w-]+)\)/g)].map((match) => match[1] ?? '');
  assert.ok(read.length > 0);
  for (const variable of read) assert.match(variable, listed);
});
