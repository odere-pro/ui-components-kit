import { expect, userEvent } from 'storybook/test';
import { table, tableChoices, tableScroll } from '@odere-pro/ui-components-kit-core';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { showsEachRing } from '@odere-pro/ui-components-kit-test-kit/focus-ring.ts';
import Table from '../Table.svelte';

type Play = { canvasElement: HTMLElement };

const { fixtures } = table;

const start = (root: HTMLElement) => {
  tableScroll.bindTableScrolls(root);
  return tableChoices.bindTableChoice(firstOf<HTMLElement>(root, 'table'));
};
const headAt = (root: HTMLElement, column: number) =>
  firstOf<HTMLElement>(root, `thead th:nth-child(${column})`);
const heightOf = (element: Element) => element.getBoundingClientRect().height;

export default {
  title: 'Components/Data/Table/Sort and choose',
  id: 'components-table-sort-and-choose',
  component: Table,
};

const iconsOf = (head: HTMLElement) =>
  [...head.querySelectorAll('svg')].filter((icon) => getComputedStyle(icon).display !== 'none');

const sortLook = async (canvasElement: HTMLElement, turn: string) => {
  const stop = start(canvasElement);
  const [sorted, plain, other] = [1, 2, 3].map((column) => headAt(canvasElement, column));
  if (!sorted || !plain || !other) throw new Error('a column is missing');
  await expect(heightOf(firstOf(canvasElement, 'thead tr'))).toBe(30);
  await expect(iconsOf(sorted)).toHaveLength(1);
  await expect(iconsOf(other)).toHaveLength(1);
  await expect(plain.querySelector('button')).toBeNull();
  await expect(getComputedStyle(sorted).color).toBe(tokenRgb('--ui-color-text'));
  await expect(getComputedStyle(other).color).toBe(tokenRgb('--ui-color-muted'));
  await expect(getComputedStyle(iconsOf(sorted)[0] ?? sorted).rotate).toBe(turn);
  for (const button of canvasElement.querySelectorAll('thead button'))
    await expect(heightOf(button)).toBeGreaterThanOrEqual(24);
  const text = firstOf(other, 'span').getBoundingClientRect();
  await expect(text.right).toBeCloseTo(
    other.getBoundingClientRect().right - Number.parseFloat(getComputedStyle(other).paddingRight),
    0,
  );
  return stop;
};

export const Ascending = {
  tags: ['visual-narrow', 'visual-print'],
  args: fixtures.ascending,
  play: async ({ canvasElement }: Play) => {
    await sortLook(canvasElement, 'none');
    await showsEachRing(canvasElement, '.ui-table');
    (document.activeElement as HTMLElement).blur();
    const heard: unknown[] = [];
    const hear = (event: Event) => heard.push((event as CustomEvent).detail);
    canvasElement.addEventListener('changeSort', hear);
    await userEvent.tab();
    await expect(firstOf(headAt(canvasElement, 1), 'button')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.click(firstOf(headAt(canvasElement, 4), 'button'));
    canvasElement.removeEventListener('changeSort', hear);
    await expect(heard).toEqual([
      { column: 0, direction: 'descending' },
      { column: 3, direction: 'ascending' },
    ]);
    firstOf<HTMLElement>(headAt(canvasElement, 4), 'button').blur();
    await userEvent.unhover(headAt(canvasElement, 4));
  },
};

export const Descending = {
  args: fixtures.descending,
  play: async ({ canvasElement }: Play) => {
    await sortLook(canvasElement, '180deg');
    await expect(headAt(canvasElement, 1)).toHaveAttribute('aria-sort', 'descending');
  },
};

export const ChooseRows = {
  args: fixtures.chooseRows,
  play: async ({ canvasElement }: Play) => {
    start(canvasElement);
    const row = firstOf<HTMLElement>(canvasElement, 'tbody tr:nth-child(2)');
    const cell = firstOf<HTMLElement>(row, 'th');
    await expect(row).toHaveAttribute('aria-current', 'true');
    await expect(getComputedStyle(row).backgroundColor).toBe(tokenRgb('--ui-color-surface'));
    await expect(getComputedStyle(cell).borderLeftColor).toBe(tokenRgb('--ui-color-strong'));
    const lefts = [...canvasElement.querySelectorAll('tbody button')].map(
      (button) => button.getBoundingClientRect().left,
    );
    await expect(new Set(lefts).size).toBe(1);
    await expect((lefts[0] ?? 0) - cell.getBoundingClientRect().left).toBe(8);
    await expect(heightOf(row)).toBe(55);
    await showsEachRing(canvasElement, '.ui-table');
    const heard: unknown[] = [];
    const hear = (event: Event) => heard.push((event as CustomEvent).detail);
    canvasElement.addEventListener('chooseRow', hear);
    await userEvent.click(firstOf(canvasElement, 'tbody tr:nth-child(3) td'));
    firstOf<HTMLElement>(canvasElement, 'tbody tr:nth-child(1) button').focus();
    await userEvent.keyboard(' ');
    canvasElement.removeEventListener('chooseRow', hear);
    await expect(heard).toEqual([{ row: 2 }, { row: 0 }]);
    firstOf<HTMLElement>(canvasElement, 'tbody tr:nth-child(1) button').blur();
    await userEvent.unhover(row);
  },
};

export const Loading = {
  args: fixtures.loading,
  play: async ({ canvasElement }: Play) => {
    start(canvasElement);
    const box = firstOf<HTMLElement>(canvasElement, '.ui-table');
    await expect(firstOf(box, 'table')).toHaveAttribute('aria-busy', 'true');
    await expect(firstOf(box, '[role="status"]')).toHaveTextContent('Loading the orders');
    await expect(getComputedStyle(firstOf(box, 'tbody td')).color).toBe(
      tokenRgb('--ui-color-muted'),
    );
    let count = 0;
    const hear = () => (count += 1);
    box.addEventListener('changeSort', hear);
    await userEvent.click(firstOf(box, 'thead button'));
    box.removeEventListener('changeSort', hear);
    await expect(count).toBe(0);
    firstOf<HTMLElement>(box, 'thead button').blur();
    await userEvent.unhover(firstOf(box, 'thead button'));
  },
};

export const NarrowHidden = {
  tags: ['visual-narrow', 'visual-print'],
  args: fixtures.narrowHidden,
  play: async ({ canvasElement }: Play) => {
    const shown = () =>
      [...canvasElement.querySelectorAll('thead th')]
        .filter((head) => getComputedStyle(head).display !== 'none')
        .map((head) => head.textContent.trim());
    canvasElement.style.inlineSize = '440px';
    await expect(shown()).toEqual(['Store', 'City', 'Orders', 'Total']);
    canvasElement.style.inlineSize = '320px';
    await expect(shown()).toEqual(['Store', 'Total']);
    const box = firstOf<HTMLElement>(canvasElement, '.ui-table');
    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth);
  },
};
