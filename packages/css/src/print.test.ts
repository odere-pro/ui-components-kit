import { test } from 'vitest';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { basename } from 'node:path';
import { components, componentText, mediaOf, rulesOf } from './test/read.ts';

const MARK = /^var\(--ui-color-(series-\d|agent-(?!.*wash).+|chart-context|seal|text)\)$/;
const names = () => readdirSync(components).map((file) => basename(file, '.css'));

const declared = (css: string, selector: string, declaration: string): boolean =>
  rulesOf(css).some(
    (rule) => rule.selectors.includes(selector) && rule.declarations.includes(declaration),
  );

test('C-8 each component that fills a mark prints it when the browser prints no backgrounds', () => {
  const marked = names().filter((name) =>
    rulesOf(componentText(name)).some((rule) =>
      rule.declarations.some((line) => MARK.test(line.replace(/^background: /, ''))),
    ),
  );
  for (const name of ['badge', 'legend', 'progress-bar', 'agent-state', 'button'])
    assert.ok(marked.includes(name), name);
  for (const name of marked.filter((name) => !['toast', 'status-bar'].includes(name)))
    assert.match(componentText(name), /print-color-adjust: exact;/, name);
});

test('C-8 the Legend key, the Badge mark, the ProgressBar and the box of a done task keep their colours in print', () => {
  for (const [name, selector] of [
    ['legend', '.ui-legend > li > [data-key]'],
    ['badge', ".ui-badge > span[aria-hidden='true']"],
    ['progress-bar', '.ui-progress-bar > progress'],
    ['list', ".ui-list > [data-task='done'] > span[aria-hidden]"],
  ] as const)
    assert.ok(declared(componentText(name), selector, 'print-color-adjust: exact'), name);
});

test('K-9 the track of the ProgressBar has 1 layer of grey ink', () => {
  const css = componentText('progress-bar');
  const grey = rulesOf(css).filter((rule) =>
    rule.declarations.includes('background: var(--ui-color-chart-context)'),
  );
  assert.deepEqual(
    grey.map((rule) => rule.selectors),
    [['.ui-progress-bar > progress']],
  );
  const bar = '.ui-progress-bar > progress::-webkit-progress-bar';
  assert.ok(declared(css, bar, 'background: transparent'));
});

const DOTTED = ".ui-progress-bar[data-variant='dotted'] > progress";

test('K-9 the dotted ProgressBar draws its dots only when the system does not force the colours', () => {
  const dots = rulesOf(componentText('progress-bar')).filter((rule) =>
    rule.declarations.some((line) => line.includes('repeating-linear-gradient')),
  );
  const screen = rulesOf(mediaOf(componentText('progress-bar'), '(forced-colors: none)'));
  assert.ok(dots.length > 0);
  assert.deepEqual(dots, screen);
  const drawn = dots.flatMap((rule) => rule.selectors);
  for (const part of ['', '::-webkit-progress-value', '::-moz-progress-bar'])
    assert.ok(drawn.includes(`${DOTTED}${part}`), part);
});

test('K-9 the dotted ProgressBar has whole dots only: its width is a multiple of the grid', () => {
  const css = componentText('progress-bar');
  assert.ok(declared(css, DOTTED, 'inline-size: round(down, 100%, calc(var(--ui-space-3) / 2))'));
  assert.ok(declared(css, DOTTED, 'block-size: var(--ui-space-3)'));
});

test('C-8 no part prints a button that sends an action', () => {
  for (const [name, selector] of [
    ['change-preview', '.ui-change-preview > [data-ui-actions]:not([hidden])'],
    ['inline-diff', '.ui-inline-diff [data-ui-actions]:not([hidden])'],
    ['review-panel', '.ui-review-panel > [data-ui-actions]:not([hidden])'],
    ['task-card', '.ui-task-card > .ui-button'],
    ['card', ".ui-card > [data-part='actions']"],
    ['empty-state', '.ui-empty-state > .ui-button'],
    ['progress-bar', '.ui-progress-bar > .ui-button'],
    ['error-note', ".ui-error-note > [data-part='body'] > .ui-button"],
  ] as const) {
    const css = componentText(name);
    assert.ok(declared(mediaOf(css, 'print'), selector, 'display: none'), name);
    assert.ok(declared(css, `[data-mode='print'] ${selector}`, 'display: none'), name);
  }
  for (const [name, selector] of [
    ['copy-button', '.ui-copy-button > button'],
    ['mode-switch', '.ui-mode-switch'],
  ] as const)
    assert.ok(declared(mediaOf(componentText(name), 'print'), selector, 'display: none'), name);
});

test('C-8 the WorkSummary prints its line and no chevron, because the line holds the counts', () => {
  const css = componentText('work-summary');
  const chevron = '.ui-work-summary > svg';
  assert.deepEqual(rulesOf(mediaOf(css, 'print')), [
    { selectors: [chevron], declarations: ['display: none'] },
  ]);
  assert.ok(declared(css, `[data-mode='print'] ${chevron}`, 'display: none'));
});

test('K-1 the open WorkSummary keeps its ink fill in print and has system colours in forced colours', () => {
  const css = componentText('work-summary');
  const open = ".ui-work-summary[aria-expanded='true']";
  for (const line of [
    'background: var(--ui-color-text)',
    'color: var(--ui-color-page)',
    'print-color-adjust: exact',
  ])
    assert.ok(declared(css, open, line), line);
  const forced = mediaOf(css, '(forced-colors: active)');
  for (const line of ['background: Highlight', 'color: HighlightText'])
    assert.ok(declared(forced, open, line), line);
});

test('C-8 the ReviewPanel prints its file buttons, because they hold the names and the counts', () => {
  const hidden = rulesOf(componentText('review-panel')).filter((rule) =>
    rule.declarations.includes('display: none'),
  );
  assert.ok(hidden.length > 0);
  for (const rule of hidden)
    for (const selector of rule.selectors) assert.doesNotMatch(selector, /> ul|\.ui-button/);
});

test('L-2 body text reads the text width, so a page can limit each line', () => {
  const blocks = 'p, ul, ol, blockquote';
  const texts = {
    part: `.ui-part > :is(${blocks}, dl)`,
    section: `.ui-section > :is(${blocks}, dl)`,
    'doc-layout': `.ui-doc-layout > :is(${blocks}, dl)`,
    markdown: `.ui-markdown > :is(${blocks}, [role='group'], .ui-callout), .ui-markdown > .ui-section > .ui-callout`,
  };
  for (const [name, selectors] of Object.entries(texts)) {
    const css = componentText(name).replace(/\s+/g, ' ');
    assert.ok(css.includes(`${selectors} { max-inline-size: var(--ui-width-text); }`), name);
  }
});

test('L-2 the Lead is as wide as the measure at most', () => {
  assert.ok(
    declared(componentText('lead'), '.ui-lead', 'max-inline-size: var(--ui-width-measure)'),
  );
});

test('Q-3 a drop area prints as a normal file field', () => {
  const print = mediaOf(componentText('file-field'), 'print');
  const box = ".ui-file-field > [data-part='box']";
  assert.ok(declared(print, `${box} > [data-part='drop']`, 'display: none'));
  assert.ok(declared(print, `${box}:has(> [data-part='drop']:not([hidden]))`, 'border: 0'));
  const drop = `[data-mode='print'] ${box} > [data-part='drop']`;
  assert.ok(declared(componentText('file-field'), drop, 'display: none'));
});
