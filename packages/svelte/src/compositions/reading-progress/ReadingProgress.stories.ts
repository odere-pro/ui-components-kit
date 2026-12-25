import { mode, popoverPanel, progress, scrollspy } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import {
  currentHrefs,
  scrollTo,
  scrollToShare,
} from '@odere-pro/ui-components-kit-test-kit/nav-page.ts';
import { nextFrame, settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { keepPage, startExample, type Play } from '../shared/story.ts';
import ReadingProgress from './ReadingProgress.svelte';
import { bindReadingProgress } from './reading-progress.ts';

const start = async (canvas: HTMLElement) => {
  await startExample(
    canvas,
    popoverPanel.bindPopovers,
    bindReadingProgress,
    () => scrollspy.bindPageScrollspy(window),
    (scope) => progress.watchProgress(scope, window),
    (scope) =>
      mode.bindModeSwitches(scope, {
        root: document.documentElement,
        query: window.matchMedia('(prefers-color-scheme: light)'),
        storage: undefined,
      }),
  );
  return within(canvas);
};

const partNav = (canvas: HTMLElement) => within(canvas).getByRole('navigation', { name: 'Parts' });

const bar = (canvas: HTMLElement) =>
  within(canvas).getByRole('progressbar', { name: 'Read so far' });

const clearAddress = () => {
  const stop = keepPage();
  return () => {
    stop();
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  };
};

const wide = (canvas: HTMLElement) => {
  canvas.style.inlineSize = '1440px';
};

export default {
  title: 'Compositions/Navigation/Examples/Reading progress',
  id: 'components-reading-progress',
  component: ReadingProgress,
  parameters: { layout: 'fullscreen' },
  beforeEach: clearAddress,
};

export const Default = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await expect(bar(canvasElement)).toHaveAttribute('aria-valuetext', '0%');
    await expect(within(partNav(canvasElement)).getAllByRole('link')).toHaveLength(9);
    await expect(canvas.getAllByText('Part 1 of 9')[0]).toBeInTheDocument();
  },
};

export const InAFrame = {
  tags: ['!dev', 'visual-none'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await expect(canvas.getAllByText('Part 1 of 9').some((text) => text.checkVisibility())).toBe(
      true,
    );
  },
};

export const FollowsTheScroll = {
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    wide(canvasElement);
    await scrollTo('plan-path');
    await expect(currentHrefs(partNav(canvasElement))).toEqual(['#plan']);
    await expect(firstOf(canvasElement, '.reading-progress-bar > p')).toHaveTextContent(
      'Part 3 of 9',
    );
    const outline = canvas.getByRole('navigation', { name: 'Sections of The plan of the room' });
    await expect(currentHrefs(outline)).toEqual(['#plan-path']);
    await expect(canvas.queryByRole('navigation', { name: 'Sections of The place' })).toBeNull();
    const foot = firstOf(canvasElement, '.reading-progress-foot').getBoundingClientRect();
    await expect(foot.bottom).toBeLessThanOrEqual(window.innerHeight);
    await expect(foot.top).toBeGreaterThan(0);
    await scrollToShare(1);
    await expect(bar(canvasElement)).toHaveAttribute('aria-valuetext', '100%');
    await expect(currentHrefs(partNav(canvasElement))).toEqual(['#questions']);
  },
};

export const JumpsToEachPart = {
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    await start(canvasElement);
    wide(canvasElement);
    const list = partNav(canvasElement);
    for (const link of within(list).getAllByRole('link')) {
      await userEvent.click(link);
      await waitFor(() => expect(currentHrefs(list)).toEqual([link.getAttribute('href')]));
      await nextFrame();
      await expect(currentHrefs(list)).toEqual([link.getAttribute('href')]);
    }
  },
};

export const SwitchesTheMode = {
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    const root = document.documentElement;
    const first = root.dataset.mode ?? '';
    const button = canvas.getByRole('button', { name: /switch to/ });
    const before = tokenRgb('--ui-color-page');
    button.focus();
    await userEvent.keyboard('{Enter}');
    await expect(root.dataset.mode).not.toBe(first);
    await expect(tokenRgb('--ui-color-page')).not.toBe(before);
    root.dataset.mode = first;
  },
};

export const OnAPhone = {
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    canvasElement.style.inlineSize = '390px';
    await scrollTo('plan-path');
    await expect(canvas.queryByRole('navigation', { name: 'Parts' })).toBeNull();
    const place = firstOf(canvasElement, '.reading-progress-place');
    await expect(place).toBeVisible();
    await expect(place).toHaveTextContent(/^Part 3 of 9 \d+%$/);
    await userEvent.click(canvas.getByRole('button', { name: 'Parts' }));
    const list = canvas.getByRole('navigation', { name: 'Parts of the handbook' });
    await expect(currentHrefs(list)).toEqual(['#plan']);
    await settled(canvas.getByRole('dialog', { name: 'Parts' }));
  },
};

export const ClosesTheList = {
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    canvasElement.style.inlineSize = '390px';
    const trigger = canvas.getByRole('button', { name: 'Parts' });
    await userEvent.click(trigger);
    const list = canvas.getByRole('navigation', { name: 'Parts of the handbook' });
    await userEvent.click(within(list).getByRole('link', { name: /^The team/ }));
    await expect(canvas.queryByRole('dialog')).toBeNull();
    await waitFor(() => expect(currentHrefs(list)).toEqual(['#team']));
    const place = firstOf(canvasElement, '.reading-progress-place');
    await expect(place).toHaveTextContent(/^Part 4 of 9/);
  },
};
