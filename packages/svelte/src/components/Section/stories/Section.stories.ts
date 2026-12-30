import { section } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import Section from '../Section.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import {
  gapBetween,
  longText,
  paragraphs,
  reflowsAt,
  takesTextWidth,
} from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import StoryText from '../../../test/StoryText.svelte';
import TextBlocks from '../../../test/TextBlocks.svelte';

type Play = { canvasElement: HTMLElement };

const fixtures = section.fixtures;
const slots = { default: { component: StoryText, props: { paragraphs } } };

const body = async ({ canvasElement }: Play, title: 'h2' | 'h3') => {
  const root = firstOf<HTMLElement>(canvasElement, 'section.ui-section');
  const heading = firstOf<HTMLElement>(root, title);
  const first = firstOf<HTMLElement>(root, 'p');
  const style = getComputedStyle(heading);
  await expect(style.color).toBe(tokenRgb('--ui-color-text'));
  await expect(style.fontFamily).toMatch(/^Geist\b/);
  await expect(style.fontWeight).toBe('500');
  await expect(gapBetween(heading, first)).toBe(21);
  await expect(getComputedStyle(first).maxWidth).toBe('100%');
  await expect(getComputedStyle(root).backgroundColor).toBe('rgba(0, 0, 0, 0)');
  await expect(getComputedStyle(root).borderTopStyle).toBe('none');
  return style;
};

export default {
  title: 'Layouts/Section',
  id: 'layouts-section',
  component: Section,
};

export const Default = {
  args: { ...fixtures.default, slots },
  play: async (play: Play) => {
    const style = await body(play, 'h2');
    await expect(style.fontSize).toBe('42px');
    await expect(style.lineHeight).toBe('48px');
  },
};

export const Long = {
  args: { ...fixtures.long, slots },
  play: async (play: Play) => {
    await body(play, 'h2');
    await reflowsAt(play.canvasElement, 320);
    const heading = firstOf<HTMLElement>(play.canvasElement, 'h2');
    await expect(heading.getBoundingClientRect().height).toBeGreaterThan(48);
  },
};

export const InDocLayout = {
  args: { ...fixtures.inDocLayout, slots },
  play: async (play: Play) => {
    const style = await body(play, 'h3');
    await expect(style.fontSize).toBe('26px');
    await expect(style.lineHeight).toBe('30px');
  },
};

const onSurface = (fixture: object, title: 'h2' | 'h3') => ({
  args: { ...fixture, slots },
  play: async (play: Play) => {
    play.canvasElement.style.background = 'var(--ui-color-surface)';
    await expect(getComputedStyle(play.canvasElement).backgroundColor).toBe(
      tokenRgb('--ui-color-surface'),
    );
    await body(play, title);
  },
});

export const DefaultOnSurface = onSurface(fixtures.default, 'h2');
export const LongOnSurface = onSurface(fixtures.long ?? fixtures.default, 'h2');
export const InDocLayoutOnSurface = onSurface(fixtures.inDocLayout ?? fixtures.default, 'h3');

export const Numbered = {
  args: { ...fixtures.default, number: '1.1', linkLabel: 'Link to Install', slots },
  play: async (play: Play) => {
    await body(play, 'h2');
    const heading = firstOf<HTMLElement>(play.canvasElement, 'h2');
    const link = firstOf<HTMLElement>(heading, 'a');
    const muted = tokenRgb('--ui-color-muted');
    await expect(heading).toHaveTextContent(/^1\.1 Install#$/);
    const texts = [...heading.childNodes].filter(
      (node) => node instanceof Text && node.data !== '',
    );
    await expect(texts.map((node) => node.textContent)).toEqual([' Install']);
    await expect(getComputedStyle(firstOf(heading, '[data-part="number"]')).color).toBe(muted);
    await expect(link).toHaveAccessibleName('Link to Install');
    await expect(getComputedStyle(link).color).toBe(muted);
    await expect(getComputedStyle(link).textDecorationLine).toBe('none');
    await expect(getComputedStyle(link).marginLeft).toBe('5px');
    await expect(getComputedStyle(link).opacity).toBe('0');
    const { width } = link.getBoundingClientRect();
    await userEvent.tab();
    await expect(link).toHaveFocus();
    await expect(getComputedStyle(link).opacity).toBe('1');
    await expect(link.getBoundingClientRect().width).toBe(width);
    link.blur();
  },
};

export const FullWidth = {
  tags: ['visual-none'],
  args: {
    ...fixtures.default,
    slots: { default: { component: TextBlocks, props: { text: longText } } },
  },
  play: async ({ canvasElement }: Play) => takesTextWidth(canvasElement, 'section.ui-section'),
};
