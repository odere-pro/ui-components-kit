import { dataTable, stickyHeads, tableScroll } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor } from 'storybook/test';
import DataTable from './DataTable.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { shortCellsStay } from '../Table/stories/table-cells.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = dataTable.fixtures;
const box = (root: HTMLElement) => firstOf<HTMLDivElement>(root, '.ui-table');
const rectOf = (element: Element) => element.getBoundingClientRect();
const rowsOf = (root: HTMLElement) => [...root.querySelectorAll<HTMLElement>('tbody tr')];

const tableLook = async (canvasElement: HTMLElement) => {
  const header = getComputedStyle(firstOf(canvasElement, 'thead th'));
  const cell = getComputedStyle(firstOf(canvasElement, 'tbody td'));
  await expect(getComputedStyle(firstOf(canvasElement, 'caption')).color).toBe(
    tokenRgb('--ui-color-muted'),
  );
  await expect(header.textTransform).toBe('uppercase');
  await expect(header.textAlign).toBe('start');
  await expect(cell.fontSize).toBe('16px');
  await expect(cell.textAlign).toBe('start');
  await expect(cell.fontVariantNumeric).toBe('tabular-nums');
  await expect(cell.borderBottomColor).toBe(tokenRgb('--ui-color-line'));
  await expect(firstOf(canvasElement, 'tbody th')).toHaveAttribute('scope', 'row');
  for (const row of rowsOf(canvasElement))
    await expect(rectOf(row).height).toBeGreaterThanOrEqual(55);
};

export default {
  title: 'Compositions/Data/DataTable',
  id: 'components-datatable',
  component: DataTable,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await tableLook(canvasElement);
    for (const row of rowsOf(canvasElement)) await expect(rectOf(row).height).toBe(55);
    await expect(rowsOf(canvasElement).map((row) => row.dataset.values)).toEqual([
      'Pass late',
      'Fail',
      'Pass',
    ]);
    await expect(firstOf(canvasElement, 'table')).toHaveAttribute('id', 'orders');
    const badge = firstOf<HTMLElement>(canvasElement, 'tbody .ui-badge');
    const row = rowsOf(canvasElement)[0] ?? canvasElement;
    await expect(rectOf(badge).height).toBe(21);
    const middle = (rect: DOMRect) => rect.top + rect.height / 2;
    await expect(Math.abs(middle(rectOf(badge)) - middle(rectOf(row)))).toBeLessThanOrEqual(1);
    await expect(getComputedStyle(badge).color).toBe(tokenRgb('--ui-color-text'));
    await expect(getComputedStyle(firstOf(badge, 'span')).backgroundColor).toBe(
      tokenRgb('--ui-color-agent-done'),
    );
    await expect(box(canvasElement)).toHaveAccessibleName('Each order');
    await expect(firstOf(canvasElement, 'table')).toHaveAccessibleName('Each order');
    await userEvent.tab();
    tableScroll.focusTable(firstOf(canvasElement, 'table'));
    await expect(box(canvasElement)).toHaveFocus();
    const ring = getComputedStyle(box(canvasElement));
    await expect(ring.outlineWidth).toBe('2px');
    await expect(ring.outlineColor).toBe(tokenRgb('--ui-color-focus'));
  },
};

export const Plain = {
  args: fixtures.plain,
  play: async ({ canvasElement }: Play) => {
    await tableLook(canvasElement);
    await expect(firstOf(canvasElement, 'table').hasAttribute('id')).toBe(false);
    await expect(canvasElement.querySelector('.ui-badge')).toBeNull();
    await expect(getComputedStyle(firstOf(canvasElement, 'tbody td')).textAlign).toBe('start');
  },
};

