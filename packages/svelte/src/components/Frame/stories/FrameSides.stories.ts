import { appNav, appNavList, frame, sideColumns } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor } from 'storybook/test';
import Frame from '../Frame.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import {
  keepSides,
  sideWidth,
  startSideControls,
} from '@odere-pro/ui-components-kit-test-kit/side-controls.ts';
import { stopComponentScripts } from '../../../test/component-scripts.ts';
import StoryList from '../../../test/StoryList.svelte';
import StoryText from '../../../test/StoryText.svelte';
import AppNav from '../../AppNav/AppNav.svelte';

type Play = { canvasElement: HTMLElement };

const { fixtures } = frame;
const pages = { ...appNav.fixtures.counts, appName: 'Store' };
const left = { component: AppNav, props: pages };
const icons = ['home', 'folder', 'settings', 'chat_multiple', 'add'];
const grouped = {
  ...appNav.fixtures.groups,
  items: (appNav.fixtures.groups?.items ?? []).map((item, at) => ({ ...item, icon: icons[at] })),
};
const right = { component: StoryList, props: { items: ['Overview', 'Set up', 'Use'] } };
const main = {
  component: StoryText,
  props: {
    paragraphs: Array.from(
      { length: 4 },
      (_, index) => `Paragraph ${String(index + 1)} of the page`,
    ),
  },
};
const slots = { left, default: main, right };

const boxOf = (root: HTMLElement, selector: string) =>
  firstOf<HTMLElement>(root, selector).getBoundingClientRect();
const near = async (actual: number, expected: number, what: string) =>
  expect(Math.abs(actual - expected), what).toBeLessThanOrEqual(1);
const LEFT = 'aside[data-slot="left"]';
const RIGHT = 'aside[data-slot="right"]';

const started = (canvas: HTMLElement, width: number) => {
  stopComponentScripts();
  canvas.style.inlineSize = `${String(width)}px`;
  startSideControls(canvas);
  appNavList.bindAppNavs(canvas);
};

const hearing = (canvas: HTMLElement) => {
  const seen: unknown[] = [];
  const hears = (event: Event) => seen.push((event as CustomEvent<unknown>).detail);
  canvas.addEventListener('changeSide', hears);
  return { seen, stop: () => canvas.removeEventListener('changeSide', hears) };
};

export default {
  title: 'Layouts/Frame/Rail and overlay',
  id: 'layouts-frame-rail-and-overlay',
  component: Frame,
  parameters: { layout: 'fullscreen' },
};

export const LeftRail = {
  beforeEach: keepSides,
  args: { ...fixtures.leftRail, slots },
  play: async ({ canvasElement }: Play) => {
    started(canvasElement, 1440);
    const button = firstOf<HTMLElement>(canvasElement, '[data-part="left-toggle"] button');
    await near(boxOf(canvasElement, LEFT).width, sideWidth(0.5), 'width of the open side');
    await userEvent.hover(firstOf(canvasElement, 'li [data-part="icon"]'));
    await expect(firstOf(canvasElement, 'li [data-part="icon"]')).not.toHaveAttribute('title');
    await userEvent.click(button);
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    const rail = boxOf(canvasElement, LEFT);
    await near(rail.width, 60, 'width of the rail');
    await near(boxOf(canvasElement, 'main').left, rail.right, 'start of the main slot');
    await expect(firstOf(canvasElement, '[data-part="app-name"]')).not.toBeVisible();
    const icon = firstOf<HTMLElement>(canvasElement, 'li [data-part="icon"]');
    await userEvent.hover(icon);
    await expect(icon.title).toBe('Home');
    const link = firstOf<HTMLElement>(canvasElement, 'li > a');
    await expect(link).toHaveAccessibleName('Home');
    const { width, height, left: start } = link.getBoundingClientRect();
    await expect([width, height]).toEqual([34, 34]);
    await near(start - rail.left, 13, 'space before an icon');
    await near(icon.getBoundingClientRect().width, 34, 'width of the area with the title');
    const count = firstOf<HTMLElement>(canvasElement, '[aria-current="page"] [data-part="count"]');
    await expect(count.getBoundingClientRect().width).toBe(5);
    await expect(getComputedStyle(count).backgroundColor).toBe(tokenRgb('--ui-color-text'));
    await expect(firstOf(canvasElement, '[aria-current="page"]')).toHaveAccessibleName('Chats 3');
  },
};

export const RailGroups = {
  beforeEach: keepSides,
  args: { ...fixtures.leftRail, slots: { ...slots, left: { component: AppNav, props: grouped } } },
  play: async ({ canvasElement }: Play) => {
    started(canvasElement, 1440);
    sideColumns.setSideOpen(canvasElement, 'left', false);
    const names = canvasElement.querySelectorAll('[data-part="group"] > p');
    await expect(names).toHaveLength(2);
    for (const name of names) await expect(name).not.toBeVisible();
    const lists = [...canvasElement.querySelectorAll('[data-part="group"] > ul')];
    await expect(lists[0]).toHaveAccessibleName('Guides');
    const links = [...canvasElement.querySelectorAll('li > a')].map((link) =>
      link.getBoundingClientRect(),
    );
    const gap = (at: number) => (links[at + 1]?.top ?? 0) - (links[at]?.bottom ?? 0);
    await near(gap(2) - gap(1), 8, 'more space between 2 groups');
    for (const { left: start } of links) await near(start, links[0]?.left ?? 0, '1 column');
  },
};

