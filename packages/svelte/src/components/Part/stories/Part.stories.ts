import { part } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import Part from '../Part.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import {
  gapBetween,
  longText,
  paragraphs,
  reflowsAt,
  takesTextWidth,
} from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import SectionPair from '../../../test/SectionPair.svelte';
import TextBlocks from '../../../test/TextBlocks.svelte';

type Play = { canvasElement: HTMLElement };

const fixtures = part.fixtures;
const sections = (level?: number, numbered = false) => ({
  default: { component: SectionPair, props: { paragraphs, level, numbered } },
});

const head = async ({ canvasElement }: Play, title: 'h1' | 'h2') => {
  canvasElement.style.inlineSize = '1000px';
  const root = firstOf<HTMLElement>(canvasElement, 'section.ui-part');
  const heading = firstOf<HTMLElement>(root, `header > ${title}`);
  const kicker = firstOf<HTMLElement>(root, 'header > .ui-kicker');
  const firstSection = firstOf<HTMLElement>(root, ':scope > section.ui-section');
  const style = getComputedStyle(heading);
  await expect(style.color).toBe(tokenRgb('--ui-color-text'));
  await expect(style.fontWeight).toBe('500');
  await expect(gapBetween(kicker, heading)).toBe(8);
  await expect(gapBetween(firstOf(root, 'header'), firstSection)).toBe(34);
  await expect(getComputedStyle(root).borderTopStyle).toBe('none');
  await expect(getComputedStyle(root).backgroundColor).toBe('rgba(0, 0, 0, 0)');
  return { root, heading, style };
};

const lead = async (root: HTMLElement, heading: HTMLElement) => {
  const text = firstOf<HTMLElement>(root, 'header > .ui-lead');
  await expect(gapBetween(heading, text)).toBe(21);
  await expect(getComputedStyle(text).maxWidth).toBe('672px');
};

const h1 = async (style: CSSStyleDeclaration) => {
  await expect(style.fontSize).toBe('68px');
  await expect(style.lineHeight).toBe('78px');
};

export default {
  title: 'Layouts/Part',
  id: 'layouts-part',
  component: Part,
};

export const Default = {
  args: { ...fixtures.default, slots: sections() },
  play: async (play: Play) => {
    const { root, heading, style } = await head(play, 'h1');
    await h1(style);
    await lead(root, heading);
    await expect(root.dataset.part).toBe('1');
  },
};

export const NoLead = {
  args: { ...fixtures.noLead, slots: sections() },
  play: async (play: Play) => {
    const { root, style } = await head(play, 'h1');
    await h1(style);
    await expect(root.querySelector('.ui-lead')).toBeNull();
  },
};

export const Long = {
  args: { ...fixtures.long, slots: sections() },
  play: async (play: Play) => {
    const { root, heading } = await head(play, 'h1');
    await lead(root, heading);
    await expect(heading.getBoundingClientRect().height).toBeGreaterThan(78);
    await reflowsAt(play.canvasElement, 320);
    await expect(getComputedStyle(heading).fontSize).toBe('68px');
  },
};

export const InDocLayout = {
  args: { ...fixtures.inDocLayout, slots: sections(3) },
  play: async (play: Play) => {
    const { root, heading, style } = await head(play, 'h2');
    await expect(style.fontSize).toBe('42px');
    await expect(style.lineHeight).toBe('48px');
    await lead(root, heading);
    await expect(root.querySelectorAll('h3')).toHaveLength(2);
  },
};

export const ShowNumber = {
  args: { ...fixtures.showNumber, slots: sections(undefined, true) },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '1000px';
    const heading = firstOf<HTMLElement>(canvasElement, 'section.ui-part > header > h1');
    const number = getComputedStyle(firstOf(heading, '[data-part="number"]'));
    await expect(heading).toHaveTextContent(/^1\. Start$/);
    const texts = [...heading.childNodes].filter(
      (node) => node instanceof Text && node.data !== '',
    );
    await expect(texts.map((node) => node.textContent)).toEqual([' Start']);
    const titles = [...canvasElement.querySelectorAll('h2')].map((title) => title.textContent);
    await expect(titles).toEqual(['1.1 Install', '1.2 Run']);
    await expect(number.color).toBe(tokenRgb('--ui-color-muted'));
    await expect(number.fontSize).toBe('68px');
    await expect(canvasElement.querySelector('.ui-kicker, .ui-lead')).toBeNull();
  },
};

export const FullWidth = {
  tags: ['visual-none'],
  args: {
    ...fixtures.default,
    slots: { default: { component: TextBlocks, props: { text: longText } } },
  },
  play: async ({ canvasElement }: Play) => takesTextWidth(canvasElement, 'section.ui-part'),
};
