import { frame } from '@odere-pro/core';
import { expect, userEvent } from 'storybook/test';
import Frame from './Frame.astro';
import { firstOf, tokenRgb } from '@odere-pro/test-kit/computed.ts';
import { reflowsAt } from '@odere-pro/test-kit/layout.ts';
import StoryList from '../../test/StoryList.astro';
import StoryText from '../../test/StoryText.astro';

type Play = { canvasElement: HTMLElement };

const fixtures = frame.fixtures;
const left = {
  component: StoryList,
  props: { items: ['Start', 'Guides', 'Components', 'Layouts', 'Tokens'] },
};
const right = {
  component: StoryList,
  props: { items: ['Overview', 'Set up', 'Use', 'Props', 'Fixtures'] },
};
const main = {
  component: StoryText,
  props: {
    paragraphs: [
      'The first paragraph of the page.',
      'The second paragraph of the page.',
      'The third paragraph of the page.',
    ],
  },
};
const slots = { left, default: main, right };

const parts = (root: HTMLElement) => ({
  frame: firstOf<HTMLElement>(root, '.ui-frame'),
  left: firstOf<HTMLElement>(root, 'aside[data-slot="left"]'),
  main: firstOf<HTMLElement>(root, 'main'),
  right: firstOf<HTMLElement>(root, 'aside[data-slot="right"]'),
});

const near = async (actual: number, expected: number) =>
  expect(Math.abs(actual - expected)).toBeLessThanOrEqual(1);

const wide = async ({ canvasElement }: Play) => {
  canvasElement.style.inlineSize = '1440px';
  const { frame: box, left: start, main: content, right: end } = parts(canvasElement);
  const column = (box.getBoundingClientRect().width - 12 * 21) / 13;
  await near(start.getBoundingClientRect().width, 3 * column + 2 * 21);
  await near(content.getBoundingClientRect().width, 7 * column + 6 * 21);
  await near(end.getBoundingClientRect().width, 3 * column + 2 * 21);
  await near(content.getBoundingClientRect().left - start.getBoundingClientRect().right, 21);
  await near(end.getBoundingClientRect().left - content.getBoundingClientRect().right, 21);
  for (const side of [start, end]) {
    const style = getComputedStyle(side);
    await expect(style.backgroundColor).toBe(tokenRgb('--ui-color-side'));
    await expect(style.color).toBe(tokenRgb('--ui-color-text'));
    await expect(style.position).toBe('sticky');
    await expect(style.overflowY).toBe('auto');
    await expect(style.paddingTop).toBe('21px');
    await expect(style.rowGap).toBe('13px');
    await expect(style.scrollbarWidth).toBe('thin');
    await expect(style.borderTopStyle).toBe('none');
  }
  await expect(getComputedStyle(box).backgroundColor).toBe(tokenRgb('--ui-color-page'));
  await expect(getComputedStyle(content).paddingLeft).toBe('55px');
};

const ring = async (element: HTMLElement) => {
  await expect(element).toHaveFocus();
  const style = getComputedStyle(element);
  await expect(style.outlineStyle).toBe('solid');
  await expect(style.outlineWidth).toBe('2px');
  await expect(style.outlineOffset).toBe('-4px');
  await expect(style.outlineColor).toBe(tokenRgb('--ui-color-focus'));
};

export default {
  title: 'Layouts/Frame',
  component: Frame,
};

export const Default = {
  args: { ...fixtures.default, slots },
  play: async (play: Play) => {
    await wide(play);
    const { left: start, right: end } = parts(play.canvasElement);
    await userEvent.tab();
    await ring(start);
    await userEvent.tab();
    await ring(end);
  },
};

export const Long = {
  tags: ['visual-narrow'],
  args: { ...fixtures.long, slots },
  play: async (play: Play) => {
    await wide(play);
    const { left: start, right: end } = parts(play.canvasElement);
    await expect(start.getAttribute('aria-label')).toBe('All the pages of the full site');
    await expect(end.getAttribute('aria-label')).toBe('All the sections on this page');
  },
};

export const SkipLink = {
  args: { ...fixtures.skipLink, slots },
  play: async (play: Play) => {
    await wide(play);
    const link = firstOf<HTMLAnchorElement>(play.canvasElement, '.ui-frame > a');
    await expect(link.getBoundingClientRect().bottom).toBeLessThanOrEqual(0);
    await userEvent.tab();
    await expect(link).toHaveFocus();
    await expect(link.getBoundingClientRect().top).toBeGreaterThanOrEqual(0);
    await expect(getComputedStyle(link).outlineColor).toBe(tokenRgb('--ui-color-focus'));
    await expect(getComputedStyle(link).minHeight).toBe('34px');
    await expect(getComputedStyle(link).textDecorationColor).toBe(tokenRgb('--ui-color-seal'));
    await expect(getComputedStyle(link).color).toBe(tokenRgb('--ui-color-text'));
    const content = parts(play.canvasElement).main;
    await expect(link.hash).toBe(`#${content.id}`);
    await expect(content.tabIndex).toBe(-1);
    content.focus();
    await expect(content).toHaveFocus();
    await ring(content);
  },
};

export const Empty = {
  args: { ...fixtures.default, slots: { default: main } },
  play: async (play: Play) => {
    await wide(play);
    const { left: start, right: end } = parts(play.canvasElement);
    await expect(start.childElementCount).toBe(0);
    await expect(end.childElementCount).toBe(0);
  },
};

export const Laptop = {
  args: { ...fixtures.default, slots },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '1000px';
    const { left: start, main: content, right: end } = parts(canvasElement);
    await near(content.getBoundingClientRect().left - start.getBoundingClientRect().right, 21);
    await near(end.getBoundingClientRect().left, content.getBoundingClientRect().left);
    await expect(end.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      content.getBoundingClientRect().bottom,
    );
    await expect(getComputedStyle(end).position).toBe('static');
  },
};

export const Narrow = {
  args: { ...fixtures.default, slots },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '390px';
    const { frame: box, left: start, main: content, right: end } = parts(canvasElement);
    await expect(start.getBoundingClientRect().height).toBe(55);
    await near(start.getBoundingClientRect().width, box.getBoundingClientRect().width);
    await expect(getComputedStyle(start).position).toBe('sticky');
    const first = firstOf<HTMLElement>(start, 'li');
    await expect(first.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      start.getBoundingClientRect().top,
    );
    await expect(start.scrollHeight).toBeGreaterThan(start.clientHeight);
    await expect(getComputedStyle(firstOf(content, 'p')).scrollMarginTop).toBe('55px');
    await expect(content.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      start.getBoundingClientRect().bottom,
    );
    await expect(end.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      content.getBoundingClientRect().bottom,
    );
    await reflowsAt(canvasElement, 320);
  },
};
