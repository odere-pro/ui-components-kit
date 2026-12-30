import { expect, userEvent, waitFor } from 'storybook/test';
import { stickyHeads, table, tableScroll } from '@odere-pro/ui-components-kit-core';
import { colourOf } from '@odere-pro/ui-components-kit-test-kit/colour.ts';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import Table from '../Table.svelte';

type Play = { canvasElement: HTMLElement };

const { fixtures } = table;
const boxOf = (root: HTMLElement) => firstOf<HTMLElement>(root, '.ui-table');
const sizeOf = (element: Element) => element.getBoundingClientRect();
const all = (root: HTMLElement, selector: string) => [
  ...root.querySelectorAll<HTMLElement>(selector),
];
const shownHeads = (root: HTMLElement) =>
  all(root, 'thead th')
    .filter((head) => getComputedStyle(head).display !== 'none')
    .map((head) => head.textContent.trim());
const fits = async (root: HTMLElement) => {
  const box = boxOf(root);
  await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth);
};
const numberOf = (cell: Element) => {
  const text = document.createRange();
  text.setStart(cell, 0);
  text.setEndBefore(firstOf(cell, '[data-part="bar"]'));
  return text.getBoundingClientRect();
};
const linesOf = (element: Element) => {
  const text = document.createRange();
  text.selectNodeContents(element);
  return new Set([...text.getClientRects()].map(({ top }) => Math.round(top))).size;
};

export default {
  title: 'Components/Data/Table/Looks',
  id: 'components-table-looks',
  component: Table,
};

export const MiddleHidden = {
  tags: ['visual-narrow', 'visual-print'],
  args: fixtures.middleHidden,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '880px';
    await expect(shownHeads(canvasElement)).toEqual(['Store', 'City', 'Orders', 'Total']);
    canvasElement.style.inlineSize = '879px';
    await expect(shownHeads(canvasElement)).toEqual(['Store', 'Orders', 'Total']);
    canvasElement.style.inlineSize = '440px';
    await expect(shownHeads(canvasElement)).toEqual(['Store', 'Orders', 'Total']);
    canvasElement.style.inlineSize = '320px';
    await expect(shownHeads(canvasElement)).toEqual(['Store', 'Total']);
    await fits(canvasElement);
    canvasElement.style.removeProperty('inline-size');
  },
};

export const MutedRows = {
  args: fixtures.mutedRows,
  play: async ({ canvasElement }: Play) => {
    const colours = all(canvasElement, 'tbody tr').map((row) =>
      [...row.children].map((cell) => getComputedStyle(cell).color),
    );
    const [muted, text] = [tokenRgb('--ui-color-muted'), tokenRgb('--ui-color-text')];
    await expect(colours).toEqual([
      [text, text, text],
      [muted, muted, muted],
      [text, text, text],
    ]);
  },
};

export const MarkedRow = {
  args: fixtures.markedRow,
  play: async ({ canvasElement }: Play) => {
    const row = firstOf<HTMLElement>(canvasElement, 'tr[data-marked]');
    const first = getComputedStyle(firstOf(row, ':scope > :first-child'));
    await expect(first.borderInlineStartColor).toBe(tokenRgb('--ui-color-seal'));
    await expect(first.borderInlineStartWidth).toBe('1px');
    for (const cell of row.children) await expect(getComputedStyle(cell).fontWeight).toBe('500');
    await expect(firstOf(row, 'th')).toHaveTextContent('Old town Your store');
    await expect(firstOf(row, 'th > .ui-visually-hidden').textContent).toBe(' Your store');
    const starts = all(canvasElement, 'tbody th').map((cell) => {
      const text = document.createRange();
      text.selectNode(cell.firstChild ?? cell);
      return Math.round(text.getBoundingClientRect().left);
    });
    await expect(new Set(starts).size).toBe(1);
  },
};

export const Bars = {
  tags: ['visual-narrow'],
  args: fixtures.bars,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '600px';
    const bars = all(canvasElement, 'tbody [data-part="bar"]');
    await expect(bars).toHaveLength(3);
    for (const bar of bars) {
      await expect(sizeOf(bar).width).toBe(89);
      await expect(sizeOf(bar).height).toBe(8);
    }
    const ends = all(canvasElement, ':is(tbody, tfoot) td[data-num]').map((cell) =>
      Math.round(numberOf(cell).right),
    );
    await expect(new Set(ends).size).toBe(1);
    for (const row of all(canvasElement, 'tbody tr')) await expect(sizeOf(row).height).toBe(55);
    const parts = [...(bars[0]?.children ?? [])].map((part) => getComputedStyle(part).fill);
    await expect(parts).toEqual([
      colourOf(canvasElement, '--ui-color-chart-context'),
      colourOf(canvasElement, '--ui-color-text'),
    ]);
    canvasElement.style.inlineSize = '320px';
    for (const bar of bars) {
      await expect(sizeOf(bar).top).toBeGreaterThanOrEqual(numberOf(bar.closest('td')!).bottom);
    }
    await fits(canvasElement);
    canvasElement.style.removeProperty('inline-size');
  },
};

