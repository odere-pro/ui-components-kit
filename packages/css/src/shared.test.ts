import { test } from 'vitest';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import {
  blockOf,
  components,
  componentText,
  importsOf,
  rulesOf,
  withImports,
} from './test/read.ts';

const names = readdirSync(components).map((file) => basename(file, '.css'));
const alone = (name: string) => rulesOf(withImports(join(components, `${name}.css`)));

const users = {
  'background: var(--ui-color-surface)': {
    card: '.ui-card',
    'change-preview': '.ui-change-preview',
    'review-panel': '.ui-review-panel',
    'task-card': '.ui-task-card',
    menu: ".ui-menu > [role='menu']",
    popover: ".ui-popover > [data-part='panel']",
    'multi-select': ".ui-multi-select > [data-part='box'] > [data-part='panel']",
    autocomplete: ".ui-autocomplete > [data-part='box'] > [data-part='panel']",
  },
  'text-decoration-line: line-through': {
    'change-preview': ".ui-change-preview > ol > li[data-change='removed'] > code",
    'inline-diff': ".ui-inline-diff > [data-ui-hunk] > ol > li[data-change='removed'] > code",
  },
  'clip-path: inset(50%)': {
    'visually-hidden': '.ui-visually-hidden',
    kbd: '.ui-visually-hidden',
    'inline-command': '.ui-visually-hidden',
    'copy-button':
      ".ui-copy-button[data-label-hidden] > button:not([data-state='error']) > [data-ui-copy-label]",
    'bar-list': '.ui-visually-hidden',
    'bar-chart': ".ui-bar-chart > [data-part='data']",
    'bullet-chart': ".ui-bullet-chart > [data-part='data']",
    'line-chart': ".ui-line-chart > [data-part='data']",
  },
};

const copies: Record<string, string[]> = {
  'background: var(--ui-color-surface)': [
    'app-nav',
    'chat-bubble',
    'copy-button',
    'dialog',
    'table',
    'toast',
    'tooltip',
  ],
  'clip-path: inset(50%)': ['app-nav', 'visually-hidden'],
};

test('L-2 each import of a component file is a file of the package', () => {
  for (const name of names)
    for (const path of importsOf(componentText(name)))
      assert.ok(existsSync(join(dirname(join(components, name)), path)), `${name}: ${path}`);
});

test('L-2 a component file alone gives the card, the diff lines and the hidden text', () => {
  for (const [declaration, parts] of Object.entries(users))
    for (const [name, selector] of Object.entries(parts))
      assert.ok(
        alone(name).some(
          (rule) => rule.selectors.includes(selector) && rule.declarations.includes(declaration),
        ),
        `${name}: ${selector}`,
      );
});

test('L-2 only the message of the user, a row of a Table, the language of a code block and a part on top of the page have their own ground next to the card', () => {
  for (const declaration of Object.keys(users)) {
    const own = names.filter((name) => componentText(name).includes(declaration));
    assert.deepEqual(own, copies[declaration] ?? []);
  }
});

const band = (name: string, selector: string) => {
  const reduced = (css: string) =>
    rulesOf(blockOf(css, '@media (prefers-reduced-motion: reduce)')).find((rule) =>
      rule.selectors.includes(selector),
    );
  const css = componentText(name).replaceAll(`ui-${name}-band`, 'band');
  const rest = rulesOf(css).find(
    (rule) => rule.selectors.includes(selector) && rule.declarations.length > 3,
  );
  return {
    colours: rest?.declarations.find((line) => line.startsWith('background-image: ')),
    rest: rest?.declarations.filter((line) => !line.startsWith('background-image: ')),
    frames: blockOf(css, '@keyframes band'),
    reduced: reduced(css)?.declarations,
  };
};

const bandOf = (from: string, to: string, edges: string) => {
  const [start, end] = edges.split(' ');
  return `background-image: linear-gradient( 90deg, var(--ui-color-${from}) ${start}, var(--ui-color-${to}) 50%, var(--ui-color-${from}) ${end} )`;
};

