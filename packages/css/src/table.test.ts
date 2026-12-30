import { test } from 'vitest';
import assert from 'node:assert/strict';
import { blockOf, componentText, mediaOf, rulesOf } from './test/read.ts';

const css = componentText('table');
const base = css.slice(0, css.indexOf('@media print'));

const has = (text: string, selector: string, declaration: string) =>
  rulesOf(text).some(
    (rule) =>
      rule.selectors.join(', ').includes(selector) && rule.declarations.includes(declaration),
  );

test('Q-20 a header cell and a short cell stay on 1 line', () => {
  assert.ok(has(base, '.ui-table thead th', 'white-space: nowrap'));
  assert.ok(has(base, '> [data-short]', 'white-space: nowrap'));
});

test('Q-23 a long cell is 144 px wide or more, and a cell of a note is not', () => {
  const [rule] = rulesOf(base).filter(({ declarations }) =>
    declarations.includes('min-inline-size: var(--ui-space-9)'),
  );
  assert.match(rule?.selectors.join(', ') ?? '', /tr:not\(\[data-part='detail-row'\]\)/);
});

test('Q-24 a row has the surface colour only for a pointer that can hover', () => {
  const row = "tbody > tr:not([data-part='detail-row']):hover";
  assert.ok(has(mediaOf(css, '(hover: hover)'), row, 'background: var(--ui-color-surface)'));
  assert.ok(
    !has(
      css.replace(mediaOf(css, '(hover: hover)'), ''),
      row,
      'background: var(--ui-color-surface)',
    ),
  );
});

test('M-5 the fill of a row has no fade with reduced motion', () => {
  const reduced = mediaOf(css, '(prefers-reduced-motion: reduce)');
  assert.ok(has(reduced, "tbody > tr:not([data-part='detail-row'])", 'transition: none'));
});

test('K-11 a row name has the strong line on hover, and no fade with reduced motion', () => {
  const name = '[data-ui-choose-row]';
  assert.ok(has(base, `${name}:hover`, 'text-decoration-color: var(--ui-color-strong)'));
  const reduced = mediaOf(css, '(prefers-reduced-motion: reduce)');
  for (const button of [name, '[data-ui-sort]'])
    assert.ok(has(reduced, button, 'transition: none'));
});

test('L-4 the box has room for a focus ring only while a control in a cell has the focus', () => {
  const rooms = rulesOf(base).filter(({ declarations }) =>
    declarations.includes('padding: var(--ui-space-3)'),
  );
  assert.deepEqual(
    rooms.map(({ selectors }) => selectors.join(', ')),
    ['.ui-table:not([data-fits]):has(:is(th, td) :focus-visible)'],
  );
  assert.ok(rooms[0]?.declarations.every((text) => !text.startsWith('margin-block-start')));
});

test('Q-22 the header row that stays has the ground under it, also on a Card, and stays put in print', () => {
  const cell = '.ui-table[data-fits] > table > thead th';
  assert.ok(has(base, cell, 'position: sticky'));
  assert.ok(has(base, cell, 'background: var(--ui-color-page)'));
  const raised = `:is(.ui-card, .ui-dialog, .ui-popover, .ui-chat-bubble) ${cell}`;
  assert.ok(has(base, raised, 'background: var(--ui-color-surface)'));
  const side = `:where(.ui-frame > aside) ${cell}`;
  assert.ok(has(base, side, 'background: var(--ui-color-side)'));
  assert.ok(base.indexOf(side) < base.indexOf(raised), 'a Card in a side column is a surface');
  assert.ok(has(mediaOf(css, 'print'), cell, 'position: static'));
});

test('Q-22 the header row stays at the top edge of a Dialog or a Popover, over its padding', () => {
  const cell = '.ui-table[data-fits] > table > thead th';
  for (const [layer, space] of [
    ['dialog', 6],
    ['popover', 5],
  ]) {
    const padding = `padding: calc(var(--ui-space-${String(space)}) - var(--ui-border-width))`;
    assert.ok(componentText(String(layer)).includes(padding), String(layer));
    const inset = `inset-block-start: calc(var(--ui-border-width) - var(--ui-space-${String(space)}))`;
    assert.ok(has(base, `.ui-${String(layer)} ${cell}`, inset), String(layer));
  }
});

