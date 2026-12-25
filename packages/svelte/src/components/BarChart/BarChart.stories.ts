import { barChart } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import BarChart from './BarChart.svelte';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { colourOf, contrastOn, printOn } from '@odere-pro/ui-components-kit-test-kit/colour.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = barChart.fixtures;

const parts = (root: HTMLElement, name: string): Element[] => [
  ...root.querySelectorAll(`[data-part="${name}"]`),
];

const splitWords = (element: Element): string[] => {
  const node = element.firstChild as Text;
  return [...node.data.matchAll(/\S+/g)].flatMap((match) => {
    const range = document.createRange();
    range.setStart(node, match.index);
    range.setEnd(node, match.index + match[0].length);
    const lines = new Set([...range.getClientRects()].map((rect) => rect.top));
    return lines.size > 1 ? [match[0]] : [];
  });
};

const centre = (element: Element): number => {
  const rect = element.getBoundingClientRect();
  return rect.left + rect.width / 2;
};

const box = (element: Element) => element.getBoundingClientRect();

const marks = async (root: HTMLElement, ground: string) => {
  const on = colourOf(root, ground);
  const bars = parts(root, 'bar');
  await expect(bars.filter((bar) => bar.hasAttribute('data-marked'))).toHaveLength(1);
  for (const bar of bars) {
    const { fill } = getComputedStyle(bar);
    const token = bar.hasAttribute('data-marked') ? '--ui-color-seal' : '--ui-color-chart-context';
    await expect(fill).toBe(colourOf(root, token));
    await expect(contrastOn(fill, on)).toBeGreaterThanOrEqual(3);
  }
  const axis = getComputedStyle(firstOf(root, '[data-part="plot"]'));
  await expect(axis.borderBottomWidth).toBe('1px');
  await expect(axis.borderBottomColor).toBe(colourOf(root, '--ui-color-subtle'));
  await expect(contrastOn(axis.borderBottomColor, on)).toBeGreaterThanOrEqual(3);
};

const columns = async (root: HTMLElement) => {
  const plot = box(firstOf(root, '[data-part="plot"]'));
  await expect(plot.width / (plot.height - 1)).toBeCloseTo(1.618, 2);
  const bars = parts(root, 'bar').map(box);
  await expect(bars[0]?.left).toBeCloseTo(plot.left, 0);
  await expect(bars.at(-1)?.right).toBeCloseTo(plot.right, 0);
  for (const [i, bar] of bars.entries()) {
    await expect(bar.bottom).toBeCloseTo(plot.bottom - 1, 0);
    const next = bars[i + 1];
    if (next) await expect(next.left - bar.right).toBeCloseTo(8, 0);
  }
  const row = box(firstOf(root, '[data-part="labels"]'));
  await expect(Math.round(row.top - plot.bottom)).toBe(5);
  await expect(firstOf<HTMLTableElement>(root, 'table').rows).toHaveLength(bars.length + 1);
};

const words = async (root: HTMLElement, ground: string) => {
  const on = colourOf(root, ground);
  const bars = parts(root, 'bar');
  const labels = parts(root, 'label');
  await expect(labels).toHaveLength(bars.length);
  const split = labels.flatMap(splitWords).filter((word) => word !== 'measured');
  await expect(split).toEqual([]);
  for (const [i, label] of labels.entries()) {
    const style = getComputedStyle(label);
    await expect(style.color).toBe(colourOf(root, '--ui-color-muted'));
    await expect(contrastOn(style.color, on)).toBeGreaterThanOrEqual(4.5);
    await expect(style.paddingInline).toBe('0px');
    await expect(Math.abs(centre(label) - centre(bars[i] as Element))).toBeLessThan(1);
  }
  await expect(parts(root, 'number')).toHaveLength(1);
  const number = firstOf(root, '[data-part="number"]');
  const style = getComputedStyle(number);
  await expect(style.fontSize).toBe('13px');
  await expect(style.fontVariantNumeric).toBe('tabular-nums');
  await expect(style.color).toBe(colourOf(root, '--ui-color-text'));
  await expect(contrastOn(style.color, on)).toBeGreaterThanOrEqual(4.5);
  await expect(Math.abs(centre(number) - centre(firstOf(root, '[data-marked]')))).toBeLessThan(1);
};

