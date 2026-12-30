import { appNav, appNavList, frame, statusBar } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import Frame from '../Frame.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import StoryList from '../../../test/StoryList.svelte';
import StoryText from '../../../test/StoryText.svelte';
import AppNav from '../../AppNav/AppNav.svelte';
import StatusBar from '../../StatusBar/StatusBar.svelte';

type Play = { canvasElement: HTMLElement };

const { fixtures } = frame;
const left = { component: StoryList, props: { items: ['Start', 'Guides', 'Components'] } };
const right = { component: StoryList, props: { items: ['Overview', 'Set up', 'Use'] } };
const bottom = {
  component: StoryList,
  props: { items: ['09:40 The import started', '09:41 120 files are in the store'] },
};
const status = { component: StatusBar, props: statusBar.fixtures.default };
const pages = {
  ...appNav.fixtures.counts,
  label: 'Main pages',
  items: appNav.fixtures.counts?.items ?? [],
};
const longPages = {
  ...appNav.fixtures.noIcons,
  items: Array.from({ length: 24 }, (_, index) => ({
    label: `Page ${String(index + 1)}`,
    href: `#page-${String(index + 1)}`,
  })),
};
const icons = ['home', 'folder', 'settings', 'chat_multiple', 'add'];
const shortLabels = ['All', 'Install', 'Backup', 'Data', 'Logs'];
const grouped = {
  ...appNav.fixtures.groups,
  items: (appNav.fixtures.groups?.items ?? []).map((item, at) => ({
    ...item,
    label: shortLabels[at] ?? item.label,
    icon: icons[at],
  })),
};
const phoneNav = { component: AppNav, props: pages };
const main = (count: number) => ({
  component: StoryText,
  props: {
    paragraphs: Array.from({ length: count }, (_, index) => `Paragraph ${String(index + 1)}`),
  },
});

const boxOf = (root: HTMLElement, selector: string) =>
  firstOf<HTMLElement>(root, selector).getBoundingClientRect();
const near = async (actual: number, expected: number, what: string) =>
  expect(Math.abs(actual - expected), what).toBeLessThanOrEqual(1);
const BOTTOM = '[data-slot="bottom"]';
const STATUS = '[data-slot="status"]';
const PHONE = '[data-slot="phone-nav"]';

const atEnds = async (check: () => Promise<void>) => {
  for (const top of [0, document.documentElement.scrollHeight]) {
    window.scrollTo({ top, behavior: 'instant' });
    await check();
  }
};

const lastShowsAbove = async (canvas: HTMLElement, bar: string) => {
  window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
  const last = firstOf<HTMLElement>(canvas, 'main p:last-child').getBoundingClientRect();
  await expect(last.bottom).toBeLessThanOrEqual(boxOf(canvas, bar).top + 0.5);
  window.scrollTo({ top: 0, behavior: 'instant' });
};

const showWholeBar = (canvas: HTMLElement) => {
  canvas.style.paddingBlockEnd = 'var(--ui-height-large)';
};

export default {
  title: 'Layouts/Frame/Bars at the bottom',
  id: 'layouts-frame-bars-at-the-bottom',
  component: Frame,
  parameters: { layout: 'fullscreen' },
};

export const BottomLabel = {
  args: { ...fixtures.bottomLabel, slots: { left, default: main(40), bottom } },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '1440px';
    const panel = firstOf<HTMLElement>(canvasElement, BOTTOM);
    await expect(panel).toHaveAccessibleName('Log');
    const height = (window.innerHeight * 5) / 13;
    await atEnds(async () => {
      const box = panel.getBoundingClientRect();
      await near(box.bottom, window.innerHeight, 'end of the panel');
      await near(box.height, height, 'height of the panel');
      await near(box.left, boxOf(canvasElement, 'aside').right, 'start of the panel');
    });
    await expect(getComputedStyle(panel).borderBlockStartColor).toBe(tokenRgb('--ui-color-line'));
    await lastShowsAbove(canvasElement, BOTTOM);
  },
};

export const BottomClosed = {
  args: { ...fixtures.bottomClosed, slots: { left, default: main(3), bottom } },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '1440px';
    const panel = firstOf<HTMLElement>(canvasElement, BOTTOM);
    await expect(panel).not.toBeVisible();
    const content = firstOf<HTMLElement>(canvasElement, 'main');
    await expect(getComputedStyle(content).marginBlockEnd).toBe('0px');
  },
};

export const StatusRow = {
  args: { ...fixtures.default, slots: { left, default: main(40), right, status } },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '1440px';
    await atEnds(async () => {
      const box = boxOf(canvasElement, STATUS);
      await near(box.bottom, window.innerHeight, 'end of the bar');
      await expect(box.height).toBe(35);
      await expect(box.width).toBe(1440);
      for (const side of canvasElement.querySelectorAll('aside'))
        await near(side.getBoundingClientRect().bottom, box.top, 'end of a side');
    });
    await lastShowsAbove(canvasElement, STATUS);
    showWholeBar(canvasElement);
  },
};

