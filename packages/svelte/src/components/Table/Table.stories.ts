import { stickyHeads, table, tableScroll } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor } from 'storybook/test';
import Table from './Table.svelte';
import { firstOf, ruleOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = table.fixtures;
const box = (root: HTMLElement) => firstOf<HTMLDivElement>(root, '.ui-table');
const heightOf = (element: Element) => element.getBoundingClientRect().height;

const look = async ({ canvasElement }: Play) => {
  const caption = firstOf<HTMLElement>(canvasElement, 'caption');
  const head = firstOf<HTMLElement>(canvasElement, 'thead tr');
  const header = getComputedStyle(firstOf(canvasElement, 'th'));
  const cell = getComputedStyle(firstOf(canvasElement, 'tbody th'));
  const captionStyle = getComputedStyle(caption);
  await expect(captionStyle.fontSize).toBe('13px');
  await expect(captionStyle.lineHeight).toBe('21px');
  await expect(captionStyle.color).toBe(tokenRgb('--ui-color-muted'));
  await expect(captionStyle.paddingBottom).toBe('8px');
  await expect(head.getBoundingClientRect().top).toBe(caption.getBoundingClientRect().bottom);
  await expect(heightOf(caption)).toBe(29);
  await expect(header.fontSize).toBe('13px');
  await expect(header.fontWeight).toBe('500');
  await expect(header.textTransform).toBe('uppercase');
  await expect(header.color).toBe(tokenRgb('--ui-color-muted'));
  await expect(header.paddingBottom).toBe('8px');
  await expect(header.borderBottomWidth).toBe('1px');
  await expect(header.borderBottomColor).toBe(tokenRgb('--ui-color-line'));
  await expect(heightOf(head)).toBe(30);
  await expect(cell.fontSize).toBe('16px');
  await expect(cell.lineHeight).toBe('26px');
  await expect(cell.color).toBe(tokenRgb('--ui-color-text'));
  await expect(cell.fontVariantNumeric).toBe('tabular-nums');
  await expect(cell.borderBottomColor).toBe(tokenRgb('--ui-color-line'));
  await expect(cell.fontWeight).toBe('400');
  await expect(cell.textAlign).toBe('start');
  await expect(cell.paddingLeft).toBe('0px');
  await expect(cell.paddingRight).toBe('21px');
  await expect(header.paddingRight).toBe('21px');
  await expect(getComputedStyle(firstOf(canvasElement, 'thead th:last-child')).paddingRight).toBe(
    '0px',
  );
  await expect(firstOf(canvasElement, 'tbody th')).toHaveAttribute('scope', 'row');
  await expect(getComputedStyle(box(canvasElement)).borderTopLeftRadius).toBe('0px');
};

export default {
  title: 'Components/Data/Table',
  id: 'components-table',
  component: Table,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    await look(play);
    const { canvasElement } = play;
    await expect(heightOf(firstOf(canvasElement, 'tbody tr'))).toBe(55);
    await expect(ruleOf('.ui-table').overflowX).toBe('auto');
    await expect(getComputedStyle(firstOf(canvasElement, 'th[data-num]')).textAlign).toBe('end');
    await expect(getComputedStyle(firstOf(canvasElement, 'td[data-num]')).textAlign).toBe('end');
    await expect(box(canvasElement)).toHaveAccessibleName('Orders of each day');
    await expect(firstOf(canvasElement, 'table')).toHaveAccessibleName('Orders of each day');
    await userEvent.tab();
    tableScroll.focusTable(firstOf(canvasElement, 'table'));
    await expect(box(canvasElement)).toHaveFocus();
    const ring = getComputedStyle(box(canvasElement));
    await expect(ring.outlineStyle).toBe('solid');
    await expect(ring.outlineWidth).toBe('2px');
    await expect(ring.outlineOffset).toBe('2px');
    await expect(ring.outlineColor).toBe(tokenRgb('--ui-color-focus'));
  },
};

