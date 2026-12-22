import { partNav, scrollspy } from '@odere-pro/core';
import { expect, userEvent } from 'storybook/test';
import PartNav from './PartNav.astro';
import { firstOf, tokenRgb } from '@odere-pro/test-kit/computed.ts';
import {
  addParts,
  currentLine,
  focusRing,
  hoverKeepsLine,
  isCurrent,
  leavePage,
  scrollTo,
} from '@odere-pro/test-kit/nav-page.ts';
import { mediaRuleOf } from '@odere-pro/test-kit/motion.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = partNav.fixtures;
const nav = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, 'nav');
const links = (canvas: HTMLElement) => [...canvas.querySelectorAll<HTMLAnchorElement>('nav a')];
const rows = (canvas: HTMLElement) => [...canvas.querySelectorAll<HTMLElement>('nav li')];
const counters = (canvas: HTMLElement) => [
  ...canvas.querySelectorAll<HTMLElement>('nav li > [aria-hidden="true"]'),
];

const rowBox = async (canvas: HTMLElement, height: number, gap: string) => {
  for (const row of rows(canvas)) {
    await expect(getComputedStyle(row).minHeight).toBe(`${height}px`);
    await expect(row.getBoundingClientRect().height).toBeGreaterThanOrEqual(height);
    await expect(getComputedStyle(row).columnGap).toBe(gap);
  }
};

const counterLook = async (canvas: HTMLElement) => {
  for (const counter of counters(canvas)) {
    const style = getComputedStyle(counter);
    await expect(counter).toHaveAttribute('aria-hidden', 'true');
    await expect(style.color).toBe(tokenRgb('--ui-color-muted'));
    await expect(style.fontSize).toBe('13px');
    await expect(style.lineHeight).toBe('21px');
  }
};

export default {
  title: 'Components/PartNav',
  component: PartNav,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await expect(nav(canvasElement)).toHaveAccessibleName('Parts');
    await expect(counters(canvasElement).map((c) => c.textContent)).toEqual(['1', '2']);
    await expect(links(canvasElement)[0]).toHaveAccessibleName('Start · 4 min');
    await expect(rows(canvasElement)[0]?.getBoundingClientRect().height).toBe(34);
    await rowBox(canvasElement, 34, '8px');
    await counterLook(canvasElement);
    await expect(canvasElement.querySelector('[aria-current]')).toBeNull();
  },
};

export const Long = {
  tags: ['visual-narrow'],
  args: fixtures.long,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '160px';
    await expect(rows(canvasElement)).toHaveLength(12);
    await rowBox(canvasElement, 34, '8px');
    const first = rows(canvasElement)[0] as HTMLElement;
    await expect(first.getBoundingClientRect().height).toBeGreaterThan(34);
    const counter = counters(canvasElement)[0] as HTMLElement;
    const link = links(canvasElement)[0] as HTMLElement;
    await expect(
      Math.abs(counter.getBoundingClientRect().top - link.getBoundingClientRect().top),
    ).toBeLessThan(8);
  },
};

export const Current = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const second = links(canvasElement)[1] as HTMLAnchorElement;
    second.setAttribute('aria-current', 'location');
    await currentLine(second);
  },
};

export const Keyboard = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const [first, second] = links(canvasElement) as [HTMLAnchorElement, HTMLAnchorElement];
    second.setAttribute('aria-current', 'location');
    await userEvent.tab();
    await focusRing(first);
    await userEvent.tab();
    await focusRing(second);
    await currentLine(second);
    await hoverKeepsLine();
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
      await expect(rows(canvasElement)[1]?.hasAttribute('aria-current')).toBe(false);
      await currentLine(links(canvasElement)[1] as HTMLElement);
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
    await expect(rule.getPropertyValue('gap')).toBe('var(--ui-space-4)');
    const root = getComputedStyle(document.documentElement);
    await expect(root.getPropertyValue('--ui-height-large').trim()).toBe('55px');
  },
};

export const OnSide = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.background = 'var(--ui-color-side)';
    await counterLook(canvasElement);
    const second = links(canvasElement)[1] as HTMLAnchorElement;
    second.setAttribute('aria-current', 'location');
    await currentLine(second);
  },
};

export const OnSurface = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.background = 'var(--ui-color-surface)';
    await counterLook(canvasElement);
  },
};
