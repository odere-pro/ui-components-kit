import { barChart } from '@odere-pro/core';
import { expect } from 'storybook/test';
import BarChart from './BarChart.astro';
import { firstOf } from '@odere-pro/test-kit/computed.ts';
import { colourOf, contrastOn, printOn } from '@odere-pro/test-kit/colour.ts';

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

const chart =
  (ground = '--ui-color-page') =>
  async ({ canvasElement }: Play) => {
    const root = canvasElement;
    const on = colourOf(root, ground);
    const svg = firstOf<SVGSVGElement>(root, 'svg');
    await expect(svg).toHaveAttribute('aria-hidden', 'true');
    await expect(svg.hasAttribute('role')).toBe(false);
    for (const bar of parts(root, 'bar')) {
      const fill = getComputedStyle(bar).fill;
      await expect(fill).toBe(colourOf(root, '--ui-color-chart-context'));
      await expect(contrastOn(fill, on)).toBeGreaterThanOrEqual(3);
    }
    const measured = getComputedStyle(firstOf(root, '[data-part="measured"]')).fill;
    await expect(measured).toBe(colourOf(root, '--ui-color-seal'));
    await expect(contrastOn(measured, on)).toBeGreaterThanOrEqual(3);
    const target = getComputedStyle(firstOf(root, '[data-part="target"]'));
    await expect(target.getPropertyValue('stroke')).toBe(colourOf(root, '--ui-color-text'));
    await expect(target.strokeDasharray).toBe('5px, 3px');
    await expect(target.getPropertyValue('stroke-width')).toBe('1px');
    const axis = getComputedStyle(firstOf(root, '[data-part="axis"]')).getPropertyValue('stroke');
    await expect(axis).toBe(colourOf(root, '--ui-color-subtle'));
    await expect(contrastOn(axis, on)).toBeGreaterThanOrEqual(3);
    const columns = [...parts(root, 'bar'), ...parts(root, 'measured')];
    for (const [i, number] of parts(root, 'number').entries()) {
      const style = getComputedStyle(number);
      await expect(style.fontSize).toBe('13px');
      await expect(style.fontVariantNumeric).toBe('tabular-nums');
      await expect(style.color).toBe(colourOf(root, '--ui-color-text'));
      await expect(contrastOn(style.color, on)).toBeGreaterThanOrEqual(4.5);
      await expect(Math.abs(centre(number) - centre(columns[i] as Element))).toBeLessThan(1);
    }
    const labels = parts(root, 'label');
    await expect(labels).toHaveLength(columns.length);
    const split = labels.flatMap(splitWords).filter((word) => word !== 'measured');
    await expect(split).toEqual([]);
    for (const [i, label] of labels.entries()) {
      const style = getComputedStyle(label);
      await expect(style.color).toBe(colourOf(root, '--ui-color-muted'));
      await expect(contrastOn(style.color, on)).toBeGreaterThanOrEqual(4.5);
      await expect(Math.abs(centre(label) - centre(columns[i] as Element))).toBeLessThan(1);
    }
    const plot = firstOf(root, '[data-part="plot"]').getBoundingClientRect();
    const legend = firstOf(root, '.ui-legend').getBoundingClientRect();
    await expect(Math.round(legend.top - plot.bottom)).toBe(13);
    const row = firstOf(root, '[data-part="labels"]').getBoundingClientRect();
    await expect(Math.round(row.top - svg.getBoundingClientRect().bottom)).toBe(5);
    const numbers = firstOf(root, '[data-part="numbers"]').getBoundingClientRect();
    await expect(Math.round(svg.getBoundingClientRect().top - numbers.bottom)).toBe(5);
    const size = svg.getBoundingClientRect();
    await expect(size.width / size.height).toBeCloseTo(1.618, 1);
    const table = firstOf<HTMLTableElement>(root, 'table');
    await expect(table.rows).toHaveLength(columns.length + 1);
  };

export default { title: 'Components/BarChart', component: BarChart };

export const Default = { args: fixtures.default, play: chart() };

export const OverTarget = { args: fixtures.overTarget, play: chart() };

const narrow = async (play: Play) => {
  play.canvasElement.style.inlineSize = '320px';
  await chart()(play);
  const root = firstOf<HTMLElement>(play.canvasElement, '.ui-bar-chart');
  await expect(root.scrollWidth).toBeLessThanOrEqual(320);
  await expect(firstOf(root, 'svg').getBoundingClientRect().width).toBeLessThanOrEqual(320);
  const label = firstOf(root, '[data-part="label"]').getBoundingClientRect();
  await expect(label.height).toBeGreaterThan(21);
};

export const Long = { args: fixtures.long, play: narrow };

export const One = {
  args: { ...fixtures.default, steps: [{ label: 'Fetch', value: 0 }] },
  play: async (play: Play) => {
    await chart()(play);
    const bar = firstOf(play.canvasElement, '[data-part="bar"]').getBoundingClientRect();
    await expect(Math.round(bar.height)).toBe(3);
    await expect(firstOf(play.canvasElement, '[data-part="number"]')).toHaveTextContent('0 s');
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
