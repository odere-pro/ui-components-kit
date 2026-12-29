import { scrollspy, toc } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import Toc from '../Toc.svelte';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import {
  addParts,
  currentLine,
  focusRing,
  hoverKeepsLine,
  isCurrent,
  leavePage,
  scrollTo,
} from '@odere-pro/ui-components-kit-test-kit/nav-page.ts';
import { mediaRuleOf } from '@odere-pro/ui-components-kit-test-kit/motion.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = toc.fixtures;
const nav = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, 'nav');
const links = (canvas: HTMLElement) => [...canvas.querySelectorAll<HTMLAnchorElement>('nav a')];
const rows = (canvas: HTMLElement) => [...canvas.querySelectorAll<HTMLElement>('nav li')];

const rowHeight = async (canvas: HTMLElement, height: number) => {
  for (const row of rows(canvas)) {
    await expect(row.getBoundingClientRect().height).toBeGreaterThanOrEqual(height);
    await expect(getComputedStyle(row).minHeight).toBe(`${height}px`);
  }
};

export default {
  title: 'Compositions/Navigation/Toc',
  id: 'components-toc',
  component: Toc,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await expect(nav(canvasElement)).toHaveAccessibleName('On this part');
    await expect(links(canvasElement)).toHaveLength(2);
    await expect(firstOf(canvasElement, 'ul').getAttribute('style')).toBeNull();
    await expect(getComputedStyle(firstOf(canvasElement, 'ul')).listStyleType).toBe('none');
    await expect(rows(canvasElement)[0]?.getBoundingClientRect().height).toBe(34);
    await rowHeight(canvasElement, 34);
    await expect(canvasElement.querySelector('[aria-current]')).toBeNull();
  },
};

export const Long = {
  tags: ['visual-narrow'],
  args: fixtures.long,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '240px';
    await expect(links(canvasElement)).toHaveLength(12);
    await rowHeight(canvasElement, 34);
    const first = rows(canvasElement)[0] as HTMLElement;
    await expect(first.getBoundingClientRect().height).toBeGreaterThan(34);
    await expect(first.getBoundingClientRect().right).toBeLessThanOrEqual(
      canvasElement.getBoundingClientRect().right,
    );
  },
};

export const Current = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const second = links(canvasElement)[1] as HTMLAnchorElement;
    second.setAttribute('aria-current', 'location');
    await currentLine(second);
    await expect(getComputedStyle(links(canvasElement)[0] as HTMLElement).paddingInlineStart).toBe(
      '0px',
    );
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
      { number: '1', id: 'part-1', sections: ['install', 'first-steps'] },
    ]);
    const stop = scrollspy.bindPageScrollspy(window);
    try {
      await scrollTo('first-steps');
      await isCurrent(nav(canvasElement), '#first-steps');
      await expect(links(canvasElement)[1]).toHaveAttribute('aria-current', 'location');
      await scrollTo('install');
      await isCurrent(nav(canvasElement), '#install');
      await expect(nav(canvasElement).hidden).toBe(false);
    } finally {
      stop();
      leavePage(main);
    }
  },
};

export const Touch = {
  args: fixtures.default,
  play: async () => {
    const rule = mediaRuleOf('pointer: coarse', '.ui-toc > ul > li');
    await expect(rule.getPropertyValue('min-block-size')).toBe('var(--ui-height-large)');
    const root = getComputedStyle(document.documentElement);
    await expect(root.getPropertyValue('--ui-height-large').trim()).toBe('55px');
  },
};

export const Numbered = {
  args: {
    ...fixtures.default,
    items: [
      { id: 'install', label: 'Install', number: '1.1' },
      { id: 'first-steps', label: 'First steps', number: '1.2' },
    ],
  },
  play: async ({ canvasElement }: Play) => {
    const [first, second] = links(canvasElement);
    await expect(first).toHaveAccessibleName('1.1 Install');
    await expect(second).toHaveAccessibleName('1.2 First steps');
  },
};

export const OnSurface = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.background = 'var(--ui-color-surface)';
    const second = links(canvasElement)[1] as HTMLAnchorElement;
    second.setAttribute('aria-current', 'location');
    await currentLine(second);
    await rowHeight(canvasElement, 34);
  },
};
