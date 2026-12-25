import { lineChart } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import { colourOf, contrastOn, printOn } from '@odere-pro/ui-components-kit-test-kit/colour.ts';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { gapBetween } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import LineChart from './LineChart.svelte';

type Play = { canvasElement: HTMLElement };

const fixtures = lineChart.fixtures;
const part = (root: HTMLElement, name: string) =>
  firstOf<HTMLElement>(root, `.ui-line-chart [data-part="${name}"]`);
const parts = (root: HTMLElement, name: string) => [
  ...root.querySelectorAll(`.ui-line-chart [data-part="${name}"]`),
];
const box = (element: Element) => element.getBoundingClientRect();
const middle = (element: Element) => box(element).top + box(element).height / 2;

const marks = async (root: HTMLElement, ground: string) => {
  const on = colourOf(root, ground);
  const line = getComputedStyle(part(root, 'line'));
  await expect(line.getPropertyValue('stroke')).toBe(colourOf(root, '--ui-color-text'));
  await expect(line.getPropertyValue('stroke-width')).toBe('1px');
  await expect(line.fill).toBe('none');
  const dot = part(root, 'dot');
  await expect(getComputedStyle(dot).fill).toBe(colourOf(root, '--ui-color-seal'));
  await expect(contrastOn(getComputedStyle(dot).fill, on)).toBeGreaterThanOrEqual(3);
  await expect(box(dot).width).toBeCloseTo(8, 1);
  await expect(box(dot).height).toBeCloseTo(8, 1);
  await expect(box(dot).right).toBeCloseTo(box(part(root, 'plot')).right, 0);
  for (const guide of parts(root, 'guide'))
    await expect(getComputedStyle(guide).getPropertyValue('stroke')).toBe(
      colourOf(root, '--ui-color-line'),
    );
};

const places = async (root: HTMLElement) => {
  const plot = box(part(root, 'plot'));
  await expect(plot.width / plot.height).toBeCloseTo(1.618, 2);
  const guides = parts(root, 'guide');
  const numbers = parts(root, 'guide-number');
  await expect(numbers).toHaveLength(guides.length);
  for (const [i, number] of numbers.entries()) {
    const guide = guides[i] as Element;
    await expect(Math.abs(middle(number) - box(guide).top)).toBeLessThan(1);
    await expect(box(guide).left - box(number).right).toBeCloseTo(8, 0);
  }
  await expect(gapBetween(part(root, 'title'), part(root, 'plot'))).toBe(13);
  const ends = part(root, 'ends');
  await expect(gapBetween(part(root, 'plot'), ends)).toBe(5);
  await expect(box(ends).left).toBeCloseTo(box(guides[0] as Element).left, 0);
  const line = box(part(root, 'line'));
  await expect(line.left).toBeCloseTo(box(guides[0] as Element).left, 0);
  await expect(line.right).toBeCloseTo(middleX(part(root, 'dot')), 0);
};

const middleX = (element: Element) => box(element).left + box(element).width / 2;

const freeNumber = async (root: HTMLElement) => {
  const [number, dot] = [box(part(root, 'number')), box(part(root, 'dot'))];
  await expect(number.bottom <= dot.top || number.top >= dot.bottom).toBe(true);
  const path = part(root, 'line') as unknown as SVGPathElement;
  const matrix = path.getScreenCTM() as DOMMatrix;
  const length = path.getTotalLength();
  const lastThird = box(path).left + (box(path).width * 2) / 3;
  let nearest = Infinity;
  for (let i = 0; i <= 200; i += 1) {
    const { x, y } = path.getPointAtLength((length * i) / 200).matrixTransform(matrix);
    const inside =
      x > number.left && x < number.right && y > number.top + 3 && y < number.bottom - 3;
    await expect(inside).toBe(false);
    if (x >= lastThird) nearest = Math.min(nearest, Math.max(number.top - y, y - number.bottom));
  }
  await expect(nearest).toBeGreaterThan(3);
  await expect(nearest).toBeLessThan(13);
};

const words = async (root: HTMLElement, ground: string) => {
  const on = colourOf(root, ground);
  for (const [name, token] of [
    ['title', '--ui-color-muted'],
    ['guide-number', '--ui-color-muted'],
    ['number', '--ui-color-text'],
    ['ends', '--ui-color-muted'],
  ] as const) {
    const style = getComputedStyle(part(root, name));
    await expect(style.color).toBe(colourOf(root, token));
    await expect(contrastOn(style.color, on)).toBeGreaterThanOrEqual(4.5);
    await expect(style.fontSize).toBe('13px');
  }
  await expect(getComputedStyle(part(root, 'number')).fontVariantNumeric).toBe('tabular-nums');
};

const chart =
  (ground = '--ui-color-page') =>
  async ({ canvasElement: root }: Play) => {
    await marks(root, ground);
    await places(root);
    await freeNumber(root);
    await words(root, ground);
  };

export default {
  title: 'Compositions/Data/LineChart',
  id: 'components-linechart',
  component: LineChart,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    await chart()(play);
    const { canvasElement: root } = play;
    await expect(part(root, 'number')).toHaveTextContent('34 today');
    await expect(box(part(root, 'number')).bottom).toBeLessThan(box(part(root, 'dot')).top);
    await expect(firstOf(root, 'table')).toHaveAccessibleName('Median latency, ms');
  },
};

export const Down = {
  args: fixtures.down,
  play: async (play: Play) => {
    await chart()(play);
    const { canvasElement: root } = play;
    await expect(box(part(root, 'number')).top).toBeGreaterThan(box(part(root, 'dot')).bottom);
  },
};

export const SameValues = {
  args: fixtures.sameValues,
  play: async (play: Play) => {
    await chart()(play);
    await expect(box(part(play.canvasElement, 'line')).height).toBeLessThanOrEqual(1);
  },
};

export const TwoPoints = { args: fixtures.twoPoints, play: chart() };

const under0 = [-12, -30, -5, 8, -18, 4];

export const Under0 = {
  args: {
    ...fixtures.default,
    title: 'Change of the open orders',
    unit: 'orders',
    points: under0.map((value, i) => ({ label: `Week ${i + 1}`, value })),
  },
  play: chart(),
};

const zigzag = [20, 20, 20, 20, -10, 30, 20];

export const Zigzag = {
  args: {
    ...fixtures.default,
    points: zigzag.map((value, i) => ({ label: `Day ${i + 1}`, value })),
  },
  play: async (play: Play) => {
    await chart()(play);
    play.canvasElement.style.inlineSize = '768px';
    await chart()(play);
  },
};

export const Narrow = {
  args: {
    ...fixtures.down,
    title: 'Median latency of the longest step of the weekly report, ms',
    points: (fixtures.down?.points ?? []).map(({ label, value }) => ({
      label: `${label}, 14:02 in the afternoon`,
      value: value * 1000,
    })),
  },
  play: async (play: Play) => {
    const { canvasElement: root } = play;
    root.style.inlineSize = '320px';
    await expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
    const right = box(root).right + 0.5;
    for (const element of root.querySelectorAll('.ui-line-chart > :not([data-part="data"]) *'))
      await expect(box(element).right).toBeLessThanOrEqual(right);
    await chart()(play);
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
  args: fixtures.default,
  play: async (play: Play) => {
    printOn(play.canvasElement);
    await chart()(play);
  },
};
