import { progress, progressBar } from '@odere-pro/core';
import { expect } from 'storybook/test';
import ProgressBar from './ProgressBar.astro';
import {
  channelsOf,
  contrastOf,
  firstOf,
  ruleOf,
  tokenOf,
  tokenRgb,
} from '@odere-pro/test-kit/computed.ts';
import { scrollToShare } from '@odere-pro/test-kit/nav-page.ts';

type Play = { canvasElement: HTMLElement };

const over = (rgba: string, ground: number[]): number[] => {
  const [r = 0, g = 0, b = 0, alpha = 1] = (rgba.match(/[\d.]+/g) ?? []).map(Number);
  return [r, g, b].map((value, index) => alpha * value + (1 - alpha) * (ground[index] ?? 0));
};

const fixtures = progressBar.fixtures;
const bar = (root: HTMLElement) => firstOf<HTMLProgressElement>(root, 'progress');
const valueText = (root: HTMLElement) => firstOf<HTMLElement>(root, '[data-ui-progress-text]');

const look = async ({ canvasElement }: Play) => {
  const label = firstOf<HTMLLabelElement>(canvasElement, 'label');
  const labelStyle = getComputedStyle(label);
  await expect(labelStyle.fontSize).toBe('13px');
  await expect(labelStyle.lineHeight).toBe('21px');
  await expect(labelStyle.color).toBe(tokenRgb('--ui-color-muted'));
  const track = bar(canvasElement).getBoundingClientRect();
  await expect(track.height).toBe(5);
  await expect(track.top - label.getBoundingClientRect().bottom).toBe(8);
  const out = valueText(canvasElement);
  await expect(out.getBoundingClientRect().left - track.right).toBe(8);
  const outStyle = getComputedStyle(out);
  await expect(outStyle.fontSize).toBe('13px');
  await expect(outStyle.color).toBe(tokenRgb('--ui-color-text'));
  await expect(outStyle.fontVariantNumeric).toBe('tabular-nums');
  await expect(out).toHaveAttribute('aria-hidden', 'true');
  const barStyle = getComputedStyle(bar(canvasElement));
  await expect(barStyle.borderTopLeftRadius).toBe('0px');
  await expect(barStyle.backgroundColor).toBe(tokenOf('--ui-color-chart-context'));
  await expect(ruleOf('.ui-progress-bar > progress::-webkit-progress-bar').backgroundColor).toBe(
    'transparent',
  );
  await expect(ruleOf('.ui-progress-bar > progress::-webkit-progress-value').background).toBe(
    'var(--ui-color-text)',
  );
  const fill = channelsOf(tokenRgb('--ui-color-text'));
  const page = channelsOf(tokenRgb('--ui-color-page'));
  const ground = over(tokenOf('--ui-color-chart-context'), page);
  await expect(contrastOf(fill, ground)).toBeGreaterThanOrEqual(3);
  await expect(contrastOf(ground, page)).toBeGreaterThanOrEqual(3);
  await expect(contrastOf(fill, page)).toBeGreaterThanOrEqual(3);
  await expect(bar(canvasElement)).toHaveAccessibleName(label.textContent ?? '');
};

const isAt = async (root: HTMLElement, value: number, words: string) => {
  await expect(bar(root).value).toBe(value);
  await expect(bar(root)).toHaveAttribute('aria-valuetext', words);
  await expect(valueText(root).textContent).toBe(words);
};

const follows = async ({ canvasElement }: Play, steps: [number, number, string][]) => {
  const tall = document.createElement('div');
  tall.style.blockSize = '300vh';
  canvasElement.append(tall);
  const stop = progress.watchProgress(canvasElement, window);
  try {
    for (const [share, value, words] of steps) {
      await scrollToShare(share);
      await isAt(canvasElement, value, words);
    }
  } finally {
    stop();
    tall.remove();
    await scrollToShare(0);
    progress.watchProgress(canvasElement, window)();
  }
};

export default {
  title: 'Components/ProgressBar',
  component: ProgressBar,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    await look(play);
    await follows(play, [
      [0, 0, '0%'],
      [0.5, 50, '50%'],
      [1, 100, '100%'],
    ]);
  },
};

export const Empty = {
  args: fixtures.empty,
  play: async (play: Play) => {
    await look(play);
    await expect(bar(play.canvasElement).position).toBe(0);
    await expect(bar(play.canvasElement)).toHaveAttribute('aria-valuetext', '0%');
  },
};

export const Full = {
  args: fixtures.full,
  play: async (play: Play) => {
    await look(play);
    await expect(bar(play.canvasElement).position).toBe(1);
    await expect(bar(play.canvasElement)).toHaveAttribute('aria-valuetext', '100%');
  },
};

export const Long = {
  args: fixtures.long,
  play: async (play: Play) => {
    await look(play);
    await follows(play, [
      [0.25, 2, '25% of the long guide'],
      [1, 8, '100% of the long guide'],
    ]);
    play.canvasElement.style.inlineSize = '240px';
    const label = firstOf<HTMLElement>(play.canvasElement, 'label');
    await expect(label.getBoundingClientRect().height).toBeGreaterThan(21);
    await expect(play.canvasElement.scrollWidth).toBeLessThanOrEqual(240);
  },
};
