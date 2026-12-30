import { test } from 'vitest';
import assert from 'node:assert/strict';
import { blockOf, componentText, mediaOf, rulesOf, type Rule } from './test/read.ts';

const css = componentText('breadcrumbs');
const LINK = '.ui-breadcrumbs .ui-link';
const LEVEL = ".ui-breadcrumbs > [data-part='list'] > [data-part='level']";

const has = (rules: Rule[], selector: string, declaration: string) =>
  rules.some(
    (rule) => rule.selectors.includes(selector) && rule.declarations.includes(declaration),
  );

test('L-1 the content after the Breadcrumbs starts 21 px under them', () => {
  assert.ok(has(rulesOf(css), '.ui-breadcrumbs', 'margin-block-end: var(--ui-space-5)'));
});

test('L-1 a bar holds the Breadcrumbs with no space under them', () => {
  assert.ok(has(rulesOf(css), '.ui-breadcrumbs[data-in-bar]', 'margin-block-end: 0'));
});

test('K-11 a link of the Breadcrumbs is muted with no underline, and forced colours add it', () => {
  assert.ok(has(rulesOf(css), LINK, 'color: var(--ui-color-muted)'));
  assert.ok(has(rulesOf(css), LINK, 'text-decoration-line: none'));
  assert.ok(has(rulesOf(css), `${LINK}:hover`, 'color: var(--ui-color-text)'));
  assert.deepEqual(rulesOf(mediaOf(css, '(forced-colors: active)')), [
    {
      selectors: [LINK],
      declarations: ['text-decoration-line: underline', 'text-decoration-color: LinkText'],
    },
  ]);
});

test('L-3 a link has a target of 34 px on a touch screen', () => {
  const touch = rulesOf(mediaOf(css, '(pointer: coarse)'));
  assert.ok(has(touch, LINK, 'min-block-size: var(--ui-height-control)'));
});

test('M-5 the fade of a link stops with reduced motion', () => {
  const reduced = rulesOf(mediaOf(css, '(prefers-reduced-motion: reduce)'));
  assert.ok(has(reduced, LINK, 'transition: none'));
});

test('C-8 the narrow look is not in print, and the path is in ink with no address', () => {
  const narrow = blockOf(css, '@container ui-breadcrumbs (width < 440px)');
  assert.ok(mediaOf(css, 'not print').includes(narrow));
  const screen = ":where(:not([data-mode='print'] *))";
  const rules = rulesOf(narrow);
  assert.equal(rules.length, 3);
  for (const { selectors } of rules)
    assert.ok(selectors.join(', ').startsWith(`.ui-breadcrumbs${screen}`));
  const ink = ['color: var(--ui-color-text)'];
  assert.deepEqual(rulesOf(mediaOf(css, 'print')), [{ selectors: [LINK], declarations: ink }]);
  assert.ok(has(rulesOf(css), `[data-mode='print'] ${LINK}`, 'color: var(--ui-color-text)'));
  assert.doesNotMatch(css, /attr\(href\)/);
});

test('L-1 a path wraps between 2 levels', () => {
  assert.ok(has(rulesOf(css), ".ui-breadcrumbs > [data-part='list']", 'flex-wrap: wrap'));
  assert.ok(has(rulesOf(css), LEVEL, 'overflow-wrap: anywhere'));
});

test('DS-3 the Breadcrumbs read only the variables of the section Tokens of their spec', () => {
  const listed =
    /^--ui-(color-text|color-muted|height-control|space-[135]|font-sans|type-label-[a-z-]+)$/;
  const read = [...css.matchAll(/var\((--ui-[\w-]+)\)/g)].map((match) => match[1]);
  assert.ok(read.length > 0);
  for (const variable of read) assert.match(variable ?? '', listed);
});
