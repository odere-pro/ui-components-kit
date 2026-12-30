import { partNav, scrollspy } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import PartNav from '../PartNav.svelte';
import { firstOf, ruleOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import {
  addParts,
  currentInPlace,
  focusRing,
  isCurrent,
  leavePage,
  scrollTo,
} from '@odere-pro/ui-components-kit-test-kit/nav-page.ts';
import { reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { mediaRuleOf } from '@odere-pro/ui-components-kit-test-kit/motion.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = partNav.fixtures;
const nav = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, 'nav');
const links = (canvas: HTMLElement) => [...canvas.querySelectorAll<HTMLAnchorElement>('nav a')];
const rows = (canvas: HTMLElement) => [...canvas.querySelectorAll<HTMLElement>('nav li')];
const counters = (canvas: HTMLElement) => [
  ...canvas.querySelectorAll<HTMLElement>('nav li > [aria-hidden="true"]'),
];

const LABEL = { size: '13px', line: '21px', weight: '500', capitals: 'uppercase' };

const isCurrentLink = (link: HTMLElement) => link.hasAttribute('aria-current');

const labelLook = async (element: HTMLElement, colour: 'muted' | 'text') => {
  const style = getComputedStyle(element);
  await expect({
    size: style.fontSize,
    line: style.lineHeight,
    weight: style.fontWeight,
    capitals: style.textTransform,
  }).toEqual(LABEL);
  await expect(Number.parseFloat(style.letterSpacing)).toBeCloseTo(13 * 0.08);
  await expect(style.color).toBe(tokenRgb(`--ui-color-${colour}`));
};

const rowLook = async (canvas: HTMLElement) => {
  const all = links(canvas);
  for (const [index, counter] of counters(canvas).entries()) {
    await expect(counter).toHaveAttribute('aria-hidden', 'true');
    await labelLook(counter, isCurrentLink(all[index] as HTMLElement) ? 'text' : 'muted');
  }
  for (const link of all) {
    await labelLook(link, isCurrentLink(link) ? 'text' : 'muted');
    await expect(getComputedStyle(link).textDecorationLine).toBe('none');
    await expect(link.getBoundingClientRect().height).toBeGreaterThanOrEqual(24);
  }
};

const topsOf = (canvas: HTMLElement) =>
  rows(canvas).map((row) => Math.round(row.getBoundingClientRect().top));

const word = 'Donaudampfschifffahrtsgesellschaftskapitaenswitwe';

export default {
  title: 'Compositions/Navigation/PartNav',
  id: 'components-partnav',
  component: PartNav,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await expect(nav(canvasElement)).toHaveAccessibleName('Parts');
    await expect(counters(canvasElement).map((c) => c.textContent)).toEqual(['1', '2']);
    await expect(links(canvasElement)[0]).toHaveAccessibleName('Start');
    await expect(rows(canvasElement)[0]?.getBoundingClientRect().height).toBe(21);
    const [first = 0, second = 0] = topsOf(canvasElement);
    await expect(second - first).toBe(34);
    await rowLook(canvasElement);
    await expect(canvasElement.querySelector('[aria-current]')).toBeNull();
  },
};

export const Time = {
  args: fixtures.time,
  play: async ({ canvasElement }: Play) => {
    await rowLook(canvasElement);
    const times = [...canvasElement.querySelectorAll<HTMLElement>('[data-part="time"]')];
    await expect(times.map((time) => time.textContent)).toEqual(['4 min', '12 min']);
    await expect(links(canvasElement)[0]).toHaveAccessibleName('Start');
    for (const time of times) await labelLook(time, 'muted');
    const gap =
      (times[0]?.getBoundingClientRect().left ?? 0) -
      (links(canvasElement)[0]?.getBoundingClientRect().right ?? 0);
    await expect(gap).toBeGreaterThanOrEqual(8);
    await reflowsAt(canvasElement, 160);
  },
};

export const Long = {
  tags: ['visual-narrow'],
  args: fixtures.long,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '160px';
    await expect(rows(canvasElement)).toHaveLength(12);
    await rowLook(canvasElement);
    const first = rows(canvasElement)[0] as HTMLElement;
    await expect(first.getBoundingClientRect().height).toBeGreaterThanOrEqual(42);
    const counter = counters(canvasElement)[0]?.getClientRects()[0];
    const link = links(canvasElement)[0]?.getClientRects();
    await expect(link?.length).toBeGreaterThan(1);
    await expect(link?.[0]?.top).toBeLessThan(counter?.bottom ?? 0);
    await expect(link?.[1]?.left).toBe(counter?.left);
  },
};

export const Word = {
  tags: ['visual-none'],
  args: { label: 'Parts', parts: [{ id: 'start', number: '1', label: word }] },
  play: async ({ canvasElement }: Play) => {
    await reflowsAt(canvasElement, 320);
    await expect(links(canvasElement)[0]?.getClientRects().length).toBeGreaterThan(1);
  },
};

export const Current = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const second = links(canvasElement)[1] as HTMLAnchorElement;
    await currentInPlace(second);
    await rowLook(canvasElement);
  },
};

export const Keyboard = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const [first, second] = links(canvasElement) as [HTMLAnchorElement, HTMLAnchorElement];
    await currentInPlace(second);
    await userEvent.tab();
    await focusRing(first);
    await userEvent.tab();
    await focusRing(second);
    const hover = ruleOf('.ui-part-nav .ui-link:hover');
    await expect(hover.color).toBe('var(--ui-color-text)');
    await expect(hover.length).toBe(1);
  },
};

export const Scroll = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const main = addParts(canvasElement, [
      { number: '1', id: 'start', sections: [] },
      { number: '2', id: 'use', sections: [] },
    ]);
    const stop = scrollspy.bindPageScrollspy(window);
    try {
      await scrollTo('use');
      await isCurrent(nav(canvasElement), '#use');
      for (const link of links(canvasElement)) await settled(link);
      await rowLook(canvasElement);
      await expect(rows(canvasElement)[1]?.hasAttribute('aria-current')).toBe(false);
      await currentInPlace(links(canvasElement)[1] as HTMLElement);
      await scrollTo('start');
      await isCurrent(nav(canvasElement), '#start');
    } finally {
      stop();
      leavePage(main);
    }
  },
};

export const Touch = {
  args: fixtures.default,
  play: async () => {
    const rule = mediaRuleOf('pointer: coarse', '.ui-part-nav > ol > li');
    await expect(rule.getPropertyValue('min-block-size')).toBe('var(--ui-height-large)');
    await expect(mediaRuleOf('pointer: coarse', '.ui-part-nav > ol').rowGap).toBe('0px');
    const root = getComputedStyle(document.documentElement);
    await expect(root.getPropertyValue('--ui-height-large').trim()).toBe('55px');
  },
};

export const OnSide = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.background = 'var(--ui-color-side)';
    const second = links(canvasElement)[1] as HTMLAnchorElement;
    await currentInPlace(second);
    await rowLook(canvasElement);
  },
};

export const OnSurface = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.background = 'var(--ui-color-surface)';
    await rowLook(canvasElement);
  },
};
