import { appNav, appNavList, frame } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import AppNavFramed from './AppNavFramed.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { paragraphs, reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { fillsWithInk } from '@odere-pro/ui-components-kit-test-kit/toggle.ts';

type Play = { canvasElement: HTMLElement };

const args = { frame: frame.fixtures.leftOnly, nav: appNav.fixtures.default, paragraphs };

const partsOf = (canvas: HTMLElement) => {
  const nav = firstOf<HTMLElement>(canvas, '[data-ui-app-nav]');
  if (!nav.hasAttribute('data-ui-bound')) appNavList.bindAppNavs(canvas);
  return {
    bar: firstOf<HTMLElement>(canvas, '[data-slot="left"]'),
    button: firstOf<HTMLButtonElement>(canvas, '[data-part="menu-button"]'),
    list: firstOf<HTMLElement>(canvas, '[data-part="list"]'),
  };
};

const phone = async (canvas: HTMLElement) => {
  await reflowsAt(canvas, 320);
  canvas.style.inlineSize = '390px';
  return partsOf(canvas);
};

const grouped = {
  ...appNav.fixtures.groups,
  items: (appNav.fixtures.groups?.items ?? []).filter(({ group }) => group !== undefined),
};

export default {
  title: 'Compositions/Navigation/AppNav/In a Frame',
  id: 'components-appnav-in-a-frame',
  component: AppNavFramed,
  parameters: { layout: 'fullscreen' },
};

export const Wide = {
  args,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '1440px';
    const { button, list } = partsOf(canvasElement);
    await expect(button).not.toBeVisible();
    await expect(list).toBeVisible();
    await expect(firstOf(canvasElement, '[data-part="app-name"]')).toBeVisible();
  },
};

export const Mobile = {
  args,
  play: async ({ canvasElement }: Play) => {
    const { bar, button, list } = await phone(canvasElement);
    await expect(bar.getBoundingClientRect().height).toBe(55);
    await expect(button).toBeVisible();
    await expect(button).toHaveAccessibleName('List of pages');
    await expect(button).toHaveAttribute('aria-controls', list.id);
    await expect(list).not.toBeVisible();
    await expect(firstOf(canvasElement, '[data-part="page-name"]')).toHaveTextContent('Chats');
  },
};

export const MobileOpen = {
  args,
  play: async ({ canvasElement }: Play) => {
    const { bar, button, list } = await phone(canvasElement);
    await userEvent.click(button);
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(list).toBeVisible();
    await fillsWithInk(button);
    const [barBox, listBox] = [bar, list].map((element) => element.getBoundingClientRect());
    await expect(listBox?.top).toBeCloseTo(barBox?.bottom ?? 0, 0);
    await expect(listBox?.left).toBeCloseTo(barBox?.left ?? 0, 0);
    await expect(listBox?.right).toBeCloseTo(barBox?.right ?? 0, 0);
    await expect(getComputedStyle(list).backgroundColor).toBe(tokenRgb('--ui-color-side'));
    const row = firstOf<HTMLElement>(list, 'a');
    await expect(row.getBoundingClientRect().height).toBe(55);
    const { x, y, width, height } = row.getBoundingClientRect();
    const drawn = document.elementFromPoint(x + width / 2, y + height / 2);
    await expect(row.contains(drawn)).toBe(true);
  },
};

export const MobileGroups = {
  args: { ...args, nav: grouped },
  play: async ({ canvasElement }: Play) => {
    const { bar, button, list } = await phone(canvasElement);
    await userEvent.click(button);
    const [first, second] = [...list.querySelectorAll<HTMLElement>('[data-part="group"] > p')];
    const textTop = (name?: Element) => {
      const range = document.createRange();
      range.selectNodeContents(name as Element);
      return range.getBoundingClientRect().top;
    };
    const below = bar.getBoundingClientRect().bottom;
    await expect(textTop(first) - below).toBeGreaterThanOrEqual(13);
    await expect(textTop(first) - below).toBeLessThan(21);
    await expect(second).toBeVisible();
  },
};

export const MobileEnd = {
  args: { ...args, nav: appNav.fixtures.long, end: true },
  play: async ({ canvasElement }: Play) => {
    const { bar } = await phone(canvasElement);
    const name = firstOf<HTMLElement>(canvasElement, '[data-part="page-name"]');
    await expect(name.scrollWidth).toBeGreaterThan(name.clientWidth);
    const end = firstOf<HTMLElement>(canvasElement, '[data-part="end"]').getBoundingClientRect();
    await expect(end.right).toBeLessThanOrEqual(bar.getBoundingClientRect().right);
    await expect(end.left).toBeGreaterThanOrEqual(name.getBoundingClientRect().right);
  },
};