export const Long = {
  tags: ['visual-narrow', 'visual-print'],
  args: fixtures.long,
  play: async ({ canvasElement }: Play) => {
    await tableLook(canvasElement);
    canvasElement.style.inlineSize = '320px';
    await expect(rectOf(box(canvasElement)).width).toBeLessThanOrEqual(320);
    await expect(rectOf(rowsOf(canvasElement)[0] ?? canvasElement).height).toBeGreaterThan(55);
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(320);
    await expect(canvasElement.querySelectorAll('tbody [data-tone="fail"]')).toHaveLength(4);
  },
};

export const AgentStates = {
  args: fixtures.agentStates,
  play: async ({ canvasElement }: Play) => {
    const states = [...canvasElement.querySelectorAll<HTMLElement>('tbody .ui-agent-state')];
    await expect(states.map((state) => state.dataset.state)).toEqual([
      'working',
      'waiting-for-input',
      'error',
      'done',
    ]);
    for (const row of rowsOf(canvasElement)) await expect(rectOf(row).height).toBe(55);
    const code = getComputedStyle(firstOf(canvasElement, 'tbody [data-column="code"]'));
    await expect(code.fontFamily).toMatch(/^"?Fragment Mono/);
    await expect(code.fontSize).toBe('13px');
    await expect(code.lineHeight).toBe('26px');
    await expect(code.color).toBe(tokenRgb('--ui-color-muted'));
    await expect(code.textAlign).toBe('start');
    const age = getComputedStyle(firstOf(canvasElement, 'tbody [data-column="number"]'));
    await expect(age.textAlign).toBe('end');
    await expect(age.color).toBe(tokenRgb('--ui-color-muted'));
    await expect(age.fontVariantNumeric).toBe('tabular-nums');
    await expect(
      getComputedStyle(firstOf(canvasElement, 'thead [data-column="number"]')).textAlign,
    ).toBe('end');
  },
};

export const Compact = {
  args: fixtures.compact,
  play: async ({ canvasElement }: Play) => {
    for (const row of rowsOf(canvasElement)) await expect(rectOf(row).height).toBe(34);
    await expect(getComputedStyle(firstOf(canvasElement, 'tbody th')).fontWeight).toBe('500');
    await expect(getComputedStyle(firstOf(canvasElement, 'tbody th')).paddingRight).toBe('13px');
  },
};

export const CaptionHidden = {
  args: fixtures.captionHidden,
  play: async ({ canvasElement }: Play) => {
    await expect(rectOf(firstOf(canvasElement, 'caption')).height).toBe(0);
    await expect(box(canvasElement)).toHaveAccessibleName('People of each town');
    await expect(firstOf(canvasElement, 'table')).toHaveAccessibleName('People of each town');
  },
};

export const Total = {
  args: fixtures.total,
  play: async ({ canvasElement }: Play) => {
    const total = firstOf<HTMLElement>(canvasElement, 'tfoot tr');
    const sum = getComputedStyle(firstOf(total, 'td'));
    await expect(rectOf(total).height).toBe(55);
    await expect(sum.fontWeight).toBe('500');
    await expect(sum.color).toBe(tokenRgb('--ui-color-text'));
    await expect(sum.textAlign).toBe('end');
    await expect(sum.borderBottomWidth).toBe('0px');
    await expect(firstOf(total, 'th')).toHaveAttribute('scope', 'row');
    await expect(rectOf(total).top).toBe(
      rectOf(firstOf(canvasElement, 'tbody tr:last-child')).bottom,
    );
    await expect(
      getComputedStyle(firstOf(canvasElement, 'tbody [data-column="number"]')).color,
    ).toBe(tokenRgb('--ui-color-muted'));
  },
};

export const StickyHead = {
  tags: ['visual-none'],
  args: fixtures.stickyHead,
  play: async ({ canvasElement }: Play) => {
    const scroll = box(canvasElement);
    if (!scroll.hasAttribute('data-ui-bound')) stickyHeads.bindStickyHeads(canvasElement);
    await waitFor(() => expect(scroll).toHaveAttribute('data-fits'));
    const row = firstOf<HTMLElement>(canvasElement, 'tbody tr:nth-child(20)');
    row.scrollIntoView({ block: 'start', behavior: 'instant' });
    await expect(rectOf(firstOf(canvasElement, 'thead th')).top).toBe(0);
    await expect(rectOf(row).top).toBeGreaterThanOrEqual(30);
  },
};

export const ShortCells = {
  tags: ['visual-none'],
  args: {
    caption: 'Checks of each rule',
    csv: [
      'Rule,Result,Note',
      'R-M10,Not checked,A note of 32 characters is short',
      'R-M11,Pass,A note of 33 characters can wrap.',
    ].join('\n'),
  },
  play: shortCellsStay,
};

export const LongWord = {
  tags: ['visual-narrow'],
  args: {
    caption: 'Result of each order',
    csv: [
      'Order,Result,Check,Note',
      'order-1,In review,Donaudampfschifffahrtsgesellschaftskapitaenswitwe,A note that wraps',
      'order-2,Pass,Pass,A second note that wraps',
    ].join('\n'),
    badges: {
      Pass: 'pass',
      'In review': 'warn',
      Donaudampfschifffahrtsgesellschaftskapitaenswitwe: 'warn',
    },
  },
  play: async ({ canvasElement }: Play) => {
    const scroll = box(canvasElement);
    tableScroll.bindTableScrolls(canvasElement);
    await waitFor(() => expect(scroll.tabIndex).toBe(-1));
    canvasElement.style.inlineSize = '320px';
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(320);
    await expect(scroll.scrollWidth).toBeGreaterThan(scroll.clientWidth);
    await waitFor(() => expect(scroll.tabIndex).toBe(0));
    await userEvent.tab();
    await expect(scroll).toHaveFocus();
    scroll.blur();
    const badges = [...canvasElement.querySelectorAll<HTMLElement>('tbody .ui-badge')];
    await expect(badges).toHaveLength(4);
    for (const badge of badges) {
      const cell = badge.closest('td') ?? canvasElement;
      await expect(badge.scrollWidth).toBeLessThanOrEqual(badge.clientWidth);
      await expect(rectOf(badge).right).toBeLessThanOrEqual(rectOf(cell).right);
    }
    for (const badge of badges.filter(({ textContent }) => textContent === 'Pass'))
      await expect(rectOf(badge).height).toBe(21);
  },
};

export const NumberNarrow = {
  args: {
    caption: 'Sessions',
    csv: 'Session,Age\nMove the docs to the new folder of the team,14 min\nUpdate the icon set,1 d',
    columns: { Age: 'number' },
  },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '240px';
    for (const cell of canvasElement.querySelectorAll('tbody [data-column="number"]')) {
      const text = document.createRange();
      text.selectNodeContents(cell);
      await expect(rectOf(cell).height).toBeGreaterThan(55 - 1);
      await expect(text.getClientRects()).toHaveLength(1);
    }
    await expect(rectOf(rowsOf(canvasElement)[0]!).height).toBeGreaterThan(55);
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(240);
  },
};

export const Quoted = {
  args: {
    caption: 'Quoted cells',
    csv: 'name,note\nitem-1,"one, two"\nitem-2,"say ""yes"""',
  },
  play: async ({ canvasElement }: Play) => {
    const notes = [...canvasElement.querySelectorAll('tbody td')].map((td) => td.textContent);
    await expect(notes).toEqual(['one, two', 'say "yes"']);
  },
};

export const HeaderOnly = {
  args: { caption: 'No result yet', csv: 'name,result' },
  play: async ({ canvasElement }: Play) => {
    await expect(canvasElement.querySelectorAll('thead th')).toHaveLength(2);
    await expect(rowsOf(canvasElement)).toHaveLength(0);
    await expect(box(canvasElement)).toHaveAccessibleName('No result yet');
  },
};
