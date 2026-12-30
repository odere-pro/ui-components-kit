import { progress, progressBar, scrollspy } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import ProgressBar from './ProgressBar.svelte';
import {
  channelsOf,
  contrastOf,
  firstOf,
  ruleOf,
  tokenRgb,
} from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { colourOf } from '@odere-pro/ui-components-kit-test-kit/colour.ts';
import {
  addParts,
  leavePage,
  scrollTo,
  scrollToShare,
} from '@odere-pro/ui-components-kit-test-kit/nav-page.ts';
import {
  barWords,
  noKnownEnd,
  over,
  stopsWork,
} from '@odere-pro/ui-components-kit-test-kit/progress-work.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = progressBar.fixtures;
const bar = (root: HTMLElement) => firstOf<HTMLProgressElement>(root, 'progress');
const valueText = (root: HTMLElement) => firstOf<HTMLElement>(root, '[data-ui-progress-text]');

const look = async (play: Play) => {
  await barWords(play.canvasElement);
  const { canvasElement } = play;
  const track = bar(canvasElement).getBoundingClientRect();
  await expect(track.height).toBe(5);
  await expect(valueText(canvasElement).getBoundingClientRect().left - track.right).toBe(8);
  const barStyle = getComputedStyle(bar(canvasElement));
  const context = colourOf(canvasElement, '--ui-color-chart-context');
  await expect(barStyle.backgroundColor).toBe(context);
  await expect(ruleOf('.ui-progress-bar > progress::-webkit-progress-bar').backgroundColor).toBe(
    'transparent',
  );
  await expect(ruleOf('.ui-progress-bar > progress::-webkit-progress-value').background).toBe(
    'var(--ui-color-text)',
  );
  const fill = channelsOf(tokenRgb('--ui-color-text'));
  const page = channelsOf(tokenRgb('--ui-color-page'));
  const ground = over(context, page);
  await expect(contrastOf(fill, ground)).toBeGreaterThanOrEqual(3);
  await expect(contrastOf(ground, page)).toBeGreaterThanOrEqual(3);
  await expect(contrastOf(fill, page)).toBeGreaterThanOrEqual(3);
};

const DOTTED = '.ui-progress-bar[data-variant="dotted"] > progress';

const dotted = async (play: Play) => {
  await barWords(play.canvasElement);
  const { canvasElement } = play;
  const track = bar(canvasElement).getBoundingClientRect();
  await expect(track.height).toBe(8);
  await expect(track.width % 4).toBe(0);
  const gap = valueText(canvasElement).getBoundingClientRect().left - track.right;
  await expect(gap).toBeGreaterThanOrEqual(8);
  await expect(gap).toBeLessThan(12);
  const barStyle = getComputedStyle(bar(canvasElement));
  await expect(barStyle.backgroundColor).toBe('rgba(0, 0, 0, 0)');
  await expect(barStyle.backgroundImage).toContain(tokenRgb('--ui-color-track'));
  const fill = ruleOf(`${DOTTED}::-webkit-progress-value`).backgroundImage;
  await expect(fill).toContain('var(--ui-color-text)');
  await expect(fill).toContain('var(--ui-color-page)');
  const page = channelsOf(tokenRgb('--ui-color-page'));
  const filled = channelsOf(tokenRgb('--ui-color-text'));
  await expect(contrastOf(filled, page)).toBeGreaterThanOrEqual(3);
  await expect(contrastOf(filled, channelsOf(tokenRgb('--ui-color-track')))).toBeGreaterThanOrEqual(
    3,
  );
};

