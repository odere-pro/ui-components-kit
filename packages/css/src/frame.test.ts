import { test } from 'vitest';
import assert from 'node:assert/strict';
import { blockOf, componentText, mediaOf, rulesOf } from './test/read.ts';

const css = componentText('frame');
const narrow = blockOf(css, '@container ui-frame (width < 880px)');

const declarationsOf = (text: string, selector: string): string[] =>
  rulesOf(text)
    .filter((rule) => rule.selectors.includes(selector))
    .flatMap((rule) => rule.declarations);

const RANGE = '(var(--ui-space-9) + var(--ui-space-7))';
const widthOf = (side: string, less = ''): string =>
  `calc(var(--ui-space-9) + var(--ui-space-6) + ${RANGE} * var(--ui-side-${side})${less})`;
const plain = (texts: string[]): string[] =>
  texts.map((text) => text.replace(/\( /g, '(').replace(/ \)/g, ')'));
const wide = blockOf(css, '@container ui-frame (width >= 880px)');
const widest = blockOf(css, '@container ui-frame (width >= 1266px)');

test('L-2, S-6 a side column has its own width, and the content takes the rest with no gutter', () => {
  assert.ok(
    plain(declarationsOf(css, '.ui-frame')).includes(
      `grid-template-columns: minmax(0, ${widthOf('left')}) minmax(0, 1fr) minmax(0, ${widthOf('right')})`,
    ),
  );
  assert.doesNotMatch(css, /column-gap|repeat\(13/);
});

test('S-6 a control shows only next to its column, and never on the top bar step or in print', () => {
  for (const side of ['left', 'right'])
    for (const part of ['toggle', 'handle'])
      assert.ok(
        declarationsOf(css, `.ui-frame > [data-part='${side}-${part}']`).includes('display: none'),
        `${side} ${part}`,
      );
  assert.ok(
    declarationsOf(wide, ".ui-frame > [data-part='left-handle']").includes('display: grid'),
  );
  assert.ok(
    declarationsOf(widest, ".ui-frame > [data-part='right-handle']").includes('display: grid'),
  );
  assert.doesNotMatch(narrow, /data-part='(left|right)-/);
});

test('S-6 a saved collapse has no effect on a Frame with no control to undo it', () => {
  for (const { selectors } of rulesOf(css))
    for (const selector of selectors.filter((text) => text.includes('-collapsed]')))
      assert.match(selector, /\.ui-frame\[data-ui-side-controls\]/);
});

const SAVED = '.ui-frame[data-ui-side-controls]';

test('S-6 an edge shows no outline after a press, also not the one of the browser', () => {
  const pressed = ".ui-frame > [data-part$='-handle'][data-pointer]";
  assert.deepEqual(declarationsOf(css, pressed), ['outline: none']);
  assert.ok(
    css.indexOf(pressed) > css.indexOf(".ui-frame > [data-part='right-handle']:focus-visible {"),
  );
});

test('S-6, K-1 the toggle of a saved collapsed column has the quiet fill before its script runs', () => {
  for (const side of ['left', 'right']) {
    const over = side === 'right' ? ':not([data-ui-right-open])' : '';
    const toggle = `:root[data-${side}-collapsed] ${SAVED}${over} > [data-part='${side}-toggle'] > .ui-button[aria-expanded='true']`;
    assert.deepEqual(declarationsOf(css, toggle), [
      'background: var(--ui-color-fill-quiet)',
      'color: var(--ui-color-text)',
      'forced-color-adjust: auto',
    ]);
    assert.deepEqual(declarationsOf(css, `${toggle} > svg`), ['color: var(--ui-color-muted)']);
  }
});

test('S-6 no layer of the main slot is above the toggle of a collapsed column', () => {
  for (const [block, side] of [
    [wide, 'left'],
    [widest, 'right'],
  ] as const) {
    const main = `:root[data-${side}-collapsed] ${SAVED} > main`;
    assert.ok(declarationsOf(block, main).includes('isolation: isolate'), side);
    assert.ok(
      declarationsOf(css, `.ui-frame > [data-part='${side}-toggle']`).includes('z-index: 1'),
      side,
    );
  }
});

test('C-8 no edge and no toggle prints', () => {
  assert.match(
    mediaOf(css, 'print'),
    /\.ui-frame > :is\(\[data-part\$='-toggle'\], \[data-part\$='-handle'\]\) \{\s*display: none;/,
  );
});

test('S-1 the side ground is behind each side column, over each row of the Frame', () => {
  for (const [side, columns] of [
    ['.ui-frame::before', '1 / -1 / 2'],
    [".ui-frame:has(> [data-slot='right'])::after", '3 / -1 / -1'],
  ] as const) {
    const [ground = ''] = css.split(`${side} {`).slice(1);
    const rule = ground.slice(0, ground.indexOf('}'));
    assert.ok(rule.includes(`grid-area: 1 / ${columns};`), side);
    assert.ok(rule.includes('align-self: stretch;'), side);
    assert.ok(rule.includes('background: var(--ui-color-side);'), side);
  }
});

test('L-4 a header does not cover the focus ring of the main slot', () => {
  const main = ".ui-frame > main:has(> [data-slot='content']):focus-visible";
  assert.ok(declarationsOf(css, main).includes('outline: none'));
  const ring = declarationsOf(css, `${main}::after`);
  assert.ok(ring.includes('outline: var(--ui-focus-width) solid var(--ui-color-focus)'));
  assert.ok(ring.includes('pointer-events: none'));
});

test('M-4 the space of the scrollbar stays reserved, also in the top bar', () => {
  assert.ok(declarationsOf(css, '.ui-frame > aside').includes('scrollbar-gutter: stable'));
  assert.doesNotMatch(css, /scrollbar-gutter: auto/);
});

test('M-4 the space of the scrollbar is a part of the padding at the end side', () => {
  const side = declarationsOf(css, '.ui-frame > aside');
  assert.ok(side.includes('padding-inline: var(--ui-space-4) 0'));
  for (const name of ['left', 'right'])
    assert.ok(
      plain(declarationsOf(css, `.ui-frame > [data-slot='${name}']`)).includes(
        `grid-template-columns: ${widthOf(name, ' - 2 * var(--ui-space-4)')}`,
      ),
      name,
    );
  const space = declarationsOf(narrow, ".ui-frame > [data-slot='left']::after");
  assert.ok(space.includes('inline-size: calc(2 * var(--ui-space-5) - 100cqi + 100%)'));
});

test('C-8 print shows the main slot alone, with no side ground', () => {
  const print = mediaOf(css, 'print');
  for (const side of ['left', 'right'])
    assert.ok(declarationsOf(print, `.ui-frame > [data-slot='${side}']`).includes('display: none'));
  assert.ok(declarationsOf(print, '.ui-frame::before').includes('display: none'));
  assert.ok(declarationsOf(print, '.ui-frame::after').includes('display: none'));
  const main = declarationsOf(print, '.ui-frame > main');
  assert.ok(main.includes('margin: 0') && main.includes('padding: 0'));
});

test('Q-7 a rail and the toggle of an overlay show on a screen only', () => {
  const rail = ':root[data-left-collapsed] .ui-frame[data-ui-side-controls][data-ui-left-rail]';
  const toggle = ".ui-frame[data-ui-right-overlay] > [data-part='right-toggle']:not([hidden])";
  const shown = (text: string) =>
    [
      declarationsOf(text, `${rail}:has(> [data-slot='left'])::before`).includes('display: block'),
      declarationsOf(text, `${rail} > [data-slot='left']`).includes('display: grid'),
      declarationsOf(text, toggle).includes('display: block'),
    ].filter(Boolean).length;
  assert.equal(shown(css), 3);
  const screens = css
    .split('@media screen {')
    .slice(1)
    .map((part) => blockOf(`{${part}`, '{'));
  assert.equal(shown(screens.join('\n')), 3);
});

test('S-1 the slot top is a bar of 55 px over each column, and it stays at the top', () => {
  const bar = declarationsOf(css, ".ui-frame > [data-slot='top']");
  for (const line of [
    'position: sticky',
    'inset-block-start: 0',
    'grid-area: 1 / 1 / -1 / -1',
    'block-size: var(--ui-height-large)',
    'background: var(--ui-color-side)',
  ])
    assert.ok(bar.includes(line), line);
  for (const [text, side] of [
    [wide, 'left'],
    [widest, 'right'],
  ] as const) {
    const column = declarationsOf(
      text,
      `.ui-frame:has(> [data-slot='top']) > [data-slot='${side}']`,
    );
    assert.ok(column.includes('inset-block-start: var(--ui-height-large)'), side);
    assert.ok(column.includes('block-size: calc(100dvh - var(--ui-height-large))'), side);
  }
});

test('S-1 the slot top covers no target of a link and does not print', () => {
  assert.match(
    css,
    /:has\(> \[data-slot='top'\]\) > :is\(main, \[data-slot='right'\]\) \* \{\s*scroll-margin-block-start: var\(--ui-height-large\);/,
  );
  assert.ok(
    declarationsOf(mediaOf(css, 'print'), ".ui-frame > [data-slot='top']").includes(
      'display: none',
    ),
  );
});

test('S-1 the links of a top bar wrap out of view only when the behaviour counts them', () => {
  const nav = blockOf(componentText('app-nav'), '@container ui-frame (width >= 880px)');
  const list = (state: string) =>
    declarationsOf(nav, `[data-slot='top'] > .ui-app-nav${state} > ul`);
  assert.ok(list('[data-ui-fits]').includes('overflow: hidden'));
  assert.ok(list('').includes('overflow-x: auto'));
  assert.ok(!list('').includes('flex-wrap: wrap'));
});

test('L-3 a PageFoot in the main slot has 89 px above it, also in a DocLayout', () => {
  assert.deepEqual(declarationsOf(css, '.ui-frame > main .ui-page-foot'), [
    'margin-block-start: var(--ui-space-8)',
  ]);
});

test('S-6 a rail is 34 px of icons with 13 px at each side, and only with the prop', () => {
  const rail = ':root[data-left-collapsed] .ui-frame[data-ui-side-controls][data-ui-left-rail]';
  const [columns = ''] = plain(declarationsOf(css, rail));
  assert.match(
    columns,
    /^grid-template-columns: calc\(var\(--ui-height-control\) \+ 2 \* var\(--ui-space-4\)\)/,
  );
});

test('S-6, L-4 a right side over the content has a line and no shadow, and shows in the page with no script', () => {
  const narrower = blockOf(css, '@media not (scripting: none)');
  const open = ".ui-frame[data-ui-right-overlay][data-ui-right-open] > [data-slot='right']";
  assert.ok(
    declarationsOf(narrower, open).includes(
      'border-inline-start: var(--ui-border-width) solid var(--ui-color-line)',
    ),
  );
  assert.doesNotMatch(css, /box-shadow/);
});

test('S-1 a style of the Frame itself never depends on a container query, because it cannot', () => {
  const own = /^(?::root\[[^\]]+\] )?\.ui-frame(?:\[[^\]]+\]|:not\(\[[^)]*\)|:has\([^)]*\))*$/;
  const bars = css.slice(css.indexOf("[data-slot='bottom']"));
  for (const [, size] of bars.matchAll(/@container ui-frame (\([^{]+\)) \{/g))
    for (const { selectors } of rulesOf(blockOf(bars, `@container ui-frame ${size ?? ''}`)))
      for (const selector of selectors.filter((text) => /bottom|status|phone-nav/.test(text)))
        assert.doesNotMatch(selector, own);
});

test('WCAG 2.4.11 the content has a scroll margin at the end for each bar at the bottom', () => {
  const phone = css.slice(css.lastIndexOf('@container ui-frame (width < 880px)'));
  assert.match(phone, /scroll-margin-block-end: var\(--ui-height-large\)/);
  assert.match(css, /scroll-margin-block-end: calc\(100dvh \* 5 \/ 13\)/);
});

test('C-8 no bar at the bottom prints', () => {
  assert.match(
    mediaOf(css, 'print'),
    /\[data-slot='bottom'\], \[data-slot='status'\], \[data-slot='phone-nav'\]/,
  );
});
