import { partEnd } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { mediaRuleOf } from '@odere-pro/ui-components-kit-test-kit/motion.ts';
import { focusRing } from '@odere-pro/ui-components-kit-test-kit/nav-page.ts';
import PartEnd from '../PartEnd.svelte';

type Play = { canvasElement: HTMLElement };

const { fixtures } = partEnd;
const LINK = '.ui-part-end > .ui-link';
const rowOf = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, 'nav').getBoundingClientRect();
const linksOf = (canvas: HTMLElement) => [...canvas.querySelectorAll<HTMLElement>(LINK)];
const boxesOf = (canvas: HTMLElement) =>
  linksOf(canvas).map((link) => link.getBoundingClientRect());
const iconOf = (canvas: HTMLElement, part: string) =>
  firstOf<HTMLElement>(canvas, `[data-part="${part}"] > svg`);
const wide = (canvas: HTMLElement) => {
  canvas.style.inlineSize = '700px';
};

const textBox = (link: HTMLElement): DOMRect => {
  const text = [...link.childNodes].find((node) => node.textContent?.trim() && node.nodeType === 3);
  if (text === undefined) throw new Error('the Link has no text');
  const range = document.createRange();
  range.selectNodeContents(text);
  return range.getBoundingClientRect();
};

export default {
  title: 'Compositions/Navigation/PartEnd',
  id: 'components-partend',
  component: PartEnd,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    wide(canvasElement);
    await expect(firstOf(canvasElement, 'nav')).toHaveAccessibleName('After: Set up');
    const links = linksOf(canvasElement);
    const [previous, next, source] = boxesOf(canvasElement) as [DOMRect, DOMRect, DOMRect];
    await expect(new Set([previous.top, next.top, source.top]).size).toBe(1);
    await expect(Math.round(next.left - previous.right)).toBe(21);
    await expect(Math.round(source.right)).toBe(Math.round(rowOf(canvasElement).right));
    const back = iconOf(canvasElement, 'previous').getBoundingClientRect();
    const on = iconOf(canvasElement, 'next').getBoundingClientRect();
    await expect([back.width, on.width]).toEqual([16, 16]);
    await expect(Math.round(textBox(links[0] as HTMLElement).left - back.right)).toBe(8);
    await expect(Math.round(on.left - textBox(links[1] as HTMLElement).right)).toBe(8);
    for (const link of links) {
      const style = getComputedStyle(link);
      await expect(style.color).toBe(tokenRgb('--ui-color-text'));
      await expect(style.textDecorationLine).toBe('underline');
      await expect(style.fontSize).toBe('16px');
      await expect(link.getBoundingClientRect().height).toBeGreaterThanOrEqual(26);
      await userEvent.tab();
      await focusRing(link);
    }
    const touch = mediaRuleOf('pointer: coarse', LINK);
    await expect(touch.getPropertyValue('min-block-size')).toBe('var(--ui-height-large)');
  },
};

export const First = {
  args: { ...fixtures.first },
  play: async ({ canvasElement }: Play) => {
    wide(canvasElement);
    const [next, source] = boxesOf(canvasElement) as [DOMRect, DOMRect];
    await expect(linksOf(canvasElement)).toHaveLength(2);
    await expect(next.left).toBe(rowOf(canvasElement).left);
    await expect(Math.round(source.right)).toBe(Math.round(rowOf(canvasElement).right));
  },
};

export const Last = {
  args: { ...fixtures.last },
  play: async ({ canvasElement }: Play) => {
    wide(canvasElement);
    await expect(linksOf(canvasElement).map((link) => link.dataset.part)).toEqual([
      'previous',
      'source',
    ]);
  },
};

export const Narrow = {
  args: {
    ...fixtures.default,
    previous: { href: '#start', label: 'Previous: Start the report on the computer of the store' },
    next: { href: '#use', label: 'Next: Use the report after the last order of the day' },
  },
  play: async ({ canvasElement }: Play) => {
    await reflowsAt(canvasElement, 320);
    const [previous, next, source] = boxesOf(canvasElement) as [DOMRect, DOMRect, DOMRect];
    await expect(Math.round(next.top - previous.bottom)).toBe(8);
    await expect(Math.round(source.top - next.bottom)).toBe(8);
    await expect(new Set([previous.left, next.left, source.left]).size).toBe(1);
  },
};

export const RightToLeft = {
  tags: ['visual-none'],
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    wide(canvasElement);
    canvasElement.dir = 'rtl';
    const [previous, next] = linksOf(canvasElement) as [HTMLElement, HTMLElement];
    const back = iconOf(canvasElement, 'previous');
    const on = iconOf(canvasElement, 'next');
    await expect(back.getBoundingClientRect().left).toBeGreaterThan(textBox(previous).left);
    await expect(on.getBoundingClientRect().left).toBeLessThan(textBox(next).left);
    for (const icon of [back, on]) await expect(getComputedStyle(icon).scale).toBe('-1 1');
    await expect(getComputedStyle(iconOf(canvasElement, 'source')).scale).toBe('none');
    canvasElement.removeAttribute('dir');
  },
};

export const Print = {
  tags: ['visual-none'],
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    canvasElement.dataset.mode = 'print';
    await expect(firstOf(canvasElement, 'nav')).not.toBeVisible();
    delete canvasElement.dataset.mode;
    await expect(firstOf(canvasElement, 'nav')).toBeVisible();
  },
};
