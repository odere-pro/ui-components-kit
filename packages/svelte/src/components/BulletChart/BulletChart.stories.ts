import { bulletChart } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import BulletChart from './BulletChart.svelte';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { colourOf, contrastOn, printOn } from '@odere-pro/ui-components-kit-test-kit/colour.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = bulletChart.fixtures;

const parts = (root: HTMLElement, name: string): Element[] => [
  ...root.querySelectorAll(`[data-part="${name}"]`),
];

const box = (element: Element | undefined): DOMRect =>
  element?.getBoundingClientRect() ?? new DOMRect();

const chartOn =
  (ground: string) =>
  async ({ canvasElement }: Play) => {
    const root = canvasElement;
    const on = colourOf(root, ground);
    const svgs = [...root.querySelectorAll('svg')];
    const labels = parts(root, 'label');
    const numbers = parts(root, 'number');
    await expect(labels).toHaveLength(svgs.length);
    for (const [i, svg] of svgs.entries()) {
      await expect(svg).toHaveAttribute('aria-hidden', 'true');
      await expect(Math.round(box(svg).height)).toBe(34);
      const label = getComputedStyle(labels[i] as Element);
      await expect(label.color).toBe(colourOf(root, '--ui-color-muted'));
      await expect(contrastOn(label.color, on)).toBeGreaterThanOrEqual(4.5);
      await expect(label.fontSize).toBe('13px');
      const firstLine = box(labels[i]).top + Number.parseFloat(label.paddingTop) + 21 / 2;
      await expect(Math.abs(firstLine - (box(svg).top + 17))).toBeLessThan(1);
      const number = getComputedStyle(numbers[i] as Element);
      await expect(number.fontVariantNumeric).toBe('tabular-nums');
      await expect(contrastOn(number.color, on)).toBeGreaterThanOrEqual(4.5);
      const start = box(numbers[i]).left + Number.parseFloat(number.paddingLeft);
      await expect(Math.round(start - box(svg).right)).toBe(5);
    }
    for (const bar of parts(root, 'bar')) {
      const fill = getComputedStyle(bar).fill;
      const token = bar.hasAttribute('data-marked')
        ? '--ui-color-seal'
        : '--ui-color-chart-context';
      await expect(fill).toBe(colourOf(root, token));
      await expect(contrastOn(fill, on)).toBeGreaterThanOrEqual(3);
    }
    for (const target of parts(root, 'target')) {
      const style = getComputedStyle(target);
      await expect(style.getPropertyValue('stroke')).toBe(colourOf(root, '--ui-color-text'));
      await expect(style.strokeDasharray).toBe('5px, 3px');
    }
    for (const axis of parts(root, 'axis')) {
      const paint = getComputedStyle(axis).getPropertyValue('stroke');
      await expect(contrastOn(paint, on)).toBeGreaterThanOrEqual(3);
    }
    const rows = box(firstOf(root, '[data-part="rows"]'));
    await expect(Math.round(box(firstOf(root, '.ui-legend')).top - rows.bottom)).toBe(13);
    const table = firstOf<HTMLTableElement>(root, 'table');
    await expect(table.rows).toHaveLength(svgs.length + 1);
  };

const chart = chartOn('--ui-color-page');

export default {
  title: 'Compositions/Data/BulletChart',
  id: 'components-bulletchart',
  component: BulletChart,
};

export const Default = { args: fixtures.default, play: chart };

export const OverTarget = { args: fixtures.overTarget, play: chart };

const narrow = async (play: Play) => {
  play.canvasElement.style.inlineSize = '320px';
  await chart(play);
  const root = firstOf<HTMLElement>(play.canvasElement, '.ui-bullet-chart');
  await expect(root.scrollWidth).toBeLessThanOrEqual(320);
  const label = box(firstOf(root, '[data-part="label"]'));
  await expect(label.height).toBeGreaterThan(34);
  for (const svg of root.querySelectorAll('svg'))
    await expect(box(svg).width).toBeGreaterThanOrEqual(box(root).width * 0.4);
};

export const Long = { args: fixtures.long, play: narrow };

export const Marked = {
  args: fixtures.marked,
  play: async (play: Play) => {
    await chart(play);
    await expect(play.canvasElement.querySelectorAll('[data-marked]')).toHaveLength(1);
    await expect(parts(play.canvasElement, 'number')[1]).toHaveTextContent('48 requests Watch');
  },
};

export const LongMarked = {
  args: {
    ...fixtures.long,
    marked: 7,
    texts: { ...fixtures.long?.texts, marked: 'Watch this row before the next release' },
  },
  play: narrow,
};

export const Surface = {
  args: fixtures.marked,
  play: async (play: Play) => {
    play.canvasElement.style.background = 'var(--ui-color-surface)';
    await chartOn('--ui-color-surface')(play);
  },
};

export const Print = {
  args: fixtures.marked,
  play: async (play: Play) => {
    printOn(play.canvasElement);
    await chart(play);
  },
};