export const BreakWords = {
  tags: ['visual-narrow'],
  args: fixtures.breakWords,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '320px';
    await fits(canvasElement);
    const [long, short] = all(canvasElement, 'tbody th');
    if (!long || !short) throw new Error('a row is missing');
    await expect(linesOf(long)).toBeGreaterThan(1);
    await expect(linesOf(short)).toBe(1);
    canvasElement.style.inlineSize = '150px';
    await expect(sizeOf(long).width).toBeGreaterThanOrEqual(89);
    canvasElement.style.removeProperty('inline-size');
  },
};

export const WrapHead = {
  tags: ['visual-narrow'],
  args: fixtures.wrapHead,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '320px';
    await fits(canvasElement);
    const [store, reason] = all(canvasElement, 'thead th');
    if (!store || !reason) throw new Error('a column is missing');
    await expect(linesOf(reason)).toBeGreaterThan(1);
    await expect(getComputedStyle(store).verticalAlign).toBe('bottom');
    canvasElement.style.removeProperty('inline-size');
  },
};

export const StickyWrapped = {
  tags: ['visual-none'],
  args: {
    ...fixtures.stickyHead,
    head: ['Day of the test in the store', 'Result', 'Hours that the test ran on the day'],
    wrapHead: true,
    middleHidden: [1],
  },
  play: async ({ canvasElement }: Play) => {
    const box = boxOf(canvasElement);
    if (!box.hasAttribute('data-ui-bound')) stickyHeads.bindStickyHeads(canvasElement);
    canvasElement.style.inlineSize = '220px';
    await waitFor(() => expect(box).toHaveAttribute('data-fits'));
    await expect(shownHeads(canvasElement)).toHaveLength(2);
    tableScroll.bindTableScrolls(canvasElement);
    await waitFor(() => expect(box.tabIndex).toBe(-1));
    const head = firstOf<HTMLElement>(canvasElement, 'thead th');
    await expect(sizeOf(head).height).toBeGreaterThan(30);
    const row = firstOf<HTMLElement>(canvasElement, 'tbody tr:nth-child(20)');
    row.scrollIntoView({ block: 'start', behavior: 'instant' });
    await expect(sizeOf(head).top).toBe(0);
    await expect(sizeOf(row).top).toBeGreaterThanOrEqual(Math.floor(sizeOf(head).bottom));
  },
};

export const HeadHidden = {
  args: fixtures.headHidden,
  play: async ({ canvasElement }: Play) => {
    const heads = all(canvasElement, 'thead th');
    await expect(heads.map((head) => head.textContent)).toEqual(['Fact', 'Value']);
    for (const head of heads) {
      await expect(head).toHaveAttribute('scope', 'col');
      await expect(sizeOf(head).height).toBe(0);
    }
    const caption = sizeOf(firstOf(canvasElement, 'caption')).bottom;
    await expect(sizeOf(firstOf(canvasElement, 'tbody tr')).top).toBe(caption);
  },
};

export const FocusFromCode = {
  tags: ['visual-none'],
  args: fixtures.narrowHidden,
  play: async ({ canvasElement }: Play) => {
    const box = boxOf(canvasElement);
    tableScroll.bindTableScrolls(canvasElement);
    canvasElement.style.inlineSize = '700px';
    await waitFor(() => expect(box).toHaveAttribute('tabindex', '-1'));
    await userEvent.tab();
    await expect(box).not.toHaveFocus();
    tableScroll.focusTable(firstOf(canvasElement, 'table'));
    await expect(box).toHaveFocus();
    box.blur();
    canvasElement.style.inlineSize = '100px';
    await waitFor(() => expect(box).toHaveAttribute('tabindex', '0'));
    await userEvent.tab();
    await expect(box).toHaveFocus();
    box.blur();
    canvasElement.style.removeProperty('inline-size');
  },
};
