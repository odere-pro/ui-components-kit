import { frame, partNav } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import Frame from '../Frame.svelte';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { keepSides, sideWidth } from '@odere-pro/ui-components-kit-test-kit/side-controls.ts';
import StoryList from '../../../test/StoryList.svelte';
import StoryText from '../../../test/StoryText.svelte';
import StoryBarList from './StoryBarList.svelte';
import PartNav from '../../PartNav/PartNav.svelte';

type Play = { canvasElement: HTMLElement };

const WIDTHS = [390, 800, 879, 880, 1000, 1265, 1266, 1440];
const SHORT = 2;
const LONG = 60;

const left = { component: StoryList, props: { items: ['Start', 'Use'] } };
const right = { component: StoryList, props: { items: ['Overview'] } };
const main = (count: number) => ({
  component: StoryText,
  props: {
    paragraphs: Array.from({ length: count }, (_, index) => `Paragraph ${String(index + 1)}`),
  },
});

const boxOf = (root: HTMLElement, selector: string) =>
  root.querySelector(selector)?.getBoundingClientRect();

const near = async (actual: number | undefined, expected: number, what: string) =>
  expect(Math.abs((actual ?? Number.NaN) - expected), what).toBeLessThanOrEqual(1);

const placesOf = async (canvas: HTMLElement, width: number) => {
  canvas.style.inlineSize = `${String(width)}px`;
  const [box, start, content, end] = [
    '.ui-frame',
    'aside[data-slot="left"]',
    'main',
    'aside[data-slot="right"]',
  ].map((selector) => boxOf(canvas, selector));
  if (box === undefined || start === undefined || content === undefined)
    throw new Error('no Frame in the story');
  const bar = width < 880;
  const at = (what: string) => `${what}, ${String(width)} px`;
  await near(start.width, bar ? width : sideWidth(0.35), at('width of the left slot'));
  await near(start.top, box.top, at('top of the left slot'));
  await near(content.left, bar ? box.left : start.right, at('start of the main slot'));
  await near(content.top, bar ? start.bottom : box.top, at('top of the main slot'));
  if (end === undefined || width < 1266)
    await near(content.right, box.right, at('end of the main slot'));
  if (end === undefined) return;
  await near(end.right, box.right, at('end of the right slot'));
  if (width >= 1266) await near(end.width, sideWidth(0.1), at('width of the right slot'));
  await near(end.top, width < 1266 ? content.bottom : box.top, at('top of the right slot'));
  await near(end.left, width < 1266 ? content.left : content.right, at('start of the right slot'));
};

const places = async ({ canvasElement }: Play) => {
  for (const width of WIDTHS) await placesOf(canvasElement, width);
};

export default {
  title: 'Layouts/Frame/Cases',
  id: 'layouts-frame-cases',
  component: Frame,
  parameters: { layout: 'fullscreen' },
  tags: ['visual-none'],
};

export const ShortTwoSides = {
  args: { ...frame.fixtures.default, slots: { left, default: main(SHORT), right } },
  play: places,
};

export const ShortOneSide = {
  args: { ...frame.fixtures.leftOnly, slots: { left, default: main(SHORT) } },
  play: places,
};

export const KeepsItsWidthWithNoControls = {
  beforeEach: keepSides,
  args: { ...frame.fixtures.default, slots: { left, default: main(SHORT), right } },
  play: async (play: Play) => {
    const page = document.documentElement;
    for (const side of ['left', 'right']) {
      page.style.setProperty(`--ui-side-now-${side}`, '1');
      page.setAttribute(`data-${side}-collapsed`, '');
    }
    await places(play);
  },
};

export const LongTwoSides = {
  args: { ...frame.fixtures.default, slots: { left, default: main(LONG), right } },
  play: places,
};

export const LongOneSide = {
  args: { ...frame.fixtures.leftOnly, slots: { left, default: main(LONG) } },
  play: places,
};

export const TopBarOverTarget = {
  args: { ...frame.fixtures.skipLink, slots: { left, default: main(LONG), right } },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '390px';
    try {
      for (const selector of ['main', 'aside[data-slot="right"]']) {
        const target = firstOf<HTMLElement>(canvasElement, selector);
        window.scrollTo({ top: 300, behavior: 'instant' });
        target.scrollIntoView({ block: 'start', behavior: 'instant' });
        const bar = boxOf(canvasElement, 'aside[data-slot="left"]')?.bottom ?? 0;
        await expect(getComputedStyle(target).scrollMarginTop, selector).toBe('55px');
        await expect(target.getBoundingClientRect().top, selector).toBeGreaterThanOrEqual(bar - 1);
      }
    } finally {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  },
};

export const TopBarList = {
  args: {
    ...frame.fixtures.leftOnly,
    slots: {
      left: { component: StoryBarList, props: { items: ['Home', 'Chats', 'Files'] } },
      default: main(LONG),
    },
  },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '390px';
    const bar = firstOf<HTMLElement>(canvasElement, 'aside[data-slot="left"]');
    await expect(bar.getBoundingClientRect().height).toBe(55);
    try {
      for (const top of [0, 300]) {
        window.scrollTo({ top, behavior: 'instant' });
        await near(bar.getBoundingClientRect().top, 0, `the bar after a scroll of ${String(top)}`);
        for (const item of bar.querySelectorAll('li')) {
          const { left: x, top: y, height } = item.getBoundingClientRect();
          await expect(y).toBeGreaterThanOrEqual(bar.getBoundingClientRect().bottom);
          await expect(document.elementFromPoint(x + 5, y + height / 2)).toBe(item);
        }
      }
    } finally {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  },
};

export const TopBarRing = {
  args: {
    ...frame.fixtures.leftOnly,
    slots: { left: { component: PartNav, props: partNav.fixtures.long }, default: main(SHORT) },
  },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '390px';
    const bar = firstOf<HTMLElement>(canvasElement, 'aside[data-slot="left"]');
    const links = [...bar.querySelectorAll('a')];
    await expect(links.length).toBeGreaterThan(2);
    for (const link of [...links, ...links.toReversed()]) {
      link.focus();
      const style = getComputedStyle(link);
      await expect(style.outlineStyle).toBe('solid');
      const ring = parseFloat(style.outlineOffset) + parseFloat(style.outlineWidth);
      const own = link.getBoundingClientRect();
      const edge = bar.getBoundingClientRect();
      await expect(own.top - ring, 'top of the ring').toBeGreaterThanOrEqual(edge.top);
      await expect(own.bottom + ring, 'end of the ring').toBeLessThanOrEqual(edge.bottom);
      const text = document.createRange();
      text.selectNodeContents(link);
      const start = text.getBoundingClientRect().left;
      await expect(own.left - parseFloat(style.outlineOffset), 'ring and text').toBeLessThan(start);
    }
  },
};
