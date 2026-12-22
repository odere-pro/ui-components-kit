import { test } from 'vitest';
import assert from 'node:assert/strict';
import { componentText, mediaOf, rulesOf } from './test/read.ts';

const declared = (css: string, selector: string, declaration: string): boolean =>
  rulesOf(css).some(
    (rule) => rule.selectors.includes(selector) && rule.declarations.includes(declaration),
  );

const roots = [
  ['dialog', '.ui-dialog'],
  ['menu', '.ui-menu'],
  ['toast', '.ui-toast[data-open]'],
] as const;

test('C-8 no part on top of the page prints', () => {
  for (const [name, selector] of roots) {
    const css = componentText(name);
    assert.ok(declared(mediaOf(css, 'print'), selector, 'display: none'), name);
    const inPrintMode = declared(css, `[data-mode='print'] ${selector}`, 'display: none');
    assert.equal(inPrintMode, name !== 'dialog', name);
  }
});

test('L-4 the Dialog has its own shadow, and the Menu and the Toast share the soft one', () => {
  assert.ok(declared(componentText('dialog'), '.ui-dialog', 'box-shadow: var(--ui-shadow-dialog)'));
  for (const [name, selector] of [
    ['menu', ".ui-menu > [role='menu']"],
    ['toast', '.ui-toast[data-open]'],
  ] as const)
    assert.ok(declared(componentText(name), selector, 'box-shadow: var(--ui-shadow-soft)'), name);
});

test('K-8 the Dialog is never narrower than its token from 880 px', () => {
  const width = rulesOf(componentText('dialog'))
    .filter((rule) => rule.selectors.includes('.ui-dialog:modal'))
    .flatMap((rule) => rule.declarations)
    .find((line) => line.startsWith('inline-size: '));
  assert.match(width ?? '', /^inline-size: max\( ?var\(--ui-width-dialog\),/);
});

test('S-5 the Dialog and the Toast are as wide as the page below 880 px, with 21 px at each side', () => {
  const narrow = '(width < 880px)';
  assert.ok(
    declared(
      mediaOf(componentText('dialog'), narrow),
      '.ui-dialog:modal',
      'inline-size: calc(100% - var(--ui-space-5) * 2)',
    ),
  );
  assert.ok(
    declared(
      mediaOf(componentText('toast'), narrow),
      '.ui-toast[data-open]',
      'inset-inline-end: var(--ui-space-5)',
    ),
  );
});

test('the page behind an open Dialog does not scroll, and it prints in full', () => {
  const lock = ':root:has(.ui-dialog:modal)';
  const css = componentText('dialog');
  assert.ok(declared(mediaOf(css, 'screen'), lock, 'overflow: hidden'));
  assert.equal(css.split(lock).length - 1, 1);
});

test('K-2 a disabled entry of the Menu keeps the full colour of its focus ring', () => {
  const css = componentText('menu');
  const entry = ".ui-menu [role='menuitem'][aria-disabled='true']";
  assert.ok(declared(css, `${entry} > *`, 'opacity: 0.4'));
  assert.ok(!declared(css, entry, 'opacity: 0.4'));
});

test('L-2 the text of the Dialog and of the Toast is as wide as the measure at most', () => {
  for (const [name, selector] of [
    ['dialog', ".ui-dialog > [data-part='text']"],
    ['toast', ".ui-toast[data-open] > [data-part='message']"],
  ] as const) {
    const wide = 'max-inline-size: var(--ui-width-measure)';
    assert.ok(declared(componentText(name), selector, wide), name);
  }
});

test('L-4 a pressed entry with the focus ring keeps the hover fill, so the ring has 3 to 1', () => {
  const entry = ".ui-menu [role='menuitem']:focus-visible:active:not([aria-disabled='true'])";
  assert.ok(declared(componentText('menu'), entry, 'background: var(--ui-color-fill-quiet)'));
});

test('M-5 each part shows with no movement when the user asks for less motion', () => {
  for (const [name, selector] of [
    ['dialog', '.ui-dialog:modal'],
    ['menu', ".ui-menu > [role='menu']:popover-open"],
    ['toast', '.ui-toast[data-open]'],
  ] as const) {
    const reduced = mediaOf(componentText(name), '(prefers-reduced-motion: reduce)');
    assert.ok(declared(reduced, selector, 'animation: none'), name);
  }
});

test('M-3 the Dialog, the Toast and the ChatBubble come in with the same movement', () => {
  for (const name of ['dialog', 'toast', 'chat-bubble']) {
    const enter = componentText(name).split(`@keyframes ui-${name}-enter {`)[1]?.split('}')[0];
    assert.equal(
      enter?.replace(/\s+/g, ' ').trim(),
      'from { opacity: 0; translate: 0 var(--ui-distance-enter);',
      name,
    );
  }
});
