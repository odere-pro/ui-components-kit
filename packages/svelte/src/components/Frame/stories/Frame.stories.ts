import { frame } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import Frame from '../Frame.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { sideWidth } from '@odere-pro/ui-components-kit-test-kit/side-controls.ts';
import StoryBar from './StoryBar.svelte';
import StoryList from '../../../test/StoryList.svelte';
import StoryText from '../../../test/StoryText.svelte';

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
const LEFT = sideWidth(0.5);
const RIGHT = sideWidth(0.65);

const parts = (root: HTMLElement) => ({
  frame: firstOf<HTMLElement>(root, '.ui-frame'),
  left: firstOf<HTMLElement>(root, 'aside[data-slot="left"]'),
  main: firstOf<HTMLElement>(root, 'main'),
});

const rightOf = (root: HTMLElement) => firstOf<HTMLElement>(root, 'aside[data-slot="right"]');

const near = async (actual: number, expected: number) =>
  expect(Math.abs(actual - expected)).toBeLessThanOrEqual(1);

const paddingOf = (element: HTMLElement) => {
  const style = getComputedStyle(element);
  return [style.paddingTop, style.paddingRight, style.paddingBottom, style.paddingLeft].join(' ');
};

const contentInside = async (side: HTMLElement, space: number) => {
  const box = side.getBoundingClientRect();
  const content = (side.firstElementChild ?? side).getBoundingClientRect();
  await near(content.left - box.left, space);
  await near(box.right - content.right, space);
};

const sideLook = async (side: HTMLElement) => {
  const style = getComputedStyle(side);
  await expect(style.backgroundColor).toBe(tokenRgb('--ui-color-side'));
  await expect(style.color).toBe(tokenRgb('--ui-color-text'));
  await expect(style.position).toBe('sticky');
  await expect(style.overflowY).toBe('auto');
  await expect(style.paddingTop).toBe('34px');
  await expect(style.paddingBottom).toBe('34px');
  await expect(style.rowGap).toBe('13px');
  await expect(style.scrollbarWidth).toBe('thin');
  await expect(style.scrollbarGutter).toBe('stable');
  await expect(style.borderTopStyle).toBe('none');
};

const groundUnder = async (box: HTMLElement, side: 'before' | 'after') => {
  const ground = getComputedStyle(box, `::${side}`);
  await expect(ground.backgroundColor).toBe(tokenRgb('--ui-color-side'));
  await near(Number.parseFloat(ground.height), box.getBoundingClientRect().height);
  await near(Number.parseFloat(ground.width), side === 'before' ? LEFT : RIGHT);
};

const columns = async (canvas: HTMLElement, sides: 1 | 2) => {
  canvas.style.inlineSize = '1440px';
  const { frame: box, left: start, main: content } = parts(canvas);
  const [frameBox, startBox, mainBox] = [box, start, content].map((e) => e.getBoundingClientRect());
  await near(startBox?.width ?? 0, LEFT);
  await near(mainBox?.width ?? 0, (frameBox?.width ?? 0) - LEFT - (sides === 1 ? 0 : RIGHT));
  await near(mainBox?.left ?? 0, startBox?.right ?? 0);
  await sideLook(start);
  await groundUnder(box, 'before');
  await expect(getComputedStyle(box).backgroundColor).toBe(tokenRgb('--ui-color-page'));
  await expect(paddingOf(content)).toBe('34px 55px 89px 55px');
};

const wide = async ({ canvasElement }: Play) => {
  await columns(canvasElement, 2);
  const { frame: box, left: start, main: content } = parts(canvasElement);
  const end = rightOf(canvasElement);
  await near(end.getBoundingClientRect().left, content.getBoundingClientRect().right);
  await near(end.getBoundingClientRect().right, box.getBoundingClientRect().right);
  await sideLook(end);
  await groundUnder(box, 'after');
  await contentInside(start, 13);
  await contentInside(end, 13);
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
  id: 'layouts-frame',
  component: Frame,
  parameters: { layout: 'fullscreen' },
};

