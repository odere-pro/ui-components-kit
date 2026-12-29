import { figure, largeFigure } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import Figure from './Figure.astro';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { stopComponentScripts } from '../../test/component-scripts.ts';
import StoryIcon from '../../test/StoryIcon.astro';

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
  title: 'Compositions/Content/Figure',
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

const slots = { default: { component: StoryIcon, props: { svg: drawing } } };
const box = (element: Element) => element.getBoundingClientRect();

const drawnIn = async (canvas: HTMLElement, place: string) => {
  await waitFor(() =>
    expect(canvas.querySelectorAll(`[data-part='${place}'] svg[role='img']`)).toHaveLength(1),
  );
  await expect(canvas.querySelectorAll('#figure-drawing-title')).toHaveLength(1);
};

export const OpenLarge = {
  args: {
    caption: 'Figure 3: the 3 steps.',
    openLabel: 'Open large',
    closeLabel: 'Close',
    slots,
  },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.minBlockSize = '868px';
    stopComponentScripts();
    largeFigure.bindLargeFigures(canvasElement);
    const button = within(canvasElement).getByRole('button', { name: 'Open large' });
    const layer = firstOf<HTMLDialogElement>(canvasElement, 'dialog');
    const caption = firstOf<HTMLElement>(canvasElement, 'figcaption');
    await expect(box(button).top - box(caption).bottom).toBe(8);
    await expect(box(button).width).toBeLessThan(box(caption).width);
    await drawnIn(canvasElement, 'place');
    const height = box(root(canvasElement)).height;
    await userEvent.click(button);
    await expect(layer.matches(':modal')).toBe(true);
    await settled(layer);
    await drawnIn(canvasElement, 'view');
    await expect(box(root(canvasElement)).height).toBe(height);
    await expect(layer).toHaveAccessibleName('Figure 3: the 3 steps.');
    const pageWidth = box(document.documentElement).width;
    const { left, top, width, height: tall } = box(layer);
    await expect([left, top]).toEqual([13, 13]);
    await expect([width, tall]).toEqual([pageWidth - 26, window.innerHeight - 26]);
    const svg = firstOf(canvasElement, "svg[role='img']");
    await expect(box(svg).width).toBe(width - 26);
    await expect(layer.scrollHeight).toBeLessThanOrEqual(layer.clientHeight);
    const close = within(layer).getByRole('button', { name: 'Close' });
    await expect(close).toHaveFocus();
    await userEvent.click(close);
    await expect(layer.open).toBe(false);
    await drawnIn(canvasElement, 'place');
    await expect(button).toHaveFocus();
    await userEvent.click(button);
    layer.dispatchEvent(new Event('cancel', { cancelable: true }));
    await expect(layer.open).toBe(false);
    await drawnIn(canvasElement, 'place');
    await expect(button).toHaveFocus();
    await userEvent.click(button);
    await settled(layer);
    await drawnIn(canvasElement, 'view');
  },
};

export const Large = {
  tags: ['visual-none'],
  args: fixtures.large,
  play: async ({ canvasElement }: Play) => {
    stopComponentScripts();
    largeFigure.bindLargeFigures(canvasElement);
    const button = within(canvasElement).getByRole('button', { name: 'Open large' });
    const layer = firstOf<HTMLDialogElement>(canvasElement, 'dialog');
    const img = firstOf<HTMLImageElement>(canvasElement, 'img');
    await expect(layer.contains(img)).toBe(false);
    await userEvent.click(button);
    await settled(layer);
    await expect(layer).toHaveAccessibleName(String(fixtures.large?.caption));
    await waitFor(() =>
      expect(firstOf(layer, 'img')).toHaveAccessibleName(String(fixtures.large?.alt)),
    );
    await expect(canvasElement.querySelectorAll('img')).toHaveLength(1);
    await userEvent.click(within(layer).getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(layer.querySelector('img')).toBeNull());
    await expect(canvasElement.querySelectorAll('img')).toHaveLength(1);
    await expect(button).toHaveFocus();
  },
};

export const Wide = {
  args: fixtures.wide,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '390px';
    const scroller = within(canvasElement).getByRole('group', {
      name: String(fixtures.wide?.caption),
    });
    await expect(box(firstOf(scroller, 'img')).width).toBe(864);
    await expect(getComputedStyle(firstOf(scroller, 'img')).borderTopLeftRadius).toBe('13px');
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(390);
  },
};

export const WideDrawing = {
  args: { caption: 'Figure 3: the 3 steps.', wide: true, slots },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '390px';
    const scroller = within(canvasElement).getByRole('group', { name: 'Figure 3: the 3 steps.' });
    await expect(scroller.tabIndex).toBe(0);
    await expect(box(firstOf(scroller, 'svg')).width).toBe(864);
    await expect(box(scroller).width).toBeLessThanOrEqual(390);
    await expect(scroller.scrollWidth).toBe(864);
    scroller.scrollLeft = 100;
    await expect(scroller.scrollLeft).toBe(100);
    scroller.scrollLeft = 0;
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(390);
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
