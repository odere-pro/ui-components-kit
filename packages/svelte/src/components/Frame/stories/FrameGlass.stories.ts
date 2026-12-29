import { appNav, appNavList, frame, partNav } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor } from 'storybook/test';
import Frame from '../Frame.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import StoryText from '../../../test/StoryText.svelte';
import AppNav from '../../AppNav/AppNav.svelte';
import PartNav from '../../PartNav/PartNav.svelte';

type Play = { canvasElement: HTMLElement };

const pages = { component: AppNav, props: appNav.fixtures.default };
const parts = { component: PartNav, props: partNav.fixtures.long };
const main = {
  component: StoryText,
  props: { paragraphs: Array.from({ length: 60 }, (_, index) => `Order ${String(index + 1)}`) },
};
const GLASS = 'blur(8px) saturate(1.6)';

const barAt = (canvas: HTMLElement, slot: string, width: number) => {
  canvas.style.inlineSize = `${String(width)}px`;
  return firstOf<HTMLElement>(canvas, `[data-slot="${slot}"]`);
};

const isGlass = async (bar: HTMLElement, what: string) => {
  const style = getComputedStyle(bar);
  await expect(style.backdropFilter, what).toBe(GLASS);
  await expect(style.backgroundColor, what).toMatch(/ 0\.6\)$/);
  await expect(style.borderBottomColor, what).toBe(tokenRgb('--ui-color-line'));
};

const isSolid = async (bar: HTMLElement, what: string) => {
  const style = getComputedStyle(bar);
  await expect(style.backdropFilter, what).toBe('none');
  await expect(style.backgroundColor, what).toBe(tokenRgb('--ui-color-side'));
};

export default {
  title: 'Layouts/Frame/Glass bar',
  id: 'layouts-frame-glass-bar',
  component: Frame,
  parameters: { layout: 'fullscreen' },
};

export const GlassBar = {
  args: { ...frame.fixtures.leftOnly, slots: { left: parts, default: main } },
  play: async ({ canvasElement }: Play) => {
    const bar = barAt(canvasElement, 'left', 390);
    const [first, second] = [...bar.querySelectorAll('a')];
    if (!first || !second) throw new Error('no links in the bar');
    first.setAttribute('aria-current', 'location');
    await isGlass(bar, 'at rest');
    for (const text of bar.querySelectorAll('li, a'))
      await waitFor(() => expect(getComputedStyle(text).color).toBe(tokenRgb('--ui-color-text')));
    await expect(getComputedStyle(first).fontWeight).toBe('500');
    await expect(getComputedStyle(second).fontWeight).toBe('400');
    await userEvent.tab();
    await isSolid(bar, 'with the focus on the bar');
    await userEvent.tab();
    await isSolid(bar, 'with the focus on a link');
    second.blur();
    barAt(canvasElement, 'left', 880);
    await isSolid(bar, 'as a side column');
    await waitFor(() => expect(getComputedStyle(second).color).toBe(tokenRgb('--ui-color-muted')));
  },
};

export const GlassTop = {
  tags: ['visual-none'],
  args: { ...frame.fixtures.leftOnly, slots: { top: pages, default: main } },
  play: async ({ canvasElement }: Play) => {
    const bar = barAt(canvasElement, 'top', 390);
    appNavList.bindAppNavs(canvasElement);
    const menu = firstOf<HTMLElement>(bar, '[data-part="menu-button"]');
    await isGlass(bar, 'at rest');
    await expect(getComputedStyle(firstOf(menu, 'svg')).color).toBe(tokenRgb('--ui-color-text'));
    await userEvent.click(menu);
    await isSolid(bar, 'with an open list');
    await userEvent.click(menu);
    menu.blur();
    await isGlass(bar, 'after the list closes');
    barAt(canvasElement, 'top', 880);
    await isSolid(bar, 'on a wide step');
  },
};
