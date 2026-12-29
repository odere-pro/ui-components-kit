import { test } from 'vitest';
import assert from 'node:assert/strict';
import { blockOf, componentText, rulesOf, type Rule } from './test/read.ts';

const inParts = ({ selectors, declarations }: Rule): Rule => ({
  selectors: selectors
    .reduce<string[]>((parts, piece) => {
      const last = parts.at(-1) ?? '';
      const isOpen = last.split('(').length > last.split(')').length;
      return isOpen ? [...parts.slice(0, -1), `${last}, ${piece}`] : [...parts, piece];
    }, [])
    .map((selector) => selector.trim()),
  declarations,
});
const readRules = (css: string): Rule[] => rulesOf(css).map(inParts);

const text = componentText('tabs');
const rules = readRules(text);
const has = (from: Rule[], selector: string, declaration: string) =>
  from.some((rule) => rule.selectors.includes(selector) && rule.declarations.includes(declaration));
const all = (from: Rule[], selector: string, declarations: string[]) => {
  for (const declaration of declarations)
    assert.ok(has(from, selector, declaration), `${selector} ${declaration}`);
};

const ROW = ".ui-tabs > [data-part='row']";
const ITEM = `${ROW} > [data-part='item']`;
const TAB = ".ui-tabs [data-part='tab']";
const LABEL = `${TAB} > span:not([data-part])`;
const CLOSE = ".ui-tabs [data-part='item'] > [data-part='close']";
const CURRENT = ":has(> :is([aria-selected='true'], [aria-current='page']))";
const LINE = `.ui-tabs [data-part='item']${CURRENT}::after`;

test('L-4 the row has 1 line, and the current tab has the strong line on it', () => {
  all(rules, '.ui-tabs', ['border-block-end: var(--ui-border-width) solid var(--ui-color-line)']);
  all(rules, ROW, ['margin-block-end: calc(-1 * var(--ui-border-width))']);
  all(rules, LINE, [
    'inset-block-end: 0',
    'border-block-end: var(--ui-border-width) solid var(--ui-color-strong)',
  ]);
});

test('L-1 the row scrolls and does not wrap, and a long label ends at 144 px', () => {
  all(rules, ROW, ['min-inline-size: 0', 'overflow: auto hidden', 'scrollbar-width: none']);
  all(rules, ITEM, ['flex: none']);
  all(rules, LABEL, ['max-inline-size: var(--ui-space-9)', 'text-overflow: ellipsis']);
});

test('L-1 an end of the row that hides a tab fades, and the focused tab stays out of the fade', () => {
  const fade = 'calc(2 * var(--ui-space-4))';
  all(rules, ROW, [`scroll-padding-inline: ${fade}`]);
  for (const ends of ['left', 'right', 'left right']) {
    const rule = rules.find(({ selectors }) =>
      selectors.includes(`${ROW}[data-ui-more='${ends}']`),
    );
    assert.match(rule?.declarations.join() ?? '', /^mask-image: linear-gradient\(/, ends);
    assert.ok(rule?.declarations.join().includes(fade), ends);
  }
});

test('S-5 a tab is 34 px high, and 55 px for a finger', () => {
  all(rules, ITEM, ['min-block-size: var(--ui-height-control)']);
  all(rules, TAB, ['min-block-size: inherit']);
  all(rules, CLOSE, ['min-block-size: inherit']);
  const coarse = readRules(blockOf(text, '@media (pointer: coarse)'));
  all(coarse, ITEM, ['min-block-size: var(--ui-height-large)']);
});

test('K-4 only a fine pointer hides the close button of a tab that is not current', () => {
  const fine = readRules(blockOf(text, '@media (hover: hover) and (pointer: fine)'));
  const hidden = `.ui-tabs [data-part='item']:not(:hover, :focus-within, :has(> [aria-selected='true'])) > [data-part='close']`;
  all(fine, hidden, ['visibility: hidden']);
});

test('C-8 print shows the full name of the current view, with no line, count, icon or action', () => {
  const print = readRules(blockOf(text, '@media print'));
  for (const [from, start] of [
    [print, ''],
    [rules, "[data-mode='print'] "],
  ] as const) {
    all(from, `${start}.ui-tabs`, ['border: 0']);
    all(from, `${start}${ROW}`, ['overflow: visible']);
    all(from, `${start}${ROW}[data-ui-more]`, ['mask-image: none']);
    all(from, `${start}${LINE}`, ['content: none']);
    all(from, `${start}${LABEL}`, ['max-inline-size: none', 'white-space: normal']);
    for (const part of [
      ".ui-tabs > [data-part='actions']",
      `.ui-tabs [data-part='item']:not(${CURRENT})`,
      `${TAB} > :is(svg, [data-part='count'])`,
      CLOSE,
    ])
      all(from, `${start}${part}`, ['display: none']);
  }
});

test('L-4 with forced colours the line of the current tab has the colour of a selection', () => {
  const forced = readRules(blockOf(text, '@media (forced-colors: active)'));
  all(forced, LINE, ['border-color: Highlight']);
});

test('M-6 with reduced motion the row does not glide and no colour fades', () => {
  const still = readRules(blockOf(text, '@media (prefers-reduced-motion: reduce)'));
  all(still, ROW, ['scroll-behavior: auto']);
  all(still, ITEM, ['transition: none']);
  all(still, TAB, ['transition: none']);
});

test('DS-3 the Tabs read only the variables of the section Tokens of its spec', () => {
  const listed =
    /^--ui-(color-(text|muted|strong|line|fill-quiet(-pressed)?|focus)|focus-(width|offset)|height-(control|large)|radius-control|border-width|space-[2349]|font-sans|type-(label|small)-[a-z-]+|type-body-size|(duration|easing)-hover)$/;
  const read = [...text.matchAll(/var\((--ui-[\w-]+)\)/g)].map((match) => match[1] ?? '');
  assert.ok(read.length > 0);
  for (const variable of read) assert.match(variable, listed);
});
