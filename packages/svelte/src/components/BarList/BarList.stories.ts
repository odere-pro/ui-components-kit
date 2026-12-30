import { barList } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, within } from 'storybook/test';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { colourOf, contrastOn } from '@odere-pro/ui-components-kit-test-kit/colour.ts';
import BarList from './BarList.svelte';

type Play = { canvasElement: HTMLElement };

const { fixtures } = barList;
const box = (element: Element) => element.getBoundingClientRect();
const all = (root: Element, name: string) => [
  ...root.querySelectorAll<HTMLElement>(`[data-part="${name}"]`),
];
const rowAt = (root: Element, i: number): HTMLElement => {
  const row = all(root, 'row')[i];
  if (row === undefined) throw new Error(`no row ${i}`);
  return row;
};
const barOf = (row: Element) => row.querySelector('[data-part="bar"]');
const filled = (row: Element) =>
  firstOf<SVGRectElement>(row, '[data-part="bar"] > rect:last-child');

const spoken = (row: Element) =>
  [...row.children]
    .filter((part) => part.getAttribute('aria-hidden') !== 'true')
    .map((part) => part.textContent.trim());

const share = (row: Element) => Math.round((box(filled(row)).width / box(barOf(row)!).width) * 100);

const fillIs = async (root: HTMLElement, row: Element, token: string) => {
  const { fill } = getComputedStyle(filled(row));
  await expect(fill).toBe(colourOf(root, token));
  await expect(contrastOn(fill, colourOf(root, '--ui-color-page'))).toBeGreaterThanOrEqual(3);
};

const inColumns = async (root: HTMLElement) => {
  root.style.inlineSize = '640px';
  const bars = all(root, 'bar').map(box);
  await expect(new Set(bars.map(({ left }) => Math.round(left))).size).toBe(1);
  await expect(new Set(bars.map(({ width }) => Math.round(width))).size).toBe(1);
  await expect(
    new Set(all(root, 'number').map((number) => Math.round(box(number).right))).size,
  ).toBe(1);
  for (const row of all(root, 'row')) await expect(box(row).height).toBe(34);
  for (const bar of bars) await expect(bar.height).toBe(8);
};

export default {
  title: 'Compositions/Data/BarList',
  id: 'components-barlist',
  component: BarList,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement: root }: Play) => {
    await inColumns(root);
    const list = within(root).getByRole('list', { name: 'Orders for each store' });
    await expect(within(list).getAllByRole('listitem')).toHaveLength(5);
    await expect(all(root, 'row').map(share)).toEqual([100, 66, 49, 25, 3]);
    await fillIs(root, rowAt(root, 0), '--ui-color-chart-context');
    for (const link of within(list).getAllByRole('link')) {
      await expect(box(link).height).toBeGreaterThanOrEqual(24);
      await userEvent.tab();
      await expect(link).toHaveFocus();
    }
    (document.activeElement as HTMLElement).blur();
  },
};

export const TitleHidden = {
  args: fixtures.titleHidden,
  play: async ({ canvasElement: root }: Play) => {
    await expect(box(firstOf(root, '[data-part="title"]')).width).toBe(1);
    const list = within(root).getByRole('list', { name: 'Orders for each store' });
    await expect(box(list).top).toBe(box(firstOf(root, '.ui-bar-list')).top);
  },
};

export const Limits = {
  args: fixtures.limits,
  play: async ({ canvasElement: root }: Play) => {
    await inColumns(root);
    await expect(all(root, 'row').map(spoken)).toEqual([
      ['Stockholm', '820 of 1,000'],
      ['Uppsala', '600 of 600'],
      ['Malmö', '1,040 of 1,000', 'Over by 40'],
      ['Lund', '75, no limit'],
    ]);
    await expect([0, 1, 2].map((i) => share(rowAt(root, i)))).toEqual([82, 100, 100]);
    await expect(barOf(rowAt(root, 3))).toBeNull();
    for (const i of [0, 1, 2]) await fillIs(root, rowAt(root, i), '--ui-color-text');
    const track = firstOf(rowAt(root, 0), '[data-part="bar"] > rect');
    await expect(getComputedStyle(track).fill).toBe(colourOf(root, '--ui-color-chart-context'));
    const over = rowAt(root, 2);
    const note = box(firstOf(over, '.ui-badge'));
    await expect(note.left - box(firstOf(over, '[data-part="number"]')).right).toBeCloseTo(8, 0);
  },
};

export const Marked = {
  args: fixtures.marked,
  play: async ({ canvasElement: root }: Play) => {
    await inColumns(root);
    await fillIs(root, rowAt(root, 1), '--ui-color-seal');
    await fillIs(root, rowAt(root, 2), '--ui-color-chart-context');
    const weights = all(root, 'number').map((number) => getComputedStyle(number).fontWeight);
    await expect(weights).toEqual(['400', '500', '400', '400', '400']);
  },
};

const totalOf = (root: Element) => firstOf<HTMLElement>(root, '[data-total]');

export const Total = {
  tags: ['visual-narrow'],
  args: fixtures.total,
  play: async ({ canvasElement: root }: Play) => {
    await inColumns(root);
    const total = totalOf(root);
    await expect(all(root, 'row').at(-1)).toBe(total);
    await expect(spoken(total)).toEqual(['All stores', '3,015']);
    await expect(barOf(total)).toBeNull();
    for (const part of total.children) await expect(getComputedStyle(part).fontWeight).toBe('500');
    root.style.removeProperty('inline-size');
  },
};

export const Compact = {
  tags: ['visual-narrow'],
  args: fixtures.compact,
  play: async ({ canvasElement: root }: Play) => {
    await inColumns(root);
    root.style.inlineSize = '320px';
    for (const row of all(root, 'row').slice(0, -1)) {
      await expect(box(row).height).toBe(34);
      await expect(box(barOf(row)!).height).toBe(5);
      await expect(getComputedStyle(row).fontSize).toBe('13px');
    }
    await expect(box(totalOf(root)).height).toBe(34);
    await expect(root.scrollWidth).toBeLessThanOrEqual(320);
    root.style.removeProperty('inline-size');
  },
};

export const Edges = {
  args: fixtures.edges,
  play: async ({ canvasElement: root }: Play) => {
    await inColumns(root);
    await expect(box(filled(rowAt(root, 0))).width).toBe(3);
    await expect(barOf(rowAt(root, 1))).toBeNull();
    await expect(share(rowAt(root, 2))).toBe(100);
  },
};

export const Long = {
  args: fixtures.long,
  play: async ({ canvasElement: root }: Play) => {
    root.style.inlineSize = '560px';
    for (const row of all(root, 'row')) {
      await expect(box(barOf(row)!).top - box(row).top).toBe(13);
      await expect(box(firstOf(row, '[data-part="name"]')).top - box(row).top).toBe(4);
    }
    root.style.inlineSize = '320px';
    await expect(root.scrollWidth).toBeLessThanOrEqual(320);
    for (const row of all(root, 'row')) {
      const bar = box(barOf(row)!);
      const name = box(firstOf(row, '[data-part="name"]'));
      await expect(bar.width).toBeCloseTo(box(row).width, 0);
      await expect(bar.top - name.bottom).toBeCloseTo(5, 0);
      const note = row.querySelector('.ui-badge');
      if (note) await expect(box(note).top).toBeGreaterThan(bar.bottom);
    }
  },
};