const STATE_BAND =
  ".ui-agent-state[data-state='working'] > span:nth-last-child(1 of :where(:not(:empty)))";

test('L-2 the 2 copies of the working band move in the same way', () => {
  const state = band('agent-state', STATE_BAND);
  const log = band(
    'progress-log',
    ".ui-progress-log summary[data-state='working'] > [data-part='title']",
  );
  assert.ok(state.rest?.includes('background-clip: text'));
  assert.ok(state.frames.includes('background-position'));
  assert.deepEqual(log.rest, state.rest);
  assert.equal(log.frames, state.frames);
});

test('M-5 the working title is muted with an ink band, and still in ink with reduced motion', () => {
  const state = band('agent-state', STATE_BAND);
  const log = band(
    'progress-log',
    ".ui-progress-log summary[data-state='working'] > [data-part='title']",
  );
  assert.equal(state.colours, bandOf('text', 'muted', '40% 60%'));
  assert.deepEqual(state.reduced, ['animation: none']);
  assert.equal(log.colours, bandOf('muted', 'text', '35% 65%'));
  assert.deepEqual(log.reduced, [
    'background-image: none',
    'color: var(--ui-color-text)',
    'animation: none',
  ]);
});

test('K-4 the Checkbox and the Option share their row, their edge, their ring and their disabled look', () => {
  for (const name of ['checkbox', 'option']) {
    const rules = alone(name);
    for (const [selector, declaration] of [
      ['', 'min-block-size: var(--ui-height-control)'],
      [' > input', 'border: var(--ui-border-width) solid var(--ui-color-subtle)'],
      [' > input:checked', 'border-color: var(--ui-color-text)'],
      [' > input:focus-visible', 'outline: var(--ui-focus-width) solid var(--ui-color-focus)'],
      [':has(:disabled)', 'opacity: 0.4'],
      [' > input', 'appearance: auto'],
    ] as const)
      assert.ok(
        rules.some(
          (rule) =>
            rule.selectors.includes(`.ui-${name}${selector}`) &&
            rule.declarations.includes(declaration),
        ),
        `${name}${selector}: ${declaration}`,
      );
  }
});

test('K-4 1 file holds the label, the help text and the message of each control of a form', () => {
  const shared = join(components, '../shared');
  const formText = readFileSync(join(shared, 'form-text.css'), 'utf8');
  for (const name of [
    'field',
    'text-area',
    'file-field',
    'slider',
    'select',
    'multi-select',
    'autocomplete',
    'option-group',
    'checkbox-group',
  ]) {
    assert.match(formText, new RegExp(`\\.ui-${name}\\b`));
    assert.ok(withImports(join(components, `${name}.css`)).includes(formText), name);
  }
  const holders = readdirSync(shared).filter((file) =>
    readFileSync(join(shared, file), 'utf8').includes("[data-part='message']"),
  );
  assert.deepEqual(holders, ['form-text.css']);
});

const has = (rules: ReturnType<typeof alone>, selector: string, declaration: string) =>
  rules.some(
    (rule) => rule.selectors.includes(selector) && rule.declarations.includes(declaration),
  );

test('K-4 a Checkbox shows 1 mark on the ink: the check, or the dash when some are chosen', () => {
  const css = componentText('checkbox');
  const own = rulesOf(css);
  const marks = [
    '.ui-checkbox > input:indeterminate + svg + svg',
    '.ui-checkbox > input:checked:not(:indeterminate) + svg',
  ];
  const box = '.ui-checkbox > input:indeterminate';
  for (const declaration of [
    'background: var(--ui-color-text)',
    'border-color: var(--ui-color-text)',
    'print-color-adjust: exact',
  ])
    assert.ok(has(own, box, declaration), declaration);
  assert.ok(has(own, '.ui-checkbox > svg', 'visibility: hidden'));
  const shown = own.filter((rule) => rule.declarations.includes('visibility: visible'));
  assert.deepEqual(
    shown.map((rule) => rule.selectors),
    [marks],
  );
  const forced = rulesOf(blockOf(css, '@media (forced-colors: active)'));
  for (const mark of marks) assert.ok(has(forced, mark, 'visibility: hidden'), mark);
});

