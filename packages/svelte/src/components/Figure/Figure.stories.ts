import { figure } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import Figure from './Figure.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import StoryIcon from '../../test/StoryIcon.svelte';

type Play = { canvasElement: HTMLElement };

const fixtures = figure.fixtures;
const root = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, 'figure');
const drawing =
  '<svg role="img" aria-labelledby="figure-drawing-title" viewBox="0 0 160 99" width="160" height="99"><title id="figure-drawing-title">The 3 steps of one order</title><rect width="40" height="60" y="39" fill="currentColor"/></svg>';

const picture = async ({ canvasElement }: Play) => {
  const img = firstOf<HTMLImageElement>(canvasElement, 'figure > img');
  const style = getComputedStyle(img);
  await expect(style.borderTopWidth).toBe('1px');
  await expect(style.borderTopColor).toBe(tokenRgb('--ui-color-line'));
  await expect(style.borderTopLeftRadius).toBe('13px');
  await expect(style.filter).toBe('none');
  await expect(style.opacity).toBe('1');
  await expect(img.getBoundingClientRect().width).toBe(
    root(canvasElement).getBoundingClientRect().width,
  );
  await expect(getComputedStyle(root(canvasElement)).marginTop).toBe('0px');
};

const captioned = async ({ canvasElement }: Play) => {
  const caption = firstOf<HTMLElement>(canvasElement, 'figcaption');
  const style = getComputedStyle(caption);
  await expect(style.fontSize).toBe('13px');
  await expect(style.lineHeight).toBe('21px');
  await expect(style.fontWeight).toBe('400');
  await expect(style.color).toBe(tokenRgb('--ui-color-muted'));
  const above = caption.previousElementSibling?.getBoundingClientRect().bottom ?? 0;
  await expect(caption.getBoundingClientRect().top - above).toBe(13);
  await expect(root(canvasElement)).toHaveAttribute('aria-labelledby', caption.id);
  await expect(root(canvasElement)).toHaveAccessibleName(caption.textContent ?? '');
};

const word = 'Donaudampfschifffahrtsgesellschaftskapitaenswitwe';

export default {
  title: 'Components/Text/Figure',
  id: 'components-figure',
  component: Figure,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    await picture(play);
    await captioned(play);
    await expect(firstOf(play.canvasElement, 'img')).toHaveAccessibleName('The steps of one order');
  },
};

export const NoCaption = {
  args: fixtures.noCaption,
  play: async (play: Play) => {
    await picture(play);
    await expect(play.canvasElement.querySelector('figcaption')).toBeNull();
    await expect(root(play.canvasElement).hasAttribute('aria-labelledby')).toBe(false);
  },
};

export const Long = {
  args: fixtures.long,
  play: async (play: Play) => {
    await picture(play);
    await captioned(play);
    play.canvasElement.style.inlineSize = '320px';
    const caption = firstOf<HTMLElement>(play.canvasElement, 'figcaption');
    await expect(caption.getBoundingClientRect().height).toBeGreaterThan(21);
    await expect(play.canvasElement.scrollWidth).toBeLessThanOrEqual(320);
  },
};

export const Word = {
  tags: ['visual-none'],
  args: { ...fixtures.default, caption: `${word}${word}` },
  play: async ({ canvasElement }: Play) => {
    await reflowsAt(canvasElement, 320);
  },
};

export const Drawing = {
  args: {
    caption: 'Figure 3: the 3 steps.',
    slots: { default: { component: StoryIcon, props: { svg: drawing } } },
  },
  play: async (play: Play) => {
    await captioned(play);
    const svg = firstOf<SVGElement>(play.canvasElement, 'figure > svg');
    await expect(svg).toHaveAccessibleName('The 3 steps of one order');
    await expect(getComputedStyle(svg).borderTopWidth).toBe('0px');
    await expect(play.canvasElement.querySelector('img')).toBeNull();
  },
};

export const Decorative = {
  args: { ...fixtures.default, alt: '', caption: 'Figure 4: a decorative picture.' },
  play: async (play: Play) => {
    await picture(play);
    await captioned(play);
    await expect(firstOf(play.canvasElement, 'img')).toHaveAttribute('alt', '');
  },
};