test('Q-22 the close button of a Dialog covers no column of a table with a header row that stays', () => {
  const content = `.ui-dialog[data-close-only]:has(.ui-table[data-ui-sticky-head]) > [data-part='content']`;
  const room = 'padding-inline-end: calc(var(--ui-space-4) + var(--ui-height-control))';
  assert.ok(has(componentText('dialog'), content, room));
});

test('Q-22 a bar of the Frame moves no header row of a Dialog or a Popover', () => {
  const places = rulesOf(componentText('frame')).filter(({ selectors }) =>
    selectors.join(', ').includes('.ui-table[data-fits]'),
  );
  assert.equal(places.length, 9);
  for (const { selectors } of places)
    assert.match(selectors.join(', '), /\[data-fits\]:not\(dialog \*, \[popover\] \*\)/);
});

test('Q-21 only a page with a script hides a note, and print shows no button and no chevron', () => {
  const closed = "[data-part='detail-row']:not([data-open])";
  assert.ok(has(mediaOf(css, '(scripting: enabled)'), closed, 'display: none'));
  assert.ok(!has(css.replace(mediaOf(css, '(scripting: enabled)'), ''), closed, 'display: none'));
  for (const sign of ['[data-ui-chevron]', "[data-value='dismiss']"])
    assert.ok(has(mediaOf(css, 'print'), sign, 'display: none'), sign);
  assert.ok(has(mediaOf(css, '(scripting: none)'), "[data-value='dismiss']", 'display: none'));
});

test('Q-28 a table that loads has the muted colour on its body text', () => {
  assert.ok(has(base, "> table[aria-busy='true']", 'color: var(--ui-color-muted)'));
});

test('Q-29 a narrow column hides in a container under 440 px, and never in print', () => {
  const narrow = blockOf(css, '@container ui-table (width < 440px)');
  assert.ok(has(narrow, '[data-narrow-hidden]', 'display: none'));
  const first = ':nth-child(1 of :not([data-narrow-hidden], [data-middle-hidden]))';
  const line = 'border-inline-start: var(--ui-border-width) solid var(--ui-color-strong)';
  assert.ok(has(narrow, first, line));
  assert.ok(
    has(
      narrow,
      ':nth-last-child(1 of :not([data-narrow-hidden], [data-middle-hidden]))',
      'padding-inline-end: 0',
    ),
  );
});

test('Q-30 the box has 21 px of room only while an AgentAura works in a cell', () => {
  const working = ':has(:is(th, td) [data-ui-aura][data-working])';
  assert.ok(has(base, `.ui-table:not([data-fits])${working}`, 'padding: var(--ui-space-5)'));
  assert.ok(
    rulesOf(css).every(
      ({ selectors }) => !/data-ui-aura\](?!\[data-working)/.test(selectors.join(', ')),
    ),
  );
});

test('Q-31 a middle column hides in a container under 880 px, also under 440 px, and never in print', () => {
  const middle = blockOf(css, '@container ui-table (width < 880px)');
  const narrow = blockOf(css, '@container ui-table (width < 440px)');
  assert.ok(has(middle, '[data-middle-hidden]', 'display: none'));
  assert.ok(!has(middle, '[data-narrow-hidden]', 'display: none'));
  assert.ok(narrow.includes(':not([data-narrow-hidden], [data-middle-hidden])'));
  assert.ok(css.indexOf('@media not print') < css.indexOf('(width < 880px)'));
});

test('Q-33 the marked row has 1 seal line and weight 500', () => {
  assert.ok(has(base, 'tr[data-marked] > *', 'font-weight: var(--ui-type-h4-weight)'));
  const line = 'border-inline-start: var(--ui-border-width) solid var(--ui-color-seal)';
  assert.ok(has(base, 'tr[data-marked] > :first-child', line));
});