export const StatusShortPage = {
  args: { ...fixtures.leftOnly, slots: { left, default: main(2), status } },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '1440px';
    await expect(boxOf(canvasElement, '.ui-frame').bottom).toBeLessThanOrEqual(window.innerHeight);
    await near(boxOf(canvasElement, STATUS).bottom, window.innerHeight, 'end of the bar');
    canvasElement.style.inlineSize = '390px';
    await expect(boxOf(canvasElement, '.ui-frame').bottom).toBeLessThanOrEqual(window.innerHeight);
    await near(boxOf(canvasElement, STATUS).bottom, window.innerHeight, 'its end on a phone');
    canvasElement.style.inlineSize = '1440px';
    showWholeBar(canvasElement);
  },
};

export const EachBar = {
  args: {
    ...fixtures.bottomLabel,
    rightLabel: 'On this page',
    slots: { left, default: main(40), right, bottom, status, phoneNav },
  },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '1440px';
    await expect(firstOf(canvasElement, PHONE)).not.toBeVisible();
    await atEnds(async () => {
      const box = boxOf(canvasElement, BOTTOM);
      await near(box.bottom, boxOf(canvasElement, STATUS).top, 'the panel on the bar');
      await near(box.right, boxOf(canvasElement, 'aside[data-slot="right"]').left, 'its end');
    });
    await lastShowsAbove(canvasElement, BOTTOM);
    showWholeBar(canvasElement);
  },
};

export const PhoneNav = {
  args: { ...fixtures.leftOnly, slots: { left, default: main(40), status, phoneNav } },
  play: async ({ canvasElement }: Play) => {
    await reflowsAt(canvasElement, 320);
    canvasElement.style.inlineSize = '390px';
    await atEnds(async () => {
      const box = boxOf(canvasElement, PHONE);
      await near(box.bottom, window.innerHeight, 'end of the bar');
      await expect(box.height).toBe(55);
      await near(boxOf(canvasElement, 'aside').top, 0, 'top of the top bar');
    });
    const links = [...canvasElement.querySelectorAll<HTMLElement>(`${PHONE} li > a`)];
    await expect(links).toHaveLength(4);
    for (const link of links) await near(link.getBoundingClientRect().width, 97.5, 'equal parts');
    const current = firstOf<HTMLElement>(canvasElement, `${PHONE} [aria-current="page"]`);
    await expect(current).toHaveAccessibleName('Chats 3');
    await expect(getComputedStyle(current).fontSize).toBe('13px');
    await expect(firstOf(canvasElement, `${PHONE} [data-part="menu-button"]`)).not.toBeVisible();
    await lastShowsAbove(canvasElement, PHONE);
    showWholeBar(canvasElement);
  },
};

export const PhoneGroups = {
  args: {
    ...fixtures.leftOnly,
    slots: { left, default: main(3), phoneNav: { component: AppNav, props: grouped } },
  },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '390px';
    const names = canvasElement.querySelectorAll(`${PHONE} [data-part="group"] > p`);
    await expect(names).toHaveLength(2);
    for (const name of names) await expect(name).not.toBeVisible();
    const [guides, decisions] = canvasElement.querySelectorAll(`${PHONE} [data-part="group"] > ul`);
    await expect(guides).toHaveAccessibleName('Guides');
    await expect(decisions).toHaveAccessibleName('Decisions');
    const links = [...canvasElement.querySelectorAll<HTMLElement>(`${PHONE} li > a`)];
    await expect(links).toHaveLength(5);
    const [first] = links;
    for (const link of links) {
      const box = link.getBoundingClientRect();
      await near(box.width, 78, 'equal parts');
      await near(box.top, first?.getBoundingClientRect().top ?? 0, '1 line');
    }
    showWholeBar(canvasElement);
  },
};

export const PhoneList = {
  args: {
    ...fixtures.bottomLabel,
    slots: { left: { component: AppNav, props: longPages }, default: main(40), bottom },
  },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '390px';
    appNavList.bindAppNavs(canvasElement);
    await userEvent.click(firstOf(canvasElement, 'aside [data-part="menu-button"]'));
    const list = firstOf<HTMLElement>(canvasElement, 'aside [data-part="list"]');
    const box = list.getBoundingClientRect();
    await expect(box.bottom).toBeGreaterThan(boxOf(canvasElement, BOTTOM).top + 20);
    const topmost = document.elementFromPoint(box.left + 40, boxOf(canvasElement, BOTTOM).top + 10);
    await expect(list.contains(topmost)).toBe(true);
    await userEvent.keyboard('{Escape}');
  },
};