test('K-4 the dash belongs to the Checkbox only, because an Option with no choice is indeterminate too', () => {
  assert.ok(alone('option').every((rule) => !rule.selectors.join().includes('indeterminate')));
});

test('K-4 a Checkbox with a hidden label hides its text alone and keeps the place of the text', () => {
  const rules = alone('checkbox');
  assert.ok(has(rules, '.ui-visually-hidden', 'clip-path: inset(50%)'));
  assert.ok(has(rules, '.ui-checkbox[data-label-hidden]', 'position: relative'));
  assert.ok(has(rules, '.ui-checkbox[data-label-hidden]', 'padding-inline: var(--ui-space-2)'));
});

test('K-4 the line of an agent is quiet, and the error colour stays with the message', () => {
  const formText = readFileSync(join(components, '../shared/form-text.css'), 'utf8');
  const blocks = formText.split(/(?<=\})/).map((block) => block.replace(/\s+/g, ' '));
  const muted = blocks.filter((block) => block.includes('color: var(--ui-color-muted)'));
  const error = blocks.filter((block) => block.includes('color: var(--ui-color-agent-error)'));
  assert.equal(muted.length, 1);
  assert.match(muted[0] ?? '', /\[data-part='filled'\]/);
  assert.equal(error.length, 1);
  assert.doesNotMatch(error[0] ?? '', /filled/);
});

test('K-4 the first text that shows under a group has no space, also after 2 hidden texts', () => {
  const css = readFileSync(join(components, '../shared/choice-group.css'), 'utf8');
  assert.match(css, /> :not\(p\) \+ p\[hidden\] \+ p\[hidden\] \+ p \{\s*margin-block-start: 0;/);
});

test('K-5 an ErrorSummary is a Callout with links, and shows a ring when it takes the focus', () => {
  const rules = alone('error-summary');
  const line = 'border-inline-start: var(--ui-border-width) solid var(--ui-color-subtle)';
  assert.ok(has(rules, '.ui-error-summary)', line));
  assert.ok(rules.some((rule) => rule.selectors.includes('.ui-link')));
  assert.ok(
    has(
      rules,
      '.ui-error-summary:focus-visible',
      'outline: var(--ui-focus-width) solid var(--ui-color-focus)',
    ),
  );
});

test('L-2 a link of an ErrorSummary has a line of 672 px or less', () => {
  const list = '.ui-error-summary > ul';
  assert.ok(
    has(rulesOf(componentText('error-summary')), list, 'max-inline-size: var(--ui-width-measure)'),
  );
});

test('K-4 in an aura, the line of the agent is 5 px from the texts above and below it', () => {
  const rules = rulesOf(componentText('agent-aura'));
  const box = ".ui-agent-aura > * > [data-part='box']";
  assert.ok(has(rules, `${box} ~ p`, 'margin-block-start: var(--ui-space-3)'));
  for (const next of [
    `${box} ~ p:not([hidden]) ~ [data-part='filled']`,
    `${box} ~ [data-part='filled']:not([hidden]) ~ p`,
  ])
    assert.ok(has(rules, next, 'margin-block-start: var(--ui-space-2)'), next);
});

test('K-7 a check box alone adds no height to the row of a Table', () => {
  const rules = rulesOf(componentText('table'));
  const box = '.ui-checkbox[data-label-hidden]';
  assert.ok(has(rules, `.ui-table tbody > tr > :has(> ${box})`, 'padding-block: 0'));
  assert.ok(
    has(
      rules,
      `.ui-table[data-compact] tbody > tr > * > ${box}`,
      'min-block-size: calc(var(--ui-size-row-compact) - var(--ui-border-width))',
    ),
  );
});