const detail = async ({ canvasElement }: Play, text: string) => {
  const line = firstOf<HTMLElement>(canvasElement, 'p');
  await expect(line.textContent).toBe(text);
  const rowEnd = valueText(canvasElement).getBoundingClientRect().bottom;
  await expect(line.getBoundingClientRect().top - rowEnd).toBe(8);
  const style = getComputedStyle(line);
  await expect(style.fontSize).toBe('13px');
  await expect(style.textTransform).toBe('uppercase');
  await expect(style.color).toBe(tokenRgb('--ui-color-muted'));
  await expect(line.closest('[aria-hidden]')).toBeNull();
  await expect(bar(canvasElement)).not.toHaveAccessibleDescription();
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

const namesThePart = async ({ canvasElement }: Play) => {
  const line = firstOf<HTMLElement>(canvasElement, 'p');
  const start = line.textContent;
  const main = addParts(
    canvasElement,
    ['1', '2', '3'].map((number) => ({ number, id: `read-${number}`, sections: [] })),
  );
  const stop = scrollspy.bindPageScrollspy(window);
  try {
    for (const number of ['1', '3', '2']) {
      await scrollTo(`read-${number}`);
      await expect(line.textContent).toBe(`Part ${number} of the long guide, which has 3 parts`);
    }
  } finally {
    stop();
    leavePage(main);
    line.textContent = start;
  }
};

export default {
  title: 'Components/Status/ProgressBar',
  id: 'components-progressbar',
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

export const Plain = {
  args: fixtures.plain,
  play: async (play: Play) => {
    await look(play);
    await detail(play, 'Part 2 of 9');
  },
};

export const Indeterminate = {
  args: fixtures.indeterminate,
  play: async (play: Play) => {
    await barWords(play.canvasElement);
    await noKnownEnd(play.canvasElement, 5);
  },
};

export const StopLabel = {
  args: fixtures.stopLabel,
  play: async ({ canvasElement }: Play) => {
    progress.bindProgressStops(canvasElement);
    await stopsWork(canvasElement);
  },
};

export const DottedIndeterminate = {
  args: fixtures.dottedIndeterminate,
  play: async ({ canvasElement }: Play) => {
    progress.bindProgressStops(canvasElement);
    await noKnownEnd(canvasElement, 8);
    await stopsWork(canvasElement);
  },
};

export const Dotted = {
  args: fixtures.dotted,
  tags: ['visual-print'],
  play: async (play: Play) => {
    await dotted(play);
    await detail(play, 'Part 2 of 9');
    await expect(bar(play.canvasElement)).toHaveAttribute('aria-valuetext', '11%');
  },
};

export const DottedStart = {
  args: fixtures.dottedStart,
  play: async (play: Play) => {
    const { canvasElement } = play;
    await dotted(play);
    await detail(play, 'Start');
    const line = firstOf<HTMLElement>(canvasElement, 'p');
    const landing = document.createElement('div');
    landing.style.blockSize = '200vh';
    canvasElement.append(landing);
    const main = addParts(
      canvasElement,
      ['1', '2'].map((number) => ({ number, id: `start-${number}`, sections: [] })),
    );
    const stop = scrollspy.bindPageScrollspy(window);
    try {
      await scrollToShare(0);
      await expect(line.textContent).toBe('Start');
      await scrollTo('start-1');
      await expect(line.textContent).toBe('Part 1 of 2');
      await scrollToShare(0);
      await expect(line.textContent).toBe('Start');
    } finally {
      stop();
      leavePage(main);
      landing.remove();
      await scrollToShare(0);
      progress.watchProgress(canvasElement, window)();
      line.textContent = 'Start';
    }
  },
};

export const DottedEmpty = {
  args: fixtures.dottedEmpty,
  play: async (play: Play) => {
    await dotted(play);
    await expect(bar(play.canvasElement).position).toBe(0);
    await expect(play.canvasElement.querySelector('p')).toBeNull();
  },
};

export const DottedFull = {
  args: fixtures.dottedFull,
  play: async (play: Play) => {
    await dotted(play);
    await expect(bar(play.canvasElement).position).toBe(1);
  },
};

export const LongText = {
  args: { ...fixtures.full, text: '1 234 567 of 2 345 678 records of the long import' },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '320px';
    const track = bar(canvasElement).getBoundingClientRect();
    const text = valueText(canvasElement).getBoundingClientRect();
    await expect(track.width).toBe(89);
    await expect(text.left - track.right).toBe(8);
    await expect(text.height).toBeGreaterThan(21);
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(320);
  },
};

export const DottedLong = {
  args: fixtures.dottedLong,
  tags: ['visual-narrow', 'visual-print'],
  play: async (play: Play) => {
    const { canvasElement } = play;
    await dotted(play);
    await follows(play, [
      [0.25, 2, '25% of the long guide'],
      [1, 8, '100% of the long guide'],
    ]);
    await namesThePart(play);
    await detail(play, 'Part 1 of the long guide, which has 9 parts');
    canvasElement.style.inlineSize = '240px';
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(240);
    await dotted(play);
  },
};

export const DottedClassic = {
  args: fixtures.dotted,
  globals: { uiTheme: 'classic' },
  play: async (play: Play) => {
    const { canvasElement } = play;
    const free = canvasElement.clientWidth - bar(canvasElement).clientWidth;
    canvasElement.style.inlineSize = `${Math.ceil(196 + free)}px`;
    await dotted(play);
    await expect(bar(canvasElement).clientWidth).toBe(196);
  },
};

export const Half = {
  args: { ...fixtures.full, value: 50, text: '50%' },
  tags: ['visual-narrow', 'visual-print'],
  play: async (play: Play) => {
    await look(play);
    await isAt(play.canvasElement, 50, '50%');
    await expect(bar(play.canvasElement).position).toBe(0.5);
  },
};
