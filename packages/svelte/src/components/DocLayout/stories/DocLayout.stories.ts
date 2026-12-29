import { appNav, docLayout } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import DocLayout from '../DocLayout.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import {
  gapBetween,
  longText,
  paragraphs,
  reflowsAt,
  takesTextWidth,
} from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import {
  keepSides,
  sideWidth,
  startSideControls,
} from '@odere-pro/ui-components-kit-test-kit/side-controls.ts';
import { stopComponentScripts } from '../../../test/component-scripts.ts';
import AppNav from '../../AppNav/AppNav.svelte';
import DocParts from './DocParts.svelte';
import StoryList from '../../../test/StoryList.svelte';
import StoryText from '../../../test/StoryText.svelte';
import TextBlocks from '../../../test/TextBlocks.svelte';

type Play = { canvasElement: HTMLElement };

const fixtures = docLayout.fixtures;
const left = { component: StoryList, props: { items: ['Start', 'Guides', 'Tokens'] } };
const right = { component: StoryList, props: { items: ['Overview', 'Set up', 'Use'] } };
const text = {
  component: StoryText,
  props: {
    paragraphs: [
      'The first paragraph of the guide. It holds enough words to show the measure of a line of body text on a wide screen of the document page.',
      'The second paragraph of the guide.',
      'The third paragraph of the guide.',
    ],
  },
};
const slots = { left, default: text, right };

const article = (root: HTMLElement) => firstOf<HTMLElement>(root, 'article.ui-doc-layout');

const page = async ({ canvasElement }: Play, width = 1440) => {
  canvasElement.style.inlineSize = `${String(width)}px`;
  const root = article(canvasElement);
  const main = firstOf<HTMLElement>(canvasElement, 'main');
  const title = firstOf<HTMLElement>(root, 'h1');
  const first = firstOf<HTMLElement>(root, ':scope > p:not(.ui-kicker)');
  await expect(root.parentElement).toBe(main);
  await expect(canvasElement.querySelectorAll('h1')).toHaveLength(1);
  await expect(getComputedStyle(title).color).toBe(tokenRgb('--ui-color-text'));
  await expect(getComputedStyle(title).fontWeight).toBe('500');
  await expect(gapBetween(title, first)).toBe(21);
  await expect(getComputedStyle(first).maxWidth).toBe('100%');
  await expect(
    Math.round(root.getBoundingClientRect().top - main.getBoundingClientRect().top),
  ).toBe(width < 880 ? 21 : 34);
  return { root, title };
};

const wideTitle = async (title: HTMLElement) => {
  await expect(getComputedStyle(title).fontSize).toBe('68px');
  await expect(getComputedStyle(title).lineHeight).toBe('78px');
};

const kickerGap = async (root: HTMLElement, title: HTMLElement) => {
  await expect(gapBetween(firstOf(root, ':scope > .ui-kicker'), title)).toBe(8);
};

export default {
  title: 'Layouts/DocLayout',
  id: 'layouts-doclayout',
  component: DocLayout,
  parameters: { layout: 'fullscreen' },
};

export const Default = {
  args: { ...fixtures.default, slots },
  play: async (play: Play) => {
    const { root, title } = await page(play);
    await wideTitle(title);
    await kickerGap(root, title);
  },
};

export const NoKicker = {
  args: { ...fixtures.noKicker, slots },
  play: async (play: Play) => {
    const { root, title } = await page(play);
    await wideTitle(title);
    await expect(root.firstElementChild).toBe(title);
  },
};

export const Long = {
  tags: ['visual-narrow'],
  args: { ...fixtures.long, slots },
  play: async (play: Play) => {
    const { root, title } = await page(play);
    await kickerGap(root, title);
    await expect(title.getBoundingClientRect().height).toBeGreaterThan(78);
  },
};