export const Long = {
  tags: ['visual-narrow'],
  args: fixtures.long,
  play: async (play: Play) => {
    await look(play);
    const { canvasElement } = play;
    canvasElement.style.inlineSize = '320px';
    await expect(box(canvasElement).getBoundingClientRect().width).toBeLessThanOrEqual(320);
    const rows = [...canvasElement.querySelectorAll('tbody tr')];
    for (const row of rows) await expect(heightOf(row)).toBeGreaterThanOrEqual(55);
    await expect(heightOf(rows[0] ?? canvasElement)).toBeGreaterThan(55);
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(320);
  },
};

export const Compact = {
  args: fixtures.compact,
  play: async ({ canvasElement }: Play) => {
    const rows = [...canvasElement.querySelectorAll('tbody tr')];
    for (const row of rows) await expect(heightOf(row)).toBe(34);
    await expect(heightOf(firstOf(canvasElement, 'thead tr'))).toBe(30);
    const header = getComputedStyle(firstOf(canvasElement, 'tbody th'));
    await expect(header.fontWeight).toBe('500');
    await expect(header.fontSize).toBe('16px');
    await expect(header.paddingRight).toBe('13px');
    await expect(getComputedStyle(firstOf(canvasElement, 'thead th')).paddingRight).toBe('13px');
    const cell = getComputedStyle(firstOf(canvasElement, 'tbody td:last-child'));
    await expect(cell.fontWeight).toBe('400');
    await expect(cell.paddingRight).toBe('0px');
  },
};

export const CaptionHidden = {
  args: fixtures.captionHidden,
  play: async ({ canvasElement }: Play) => {
    const caption = firstOf<HTMLElement>(canvasElement, 'caption');
    await expect(heightOf(caption)).toBe(0);
    await expect(heightOf(firstOf(canvasElement, 'thead tr'))).toBe(30);
    await expect(firstOf(caption, 'span').getBoundingClientRect().width).toBe(1);
    await expect(firstOf(canvasElement, 'thead').getBoundingClientRect().top).toBe(
      box(canvasElement).getBoundingClientRect().top,
    );
    await expect(box(canvasElement)).toHaveAccessibleName('Orders');
    await expect(firstOf(canvasElement, 'table')).toHaveAccessibleName('Orders');
  },
};

const totalLook = async (canvasElement: HTMLElement) => {
  const total = firstOf<HTMLElement>(canvasElement, 'tfoot tr');
  const cells = [...total.children];
  for (const cell of cells) {
    const style = getComputedStyle(cell);
    await expect(style.fontWeight).toBe('500');
    await expect(style.fontSize).toBe('16px');
    await expect(style.lineHeight).toBe('26px');
    await expect(style.color).toBe(tokenRgb('--ui-color-text'));
    await expect(style.borderTopWidth).toBe('0px');
    await expect(style.borderBottomWidth).toBe('0px');
    await expect(style.paddingLeft).toBe('0px');
  }
  await expect(cells.map((cell) => getComputedStyle(cell).textAlign)).toEqual([
    'start',
    'end',
    'end',
  ]);
  await expect(cells[0]).toHaveAttribute('scope', 'row');
  const last = getComputedStyle(firstOf(canvasElement, 'tbody tr:last-child > *'));
  await expect(last.borderBottomWidth).toBe('1px');
  await expect(getComputedStyle(cells.at(-1) ?? total).paddingRight).toBe('0px');
  return { total, first: getComputedStyle(cells[0] ?? total) };
};

export const Total = {
  tags: ['visual-print'],
  args: fixtures.total,
  play: async ({ canvasElement }: Play) => {
    const { total, first } = await totalLook(canvasElement);
    await expect(heightOf(total)).toBe(55);
    await expect(first.paddingRight).toBe('21px');
    await expect(getComputedStyle(firstOf(canvasElement, 'tbody th')).fontWeight).toBe('400');
  },
};

export const TotalCompact = {
  tags: ['visual-narrow'],
  args: fixtures.totalCompact,
  play: async ({ canvasElement }: Play) => {
    const { total, first } = await totalLook(canvasElement);
    await expect(heightOf(total)).toBe(34);
    await expect(first.paddingRight).toBe('13px');
    canvasElement.style.inlineSize = '320px';
    await expect(heightOf(total)).toBeGreaterThan(34);
    await expect((heightOf(total) - 6) % 26).toBe(0);
    for (const sum of total.querySelectorAll('td')) {
      const text = document.createRange();
      text.selectNodeContents(sum);
      await expect(text.getClientRects()).toHaveLength(1);
    }
    const tops = [...total.children].map((cell) => {
      const text = document.createRange();
      text.selectNodeContents(cell);
      return text.getClientRects()[0]?.top;
    });
    await expect(new Set(tops).size).toBe(1);
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(320);
  },
};