export const Default = {
  args: { ...fixtures.default, slots },
  play: async (play: Play) => {
    await wide(play);
    const start = parts(play.canvasElement).left;
    const end = rightOf(play.canvasElement);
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
    const start = parts(play.canvasElement).left;
    const end = rightOf(play.canvasElement);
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

export const LeftOnly = {
  args: { ...fixtures.leftOnly, slots: { left, default: main } },
  play: async ({ canvasElement }: Play) => {
    await columns(canvasElement, 1);
    await contentInside(parts(canvasElement).left, 13);
    await expect(canvasElement.querySelectorAll('aside')).toHaveLength(1);
    const box = parts(canvasElement).frame;
    await expect(getComputedStyle(box, '::after').content).toBe('none');
  },
};

export const Empty = {
  args: { ...fixtures.default, slots: { default: main } },
  play: async ({ canvasElement }: Play) => {
    await columns(canvasElement, 1);
    await expect(parts(canvasElement).left.childElementCount).toBe(0);
    await expect(canvasElement.querySelectorAll('aside')).toHaveLength(1);
  },
};

const rows = Array.from({ length: 60 }, (_, index) => `Row ${String(index + 1)}`);

export const Scroll = {
  tags: ['visual-none'],
  args: {
    ...fixtures.leftOnly,
    slots: {
      left: { component: StoryList, props: { items: rows } },
      default: { component: StoryText, props: { paragraphs: rows } },
    },
  },
  play: async ({ canvasElement }: Play) => {
    await columns(canvasElement, 1);
    const { frame: box, left: start } = parts(canvasElement);
    await expect(start.scrollHeight).toBeGreaterThan(start.clientHeight);
    await expect(start.scrollWidth).toBe(start.clientWidth);
    await expect(box.getBoundingClientRect().height).toBeGreaterThan(window.innerHeight);
    await contentInside(start, 13);
    try {
      window.scrollTo({ top: 200, behavior: 'instant' });
      await expect(box.getBoundingClientRect().top).toBeLessThan(0);
      await near(start.getBoundingClientRect().top, 0);
      await groundUnder(box, 'before');
    } finally {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  },
};

export const Laptop = {
  args: { ...fixtures.default, slots },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '1000px';
    const { frame: box, left: start, main: content } = parts(canvasElement);
    const end = rightOf(canvasElement);
    await near(start.getBoundingClientRect().width, LEFT);
    await near(content.getBoundingClientRect().left, start.getBoundingClientRect().right);
    await groundUnder(box, 'before');
    await expect(getComputedStyle(box, '::after').content).toBe('none');
    await contentInside(end, 13);
    await near(end.getBoundingClientRect().left, content.getBoundingClientRect().left);
    await expect(end.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      content.getBoundingClientRect().bottom,
    );
    await expect(getComputedStyle(end).position).toBe('static');
  },
};

export const RightWideOnly = {
  args: { ...fixtures.rightWideOnly, slots },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '1265px';
    const { frame: box, main: content } = parts(canvasElement);
    await expect(rightOf(canvasElement)).not.toBeVisible();
    await near(content.getBoundingClientRect().right, box.getBoundingClientRect().right);
    canvasElement.style.inlineSize = '1266px';
    await expect(rightOf(canvasElement)).toBeVisible();
    await near(rightOf(canvasElement).getBoundingClientRect().width, RIGHT);
  },
};

export const Narrow = {
  args: { ...fixtures.default, slots },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '390px';
    const { frame: box, left: start, main: content } = parts(canvasElement);
    const end = rightOf(canvasElement);
    await expect(start.getBoundingClientRect().height).toBe(55);
    await near(start.getBoundingClientRect().width, box.getBoundingClientRect().width);
    await expect(getComputedStyle(start).position).toBe('sticky');
    await expect(getComputedStyle(start).scrollbarGutter).toBe('stable');
    await expect(getComputedStyle(box, '::before').display).toBe('none');
    await expect(paddingOf(content)).toBe('21px 21px 34px 21px');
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

export const TopBar = {
  args: {
    ...fixtures.leftOnly,
    slots: {
      left: { component: StoryBar, props: { start: 'Runs', end: 'Search' } },
      default: main,
    },
  },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '390px';
    const start = parts(canvasElement).left;
    await expect(start.scrollWidth).toBe(start.clientWidth);
    await contentInside(start, 21);
  },
};
