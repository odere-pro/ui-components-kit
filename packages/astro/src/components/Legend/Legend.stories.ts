import { legend } from '@odere-pro/core';
import { expect } from 'storybook/test';
import Legend from './Legend.astro';
import { channelsOf, contrastOf, firstOf } from '../../test/computed.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = legend.fixtures;

const fills: Record<string, string> = {
  s1: '--ui-color-series-1',
  s2: '--ui-color-series-2',
  s3: '--ui-color-series-3',
  s4: '--ui-color-series-4',
  s5: '--ui-color-series-5',
  s6: '--ui-color-series-6',
  context: '--ui-color-chart-context',
  measured: '--ui-color-seal',
};

const colourOf = (root: HTMLElement, name: string): string => {
  const probe = document.createElement('i');
  probe.style.color = `var(${name})`;
  root.append(probe);
  const colour = getComputedStyle(probe).color;
  probe.remove();
  return colour;
};

const alphaOf = (colour: string): number => Number(/,\s*([\d.]+)\)$/.exec(colour)?.[1] ?? 1);

const solid = (colour: string, ground: string): number[] => {
  const alpha = colour.startsWith('rgba') ? alphaOf(colour) : 1;
  const top = channelsOf(colour);
  return channelsOf(ground).map((value, i) => (top[i] ?? 0) * alpha + value * (1 - alpha));
};

const marks = (root: HTMLElement) => [...root.querySelectorAll<HTMLElement>('[data-key]')];

const keys = async ({ canvasElement }: Play) => {
  const list = firstOf<HTMLUListElement>(canvasElement, 'ul');
  const style = getComputedStyle(list);
  await expect(style.color).toBe(colourOf(canvasElement, '--ui-color-muted'));
  await expect(style.fontSize).toBe('13px');
  await expect(style.lineHeight).toBe('21px');
  await expect(style.fontWeight).toBe('400');
  await expect(style.fontFamily).toMatch(/^Geist\b/);
  await expect(style.listStyleType).toBe('none');
  await expect(style.columnGap).toBe('8px');
  await expect(style.rowGap).toBe('8px');
  const page = colourOf(canvasElement, '--ui-color-page');
  await expect(contrastOf(solid(style.color, page), channelsOf(page))).toBeGreaterThanOrEqual(4.5);
  for (const mark of marks(canvasElement)) {
    const key = mark.dataset.key ?? '';
    const box = getComputedStyle(mark);
    await expect(mark).toHaveAttribute('aria-hidden', 'true');
    await expect(box.inlineSize).toBe('8px');
    await expect(box.borderTopLeftRadius).toBe('0px');
    await expect(mark.parentElement?.style.length ?? 0).toBe(0);
    if (key === 'target') {
      await expect(box.borderTopStyle).toBe('dashed');
      await expect(box.borderTopWidth).toBe('1px');
      await expect(box.borderTopColor).toBe(colourOf(canvasElement, '--ui-color-text'));
      const ink = solid(box.borderTopColor, page);
      await expect(contrastOf(ink, channelsOf(page))).toBeGreaterThanOrEqual(3);
    } else {
      await expect(box.blockSize).toBe('8px');
      await expect(box.backgroundColor).toBe(colourOf(canvasElement, fills[key] ?? ''));
      const fill = solid(box.backgroundColor, page);
      await expect(contrastOf(fill, channelsOf(page))).toBeGreaterThanOrEqual(3);
    }
    const gap = mark.nextElementSibling?.getBoundingClientRect().left ?? 0;
    await expect(Math.round(gap - mark.getBoundingClientRect().right)).toBe(5);
  }
};

export default {
  title: 'Components/Legend',
  component: Legend,
};

export const Default = { args: fixtures.default, play: keys };

export const Series = { args: fixtures.series, play: keys };

export const Target = { args: fixtures.target, play: keys };

const reflow = async (play: Play) => {
  play.canvasElement.style.inlineSize = '320px';
  await keys(play);
  const list = firstOf<HTMLUListElement>(play.canvasElement, 'ul');
  await expect(list.scrollWidth).toBeLessThanOrEqual(320);
  const tops = new Set(marks(play.canvasElement).map((m) => m.getBoundingClientRect().top));
  await expect(tops.size).toBeGreaterThan(1);
};

export const Long = { args: fixtures.long, play: reflow };

export const Print = {
  args: fixtures.long,
  play: async (play: Play) => {
    play.canvasElement.dataset.mode = 'print';
    play.canvasElement.style.background = 'var(--ui-color-page)';
    await reflow(play);
    const first = firstOf<HTMLElement>(play.canvasElement, '[data-key="s1"]');
    await expect(getComputedStyle(first).backgroundColor).toBe('rgb(51, 34, 136)');
  },
};