export const Wide = {
  tags: ['visual-narrow', 'visual-print'],
  args: {
    caption: 'Codes of each order',
    head: ['Order', 'First code', 'Second code', 'Third code'],
    rows: [['order-1', 'A1B2C3D4E5F6G7H8', 'I9J8K7L6M5N4O3P2', 'Q1R2S3T4U5V6W7X8']],
  },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '320px';
    const scroll = box(canvasElement);
    await expect(scroll.getBoundingClientRect().width).toBeLessThanOrEqual(320);
    await expect(scroll.scrollWidth).toBeGreaterThan(scroll.clientWidth);
    await expect(getComputedStyle(scroll).overflowX).toBe('auto');
    await expect(getComputedStyle(scroll).scrollbarWidth).toBe('thin');
    await expect(getComputedStyle(scroll).scrollbarGutter).toBe('auto');
    await expect(getComputedStyle(scroll).scrollbarColor).toBe(
      `${tokenRgb('--ui-color-line')} rgba(0, 0, 0, 0)`,
    );
    await expect(() => ruleOf('.ui-table:hover')).toThrow('no rule for .ui-table:hover');
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(320);
    await waitFor(() => expect(scroll.tabIndex).toBe(0));
    await userEvent.tab();
    await expect(scroll).toHaveFocus();
  },
};

export const RowsContent = {
  args: {
    caption: 'Commands',
    head: ['Command', 'What it does'],
    rows: [['make check', 'Runs each check']],
    slots: {
      rowsContent:
        '<thead><tr><th scope="col">Command</th><th scope="col">What it does</th></tr></thead><tbody><tr><th scope="row"><code>make check</code></th><td>Runs <strong>each</strong> check</td></tr></tbody>',
    },
  },
  play: async ({ canvasElement }: Play) => {
    await expect(heightOf(firstOf(canvasElement, 'tbody tr'))).toBe(55);
    await expect(firstOf(canvasElement, 'tbody code')).toHaveTextContent('make check');
    await expect(getComputedStyle(firstOf(canvasElement, 'strong')).fontWeight).toBe('500');
  },
};

const headAt = (canvas: HTMLElement) =>
  firstOf<HTMLElement>(canvas, 'thead th').getBoundingClientRect();

export const StickyHead = {
  tags: ['visual-none'],
  args: fixtures.stickyHead,
  play: async ({ canvasElement }: Play) => {
    const scroll = box(canvasElement);
    if (!scroll.hasAttribute('data-ui-bound')) stickyHeads.bindStickyHeads(canvasElement);
    canvasElement.style.inlineSize = '1000px';
    await waitFor(() => expect(scroll).toHaveAttribute('data-fits'));
    const row = firstOf<HTMLElement>(canvasElement, 'tbody tr:nth-child(20)');
    row.scrollIntoView({ block: 'start', behavior: 'instant' });
    await expect(headAt(canvasElement).top).toBe(0);
    await expect(headAt(canvasElement).height).toBe(30);
    await expect(row.getBoundingClientRect().top).toBeGreaterThanOrEqual(30);
    const { left } = headAt(canvasElement);
    await expect(document.elementFromPoint(left + 1, 15)?.closest('thead')).not.toBeNull();
    await expect(getComputedStyle(firstOf(canvasElement, 'thead th')).backgroundColor).toBe(
      tokenRgb('--ui-color-page'),
    );
    firstOf<HTMLElement>(canvasElement, 'table').style.minInlineSize = '600px';
    canvasElement.style.inlineSize = '320px';
    await waitFor(() => expect(scroll).not.toHaveAttribute('data-fits'));
    await expect(scroll.scrollWidth).toBeGreaterThan(scroll.clientWidth);
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(320);
    row.scrollIntoView({ block: 'start', behavior: 'instant' });
    await expect(headAt(canvasElement).bottom).toBeLessThan(0);
  },
};