export const RightOverlay = {
  beforeEach: keepSides,
  args: { ...fixtures.rightOverlay, slots },
  play: async ({ canvasElement }: Play) => {
    started(canvasElement, 1100);
    const heard = hearing(canvasElement);
    const side = firstOf<HTMLElement>(canvasElement, RIGHT);
    const button = firstOf<HTMLElement>(canvasElement, '[data-part="right-toggle"] button');
    await expect(side).not.toBeVisible();
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    const before = boxOf(canvasElement, 'main').width;
    await userEvent.click(button);
    await expect(side).toBeVisible();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    const box = side.getBoundingClientRect();
    await near(box.width, sideWidth(0.65), 'width of the side');
    await near(box.right, boxOf(canvasElement, '.ui-frame').right, 'end of the side');
    await expect(boxOf(canvasElement, 'main').width).toBe(before);
    await expect(getComputedStyle(side).boxShadow).toBe('none');
    document.documentElement.setAttribute('data-right-collapsed', '');
    await waitFor(() =>
      expect(getComputedStyle(button).backgroundColor).toBe(tokenRgb('--ui-color-text')),
    );
    document.documentElement.removeAttribute('data-right-collapsed');
    const own = button.getBoundingClientRect();
    const topmost = document.elementFromPoint(own.left + 17, own.top + 17);
    await expect(button.contains(topmost)).toBe(true);
    const text = boxOf(canvasElement, 'main p');
    await expect(own.left).toBeGreaterThanOrEqual(text.right);
    await userEvent.keyboard('{Escape}');
    await expect(side).not.toBeVisible();
    await expect(button).toHaveFocus();
    await userEvent.click(button);
    await userEvent.click(firstOf(canvasElement, 'main'));
    await expect(side).not.toBeVisible();
    button.focus();
    await expect(sideColumns.setSideOpen(canvasElement, 'right', true)).toBe(true);
    await expect(side).toHaveFocus();
    heard.stop();
    await expect(heard.seen).toEqual(
      [true, false, true, false, true].map((open) => ({ side: 'right', open })),
    );
  },
};

export const RightOverlayPhone = {
  beforeEach: keepSides,
  args: { ...fixtures.rightOverlay, slots },
  play: async ({ canvasElement }: Play) => {
    started(canvasElement, 390);
    const bar = boxOf(canvasElement, LEFT);
    const button = firstOf<HTMLElement>(canvasElement, '[data-part="right-toggle"] button');
    const own = button.getBoundingClientRect();
    await near(own.top + own.height / 2, bar.top + bar.height / 2, 'middle of the button');
    await near(bar.right - own.right, 21, 'space after the button');
    await userEvent.click(button);
    const side = boxOf(canvasElement, RIGHT);
    await near(side.top, bar.bottom, 'top of the side');
    await near(side.right, bar.right, 'end of the side');
    await expect(side.width).toBeLessThanOrEqual(390);
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(canvasElement.clientWidth);
  },
};

export const RightOverlayWide = {
  beforeEach: keepSides,
  args: { ...fixtures.rightOverlay, slots },
  play: async ({ canvasElement }: Play) => {
    started(canvasElement, 1100);
    const side = firstOf<HTMLElement>(canvasElement, RIGHT);
    sideColumns.setSideOpen(canvasElement, 'right', true);
    canvasElement.style.inlineSize = '1440px';
    await waitFor(() =>
      expect(firstOf(canvasElement, '.ui-frame')).not.toHaveAttribute('data-ui-right-open'),
    );
    await expect(side).toBeVisible();
    await near(side.getBoundingClientRect().left, boxOf(canvasElement, 'main').right, 'the column');
    await expect(sideColumns.isSideOpen(canvasElement, 'right')).toBe(true);
  },
};

export const RightOverlayNarrows = {
  beforeEach: keepSides,
  args: { ...fixtures.rightOverlay, slots },
  play: async ({ canvasElement }: Play) => {
    started(canvasElement, 1440);
    const side = firstOf<HTMLElement>(canvasElement, RIGHT);
    side.focus();
    canvasElement.style.inlineSize = '1100px';
    await waitFor(() =>
      expect(firstOf(canvasElement, '.ui-frame')).toHaveAttribute('data-ui-right-open'),
    );
    await expect(side).toBeVisible();
    await expect(side).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await expect(side).not.toBeVisible();
    canvasElement.style.inlineSize = '1440px';
    const edge = firstOf<HTMLElement>(canvasElement, '[data-part="right-handle"]');
    const button = firstOf<HTMLElement>(canvasElement, '[data-part="right-toggle"] button');
    await waitFor(() => expect(button).toHaveAttribute('aria-expanded', 'true'));
    edge.focus();
    await expect(edge).toHaveFocus();
    canvasElement.style.inlineSize = '1100px';
    await waitFor(() => expect(button).toHaveFocus());
    await expect(side).not.toBeVisible();
  },
};
