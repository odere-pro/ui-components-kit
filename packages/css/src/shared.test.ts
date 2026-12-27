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
    'bar-chart': ".ui-bar-chart > [data-part='data']",
    'bullet-chart': ".ui-bullet-chart > [data-part='data']",
    'line-chart': ".ui-line-chart > [data-part='data']",
  },
};

const copies: Record<string, string[]> = {
  'background: var(--ui-color-surface)': ['app-nav', 'chat-bubble', 'dialog', 'toast', 'tooltip'],
  'clip-path: inset(50%)': ['visually-hidden'],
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

test('L-2 only the message of the user and a part on top of the page have their own ground next to the card', () => {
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

test('L-2 the 2 copies of the working band move in the same way', () => {
  const state = band('agent-state', ".ui-agent-state[data-state='working'] > span:last-child");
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
  const state = band('agent-state', ".ui-agent-state[data-state='working'] > span:last-child");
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
