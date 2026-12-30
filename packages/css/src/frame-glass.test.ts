import { test } from 'vitest';
import assert from 'node:assert/strict';
import { blockOf, componentText, mediaOf, rulesOf } from './test/read.ts';

const css = componentText('frame');
const narrow = blockOf(css, '@container ui-frame (width < 880px)');
const BARS = ".ui-frame > :is([data-slot='top'], [data-slot='left'])";
const AT_REST = `${BARS}:not(:focus-visible, :has(:focus-visible, [aria-expanded='true']))`;
const SIDE = 'background: var(--ui-color-side)';

const joined = (text: string): string =>
  text.replace(/\s+/g, ' ').replace(/\( /g, '(').replace(/ \)/g, ')').trim();
const declarationsOf = (text: string, selector: string): string[] =>
  [...text.matchAll(/([^{};]+)\{([^{}]*)\}/g)]
    .filter((match) => joined(match[1] ?? '') === selector)
    .flatMap((match) => (match[2] ?? '').split(';').map(joined))
    .filter((line) => line !== '');

test('S-3 the 2 bars of a phone are glass, and only where the browser can blur', () => {
  const glass = blockOf(narrow, '@supports (backdrop-filter: blur(1px))');
  assert.deepEqual(declarationsOf(glass.split('@media')[0] ?? '', AT_REST), [
    'background: color-mix(in srgb, var(--ui-color-side) 60%, transparent)',
    'backdrop-filter: blur(var(--ui-space-3)) saturate(160%)',
  ]);
  assert.doesNotMatch(css.replace(glass, ''), /color-side\) 60%|backdrop-filter: blur\(var/);
});

test('S-3 the bar is solid with less transparency and in forced colours', () => {
  for (const query of ['(prefers-reduced-transparency: reduce)', '(forced-colors: active)'])
    assert.deepEqual(
      declarationsOf(mediaOf(blockOf(narrow, '@supports'), query), AT_REST),
      [SIDE, 'backdrop-filter: none'],
      query,
    );
});

test('S-3 a line in the line colour is under each bar of a phone, also under a solid one', () => {
  assert.deepEqual(declarationsOf(narrow, BARS), [
    'border-block-end: var(--ui-border-width) solid var(--ui-color-line)',
  ]);
});

test('S-3, C-5 each link, muted text, icon and current link of the bar has the text colour', () => {
  const texts = `${BARS} :is(.ui-link, .ui-progress-bar > :is(label, p))`;
  assert.deepEqual(declarationsOf(narrow, texts), ['color: var(--ui-color-text)']);
  assert.deepEqual(declarationsOf(narrow, `${BARS} .ui-link[aria-current]`), [
    'font-weight: var(--ui-type-h4-weight)',
  ]);
  const quiet = `${BARS} .ui-button:not([data-seal], [aria-expanded='true'], [aria-pressed='true']:not(.ui-mode-switch > *))`;
  assert.deepEqual(declarationsOf(narrow, `${quiet} > svg`), ['color: var(--ui-color-text)']);
});

test('C-5 a quiet Button and a ModeSwitch in the bar have the side ground under its fill in each state', () => {
  const quiet = `${BARS} .ui-button:not([data-seal], [aria-expanded='true'], [aria-pressed='true']:not(.ui-mode-switch > *))`;
  for (const [state, fill] of [
    ['', 'quiet'],
    [':hover:not(:disabled)', 'quiet-hover'],
    [':active:not(:disabled)', 'quiet-pressed'],
  ])
    assert.deepEqual(declarationsOf(narrow, `${quiet}${state}`), [
      `background: linear-gradient(var(--ui-color-fill-${fill}) 0 0) var(--ui-color-side)`,
    ]);
});

test('Q-8 each row of a PartNav in the bar has the text colour, and the current one weight 500', () => {
  const bar = blockOf(componentText('part-nav'), '@container ui-frame (width < 880px)');
  const row = `${BARS} .ui-part-nav > ol > li`;
  assert.deepEqual(declarationsOf(bar, row), [
    'color: var(--ui-color-text)',
    'font-weight: var(--ui-type-body-weight)',
  ]);
  assert.deepEqual(declarationsOf(bar, `${row}:has([aria-current])`), [
    'font-weight: var(--ui-type-label-weight)',
  ]);
});

test('Q-28 with rightWideOnly the right slot does not show under 1266 px', () => {
  const right = ".ui-frame[data-ui-right-wide-only] > [data-slot='right']";
  const small = blockOf(css, '@container ui-frame (width < 1266px)');
  assert.deepEqual(declarationsOf(small, right), ['display: none']);
  assert.equal(rulesOf(css).filter(({ selectors }) => selectors.includes(right)).length, 1);
});
