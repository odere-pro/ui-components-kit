import { test } from 'vitest';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { blockOf, components, componentText, mediaOf, rulesOf, withImports } from './test/read.ts';

const fullText = (name: string): string => withImports(join(components, `${name}.css`));

const declared = (css: string, selector: string, declaration: string): boolean =>
  rulesOf(css).some(
    (rule) => rule.selectors.includes(selector) && rule.declarations.includes(declaration),
  );

const panelOf = (name: string): string => `.ui-${name} > [data-part='box'] > [data-part='panel']`;

const roots = [
  ['dialog', '.ui-dialog'],
  ['menu', '.ui-menu'],
  ['popover', '.ui-popover'],
  ['search-dialog', '.ui-search-dialog'],
  ['multi-select', `${panelOf('multi-select')}:popover-open`],
  ['autocomplete', panelOf('autocomplete')],
  ['toast', '.ui-toast[data-open]'],
  ['tooltip', ".ui-tooltip > [role='tooltip']"],
] as const;

test('C-8 no part on top of the page prints', () => {
  for (const [name, selector] of roots) {
    const css = componentText(name);
    assert.ok(declared(mediaOf(css, 'print'), selector, 'display: none'), name);
    const inPrintMode = declared(css, `[data-mode='print'] ${selector}`, 'display: none');
    assert.equal(inPrintMode, !['dialog', 'search-dialog'].includes(name), name);
  }
});

test('L-4 the Dialog has its own shadow, and each other part on top of the page shares the soft one', () => {
  assert.ok(declared(componentText('dialog'), '.ui-dialog', 'box-shadow: var(--ui-shadow-dialog)'));
  for (const [name, selector] of [
    ['menu', ".ui-menu > [role='menu']"],
    ['popover', ".ui-popover > [data-part='panel']"],
    ['multi-select', panelOf('multi-select')],
    ['autocomplete', panelOf('autocomplete')],
    ['tooltip', ".ui-tooltip > [role='tooltip']"],
    ['toast', '.ui-toast[data-open]'],
  ] as const)
    assert.ok(declared(fullText(name), selector, 'box-shadow: var(--ui-shadow-soft)'), name);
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
  const entry = ".ui-menu [role^='menuitem'][aria-disabled='true']";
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
  for (const [name, entry] of [
    ['menu', ".ui-menu [role^='menuitem']:focus-visible:active:not([aria-disabled='true'])"],
    ['autocomplete', ".ui-autocomplete [role='option'][aria-selected='true']:active"],
  ] as const)
    assert.ok(declared(fullText(name), entry, 'background: var(--ui-color-fill-quiet)'), name);
});

test('M-5 each part shows with no movement when the user asks for less motion', () => {
  for (const [name, selector] of [
    ['dialog', '.ui-dialog:modal'],
    ['menu', ".ui-menu > [role='menu']:popover-open"],
    ['popover', ".ui-popover > [data-part='panel']:popover-open"],
    ['multi-select', `${panelOf('multi-select')}:popover-open`],
    ['autocomplete', `${panelOf('autocomplete')}:popover-open`],
    ['toast', '.ui-toast[data-open]'],
  ] as const) {
    const reduced = mediaOf(fullText(name), '(prefers-reduced-motion: reduce)');
    assert.ok(declared(reduced, selector, 'animation: none'), name);
  }
});

test('M-3 each panel and each list opens with the movement of the Menu', () => {
  const movement = blockOf(fullText('menu'), '@keyframes ui-layer-open');
  assert.match(movement, /scale: var\(--ui-scale-menu\)/);
  for (const [name, selector] of [
    ['menu', ".ui-menu > [role='menu']:popover-open"],
    ['popover', ".ui-popover > [data-part='panel']:popover-open"],
    ['multi-select', `${panelOf('multi-select')}:popover-open`],
    ['autocomplete', `${panelOf('autocomplete')}:popover-open`],
  ] as const) {
    const open = 'animation: ui-layer-open var(--ui-duration-menu) var(--ui-easing-menu)';
    assert.ok(declared(fullText(name), selector, open), name);
  }
});

test('the 4 controls of a form share 1 style, and a user of 1 file gets it', () => {
  for (const name of ['field', 'select', 'multi-select', 'autocomplete']) {
    assert.match(fullText(name), /block-size: var\(--ui-height-control\);/, name);
    assert.doesNotMatch(componentText(name), /\s{2}block-size: var\(--ui-height-control\)/, name);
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

test('K-8 the window of the SearchDialog stays at the top, and the page under it does not scroll', () => {
  const css = componentText('search-dialog');
  const layer = '.ui-search-dialog > .ui-dialog:modal';
  assert.ok(declared(css, layer, 'margin-block: var(--ui-space-8) auto'));
  const narrow = mediaOf(css, '(width < 880px)');
  assert.ok(declared(narrow, layer, 'margin-block-start: var(--ui-space-5)'));
  assert.ok(!css.includes(':root'));
});

test('a SearchDialog with no button of its own takes no space on the page', () => {
  assert.match(
    componentText('search-dialog'),
    /\.ui-search-dialog:not\([^{]*> \.ui-button\)[^{]*\{\s*position: absolute;/,
  );
});

test('S-5 a finger gets taller results in the SearchDialog, and no hints', () => {
  const touch = mediaOf(componentText('search-dialog'), '(pointer: coarse)');
  assert.ok(declared(touch, ".ui-search-dialog [data-part='hints']", 'display: none'));
  const row = ".ui-search-dialog [data-part='result']";
  assert.ok(declared(touch, row, 'min-block-size: var(--ui-height-large)'));
});

test('S-5 a finger reaches the actions of each result, and sees no sign of a key', () => {
  const touch = mediaOf(componentText('search-dialog'), '(pointer: coarse)');
  const more = ".ui-search-dialog [data-part='result']:not([hidden]) + [data-part='more']";
  assert.ok(declared(touch, more, 'display: flex'));
  assert.ok(declared(touch, more, 'inline-size: var(--ui-height-large)'));
  assert.ok(declared(touch, ".ui-search-dialog [data-part='enter']", 'display: none'));
});

test('K-3 the mark of a result shows in forced colours', () => {
  const forced = mediaOf(componentText('search-dialog'), '(forced-colors: active)');
  const mark = ".ui-search-dialog [data-part='mark'][data-tone]";
  assert.ok(declared(forced, mark, 'background: CanvasText'));
});

test('M-5 a result of the SearchDialog does not fade when the user asks for less motion', () => {
  const css = componentText('search-dialog');
  const reduced = mediaOf(css, '(prefers-reduced-motion: reduce)');
  assert.ok(declared(reduced, ".ui-search-dialog [data-part='result']", 'transition: none'));
});
