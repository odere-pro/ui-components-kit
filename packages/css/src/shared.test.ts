import { test } from 'vitest';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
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
    'change-preview': '.ui-change-preview',
    'review-panel': '.ui-review-panel',
    'task-card': '.ui-task-card',
  },
  'text-decoration-line: line-through': {
    'change-preview': ".ui-change-preview > ol > li[data-change='removed'] > code",
    'inline-diff': ".ui-inline-diff > [data-ui-hunk] > ol > li[data-change='removed'] > code",
  },
  'clip-path: inset(50%)': {
    'visually-hidden': '.ui-visually-hidden',
    'bar-chart': ".ui-bar-chart > [data-part='data']",
    'bullet-chart': ".ui-bullet-chart > [data-part='data']",
  },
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

test('L-2 the card, the diff lines and the hidden text have 1 copy at most', () => {
  for (const declaration of Object.keys(users)) {
    const own = names.filter((name) => componentText(name).includes(declaration));
    assert.deepEqual(own, declaration.startsWith('clip-path') ? ['visually-hidden'] : []);
  }
});

const band = (name: string, selector: string) => {
  const css = componentText(name).replaceAll(`ui-${name}-band`, 'band');
  const rest = rulesOf(css).find(
    (rule) => rule.selectors.includes(selector) && rule.declarations.length > 3,
  );
  return {
    rest: rest?.declarations,
    frames: blockOf(css, '@keyframes band'),
    reduced: rulesOf(blockOf(css, '@media (prefers-reduced-motion: reduce)'))[0]?.declarations,
  };
};

test('L-2 the 2 copies of the working band are the same', () => {
  const state = band('agent-state', ".ui-agent-state[data-state='working'] > span:last-child");
  const log = band(
    'progress-log',
    ".ui-progress-log summary[data-state='working'] > span:first-of-type",
  );
  assert.ok(state.rest?.includes('background-clip: text'));
  assert.ok(state.frames.includes('background-position'));
  assert.deepEqual(state.reduced, ['animation: none']);
  assert.deepEqual(log, state);
});