export const LeftOnly = {
  args: { ...fixtures.leftOnly, slots: { left, default: text } },
  play: async (play: Play) => {
    const { title } = await page(play);
    await wideTitle(title);
    await expect(play.canvasElement.querySelectorAll('aside')).toHaveLength(1);
  },
};

export const SkipLink = {
  args: { ...fixtures.skipLink, slots },
  play: async (play: Play) => {
    await page(play);
    const link = firstOf<HTMLAnchorElement>(play.canvasElement, '.ui-frame > a');
    await expect(link.hash).toBe('#main');
  },
};

export const SideControls = {
  beforeEach: keepSides,
  args: { ...fixtures.sideControls, slots },
  play: async (play: Play) => {
    stopComponentScripts();
    startSideControls(play.canvasElement);
    await page(play);
    const handle = firstOf<HTMLElement>(play.canvasElement, '[data-part="right-handle"]');
    await expect(handle).toHaveAccessibleName('On this page');
    handle.focus();
    await userEvent.keyboard('{End}');
    const side = firstOf<HTMLElement>(play.canvasElement, 'aside[data-slot="right"]');
    await expect(side.getBoundingClientRect().width).toBeCloseTo(sideWidth(1), 0);
  },
};

export const RightWideOnly = {
  args: { ...fixtures.rightWideOnly, slots },
  play: async (play: Play) => {
    await page(play, 1265);
    const outline = firstOf<HTMLElement>(play.canvasElement, 'aside[data-slot="right"]');
    await expect(outline).not.toBeVisible();
    await page(play, 1266);
    await expect(outline).toBeVisible();
  },
};

export const Top = {
  tags: ['visual-narrow'],
  args: {
    ...fixtures.default,
    slots: { ...slots, top: { component: AppNav, props: appNav.fixtures.default } },
  },
  play: async (play: Play) => {
    const { title } = await page(play);
    await wideTitle(title);
    const bar = firstOf<HTMLElement>(play.canvasElement, '[data-slot="top"]');
    await expect(bar.getBoundingClientRect().height).toBe(55);
    const main = firstOf<HTMLElement>(play.canvasElement, 'main');
    await expect(main.getBoundingClientRect().top).toBe(bar.getBoundingClientRect().bottom);
  },
};

export const Narrow = {
  args: { ...fixtures.default, slots },
  play: async (play: Play) => {
    const { title } = await page(play, 390);
    await expect(getComputedStyle(title).fontSize).toBe('42px');
    await expect(getComputedStyle(title).lineHeight).toBe('48px');
    const bar = firstOf<HTMLElement>(play.canvasElement, 'aside[data-slot="left"]');
    await expect(bar.getBoundingClientRect().height).toBe(55);
  },
};

export const Word = {
  args: { ...fixtures.default, title: 'Internationalisationconfigurationreference', slots },
  play: async (play: Play) => {
    await page(play, 320);
    await reflowsAt(play.canvasElement, 320);
  },
};

export const WithParts = {
  tags: ['visual-narrow'],
  args: {
    ...fixtures.default,
    slots: { left, right, default: { component: DocParts, props: { paragraphs } } },
  },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '1440px';
    const levels = [...canvasElement.querySelectorAll('h1, h2, h3, h4, h5, h6')].map(
      (heading) => heading.tagName,
    );
    await expect(levels).toEqual(['H1', 'H2', 'H3', 'H3']);
    const part = firstOf<HTMLElement>(canvasElement, 'section.ui-part');
    await expect(getComputedStyle(firstOf(part, 'h2')).fontSize).toBe('42px');
    await expect(getComputedStyle(firstOf(part, 'h3')).fontSize).toBe('26px');
  },
};

export const FullWidth = {
  tags: ['visual-none'],
  args: {
    ...fixtures.leftOnly,
    slots: { left, default: { component: TextBlocks, props: { text: longText } } },
  },
  play: async ({ canvasElement }: Play) => takesTextWidth(canvasElement, 'article.ui-doc-layout'),
};