const target = async (root: HTMLElement) => {
  const line = firstOf(root, '[data-part="target"]');
  const style = getComputedStyle(line);
  await expect(style.getPropertyValue('stroke')).toBe(colourOf(root, '--ui-color-text'));
  await expect(style.strokeDasharray).toBe('5px, 3px');
  await expect(style.getPropertyValue('stroke-width')).toBe('1px');
  const number = box(firstOf(root, '[data-part="number"]'));
  const { top } = box(line);
  await expect(top <= number.top || top >= number.bottom).toBe(true);
  const labels = box(firstOf(root, '[data-part="labels"]'));
  await expect(Math.round(box(firstOf(root, '.ui-legend')).top - labels.bottom)).toBe(13);
};

const overBar = (root: HTMLElement) =>
  box(firstOf(root, '[data-marked]')).top - box(firstOf(root, '[data-part="number"]')).bottom;

const overLine = (root: HTMLElement) =>
  box(firstOf(root, '[data-part="target"]')).top -
  box(firstOf(root, '[data-part="number"]')).bottom;

const values =
  (ground = '--ui-color-page') =>
  async ({ canvasElement: root }: Play) => {
    await marks(root, ground);
    await columns(root);
    await words(root, ground);
  };

const chart =
  (ground = '--ui-color-page') =>
  async (play: Play) => {
    await values(ground)(play);
    await target(play.canvasElement);
  };

export default {
  title: 'Compositions/Data/BarChart',
  id: 'components-barchart',
  component: BarChart,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    await chart()(play);
    await expect(overBar(play.canvasElement)).toBeCloseTo(5, 0);
  },
};

export const OverTarget = { args: fixtures.overTarget, play: chart() };

const narrow = async (play: Play) => {
  play.canvasElement.style.inlineSize = '320px';
  await chart()(play);
  const root = firstOf<HTMLElement>(play.canvasElement, '.ui-bar-chart');
  await expect(root.scrollWidth).toBeLessThanOrEqual(320);
  await expect(overLine(root)).toBeCloseTo(5, 0);
  const label = firstOf(root, '[data-part="label"]').getBoundingClientRect();
  await expect(label.height).toBeGreaterThan(21);
};

export const Long = { args: fixtures.long, play: narrow };

export const Marked = {
  args: fixtures.marked,
  play: async (play: Play) => {
    const root = play.canvasElement;
    await values()(play);
    await expect(overBar(root)).toBeCloseTo(5, 0);
    await expect(firstOf(root, '[data-part="number"]')).toHaveTextContent('64 peak');
    await expect(root.querySelector('.ui-legend, [data-part="target"]')).toBeNull();
  },
};

export const MarkedWithTarget = {
  args: {
    ...fixtures.marked,
    target: 66,
    unit: 'runs',
    texts: { ...fixtures.marked?.texts, target: 'Limit', measuredKey: 'Friday, the peak' },
  },
  play: async (play: Play) => {
    await chart()(play);
    await expect(overLine(play.canvasElement)).toBeCloseTo(5, 0);
  },
};

const numberFits = async ({ canvasElement }: Play) => {
  canvasElement.style.inlineSize = '320px';
  const plot = box(firstOf(canvasElement, '[data-part="plot"]'));
  const number = box(firstOf(canvasElement, '[data-part="number"]'));
  await expect(number.height).toBe(21);
  await expect(number.top).toBeGreaterThanOrEqual(plot.top);
  await expect(number.left).toBeGreaterThanOrEqual(plot.left - 1);
  await expect(number.right).toBeLessThanOrEqual(plot.right + 1);
};

const peakAt = (marked: number) => ({
  ...fixtures.marked,
  marked,
  steps: (fixtures.marked?.steps ?? []).map((step, i) => ({
    ...step,
    value: i === marked ? 640 : 90,
  })),
  texts: { ...fixtures.marked?.texts, marked: 'peak' },
});

export const NumberAtStart = { args: peakAt(0), play: numberFits };

export const NumberInMiddle = { args: peakAt(3), play: numberFits };

export const NumberAtEnd = { args: peakAt(6), play: numberFits };

export const One = {
  args: { ...fixtures.default, steps: [{ label: 'Fetch', value: 0 }] },
  play: async (play: Play) => {
    await chart()(play);
    const bar = firstOf(play.canvasElement, '[data-part="bar"]').getBoundingClientRect();
    await expect(Math.round(bar.height)).toBe(3);
  },
};

export const Surface = {
  args: fixtures.default,
  play: async (play: Play) => {
    play.canvasElement.style.background = 'var(--ui-color-surface)';
    await chart('--ui-color-surface')(play);
  },
};

export const Print = {
  args: fixtures.long,
  play: async (play: Play) => {
    printOn(play.canvasElement);
    await narrow(play);
  },
};
