import { list } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import List from '../List.svelte';

type Play = { canvasElement: HTMLElement };

const fixtures = list.fixtures;
const rootOf = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, '.ui-list');
const itemsOf = (root: HTMLElement) => [...root.querySelectorAll<HTMLElement>(':scope > li')];
const boxOf = (element: Element) => element.getBoundingClientRect();

const gapsOf = (root: HTMLElement): number[] => {
  const boxes = itemsOf(root).map(boxOf);
  return boxes.slice(1).map((box, i) => box.top - (boxes[i]?.bottom ?? 0));
};

const look = async (canvas: HTMLElement, tag: 'UL' | 'OL', start: string, gap: number) => {
  const root = rootOf(canvas);
  const style = getComputedStyle(root);
  await expect(root.tagName).toBe(tag);
  await expect(style.paddingLeft).toBe(start);
  await expect(style.margin).toBe('0px');
  await expect(style.color).toBe(tokenRgb('--ui-color-text'));
  await expect(style.fontSize).toBe('16px');
  await expect(style.lineHeight).toBe('26px');
  await expect([...new Set(gapsOf(root))]).toEqual([gap]);
};

export default {
  title: 'Components/Text/List',
  id: 'components-list',
  component: List,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await look(canvasElement, 'UL', '21px', 8);
    await expect(getComputedStyle(firstOf(canvasElement, 'li')).listStyleType).toBe('disc');
  },
};

export const Numbered = {
  args: fixtures.numbered,
  play: async ({ canvasElement }: Play) => {
    await look(canvasElement, 'OL', '34px', 8);
    await expect(getComputedStyle(firstOf(canvasElement, 'li')).listStyleType).toBe('decimal');
    await expect(firstOf<HTMLOListElement>(canvasElement, 'ol').start).toBe(1);
  },
};

export const Start = {
  args: fixtures.start,
  play: async ({ canvasElement }: Play) => {
    await look(canvasElement, 'OL', '34px', 8);
    await expect(firstOf<HTMLOListElement>(canvasElement, 'ol').start).toBe(4);
  },
};

export const Nested = {
  args: fixtures.nested,
  play: async ({ canvasElement }: Play) => {
    await look(canvasElement, 'UL', '21px', 8);
    const inner = firstOf<HTMLElement>(canvasElement, 'li > .ui-list');
    await expect(boxOf(inner).left - boxOf(rootOf(canvasElement)).left).toBe(21);
    await expect(boxOf(inner).top - boxOf(firstOf(canvasElement, 'li')).top).toBe(34);
    await expect(gapsOf(inner)).toEqual([8]);
  },
};

export const Tasks = {
  args: fixtures.tasks,
  play: async ({ canvasElement }: Play) => {
    await look(canvasElement, 'UL', '21px', 8);
    const [done, open] = itemsOf(rootOf(canvasElement));
    if (!done || !open) throw new Error('the List has no 2 tasks');
    await expect(getComputedStyle(done).listStyleType).toBe('none');
    for (const task of [done, open]) {
      const box = firstOf(task, 'span[aria-hidden]');
      const style = getComputedStyle(box);
      await expect([boxOf(box).width, boxOf(box).height]).toEqual([16, 16]);
      await expect(boxOf(box).left).toBe(boxOf(rootOf(canvasElement)).left);
      await expect(boxOf(box).top - boxOf(task).top).toBe(5);
      await expect(getComputedStyle(task).paddingLeft).toBe('24px');
      await expect(style.borderRadius).toBe('3px');
      await expect(style.borderTopWidth).toBe('1px');
    }
    const full = getComputedStyle(firstOf(done, 'span[aria-hidden]'));
    await expect(full.backgroundColor).toBe(tokenRgb('--ui-color-text'));
    await expect(full.color).toBe(tokenRgb('--ui-color-page'));
    const empty = getComputedStyle(firstOf(open, 'span[aria-hidden]'));
    await expect(empty.backgroundColor).toBe('rgba(0, 0, 0, 0)');
    await expect(empty.borderTopColor).toBe(tokenRgb('--ui-color-subtle'));
    await expect(done).toHaveTextContent('Done Count the money');
    await expect(open).toHaveTextContent('Open Open the door');
    await expect(canvasElement.querySelector('input, button, [tabindex]')).toBeNull();
  },
};

export const Spread = {
  args: fixtures.spread,
  play: async ({ canvasElement }: Play) => {
    await look(canvasElement, 'UL', '21px', 13);
  },
};

export const Long = {
  tags: ['visual-narrow'],
  args: fixtures.long,
  play: async ({ canvasElement }: Play) => {
    await look(canvasElement, 'OL', '34px', 8);
    canvasElement.style.inlineSize = '320px';
    const last = itemsOf(rootOf(canvasElement)).at(-1) ?? canvasElement;
    await expect(boxOf(last).height).toBeGreaterThan(26);
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(320);
    canvasElement.style.removeProperty('inline-size');
  },
};
