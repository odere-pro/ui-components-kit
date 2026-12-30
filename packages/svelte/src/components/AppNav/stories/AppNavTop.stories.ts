import { appNav, appNavList, frame, mode } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor } from 'storybook/test';
import AppNavTop from './AppNavTop.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { gapBetween, paragraphs, reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { focusRing } from '@odere-pro/ui-components-kit-test-kit/nav-page.ts';
import { fillsQuiet, fillsWithInk } from '@odere-pro/ui-components-kit-test-kit/toggle.ts';

type Play = { canvasElement: HTMLElement };

const { fixtures } = appNav;
const args = { nav: fixtures.default, frame: frame.fixtures.skipLink, paragraphs };
const many = { ...args, nav: fixtures.moreLabel };

const boxOf = (element: Element) => element.getBoundingClientRect();
const textsOf = (list: HTMLElement) =>
  [...list.querySelectorAll('a')]
    .filter((link) => link.checkVisibility())
    .map((link) => link.textContent.trim());

const at = (canvas: HTMLElement, width: number) => {
  canvas.style.inlineSize = `${String(width)}px`;
  const nav = firstOf<HTMLElement>(canvas, '[data-ui-app-nav]');
  if (!nav.hasAttribute('data-ui-bound')) appNavList.bindAppNavs(canvas);
  mode.bindModeSwitches(canvas, mode.browserEnv(window));
  return {
    bar: firstOf<HTMLElement>(canvas, '[data-slot="top"]'),
    list: firstOf<HTMLElement>(canvas, '[data-part="list"]'),
    end: firstOf<HTMLElement>(canvas, '[data-part="end"]'),
  };
};

const moreOf = (canvas: HTMLElement) => ({
  more: firstOf<HTMLButtonElement>(canvas, '[data-part="more-button"]'),
  rest: firstOf<HTMLElement>(canvas, '[data-part="more-list"]'),
});

const inOneLine = (bar: HTMLElement) =>
  waitFor(async () => {
    await expect(boxOf(bar).height).toBe(55);
    await expect(bar.scrollWidth).toBeLessThanOrEqual(bar.clientWidth);
    const middle = boxOf(bar).top + 27.5;
    for (const link of bar.querySelectorAll('a')) {
      if (!link.checkVisibility()) continue;
      await expect(boxOf(link).height).toBe(34);
      await expect(boxOf(link).top + 17).toBeCloseTo(middle, 0);
    }
  });

export default {
  title: 'Compositions/Navigation/AppNav/In a top bar',
  id: 'components-appnav-in-a-top-bar',
  component: AppNavTop,
  parameters: { layout: 'fullscreen' },
};

export const Top = {
  args,
  play: async ({ canvasElement }: Play) => {
    const { bar, list, end } = at(canvasElement, 1440);
    await inOneLine(bar);
    await expect(bar.tagName).toBe('HEADER');
    await expect(getComputedStyle(bar).backgroundColor).toBe(tokenRgb('--ui-color-side'));
    await expect(canvasElement.querySelector('aside')).toBeNull();
    await expect(firstOf(canvasElement, '[data-part="menu-button"]')).not.toBeVisible();
    const name = firstOf<HTMLElement>(canvasElement, '[data-part="app-name"]');
    await expect(boxOf(name).left - boxOf(bar).left).toBe(55);
    await expect(boxOf(list).left - boxOf(name).right).toBeCloseTo(34, 0);
    await expect(boxOf(bar).right - boxOf(end).right).toBeCloseTo(55, 0);
    const current = firstOf<HTMLElement>(list, '[aria-current="page"]');
    await expect(getComputedStyle(current).backgroundColor).toBe(tokenRgb('--ui-color-page'));
    await expect(getComputedStyle(current).fontWeight).toBe('500');
    const [first, second] = [...list.querySelectorAll('a')];
    if (!first || !second) throw new Error('the bar needs 2 links');
    await expect(boxOf(second).left - boxOf(first).right).toBeCloseTo(3, 0);
    await expect(boxOf(firstOf(canvasElement, 'main')).top).toBeCloseTo(boxOf(bar).bottom, 0);
    await userEvent.tab();
    await expect(firstOf(canvasElement, '.ui-frame > a')).toHaveFocus();
    await userEvent.tab();
    await focusRing(first);
    const tool = firstOf<HTMLElement>(end, 'button');
    await expect(tool).toBeVisible();
    tool.focus();
    await userEvent.tab({ shift: true });
    await expect([...list.querySelectorAll('a')].at(-1)).toHaveFocus();
  },
};

export const TopGroups = {
  args: { ...args, nav: fixtures.groups },
  play: async ({ canvasElement }: Play) => {
    const { bar, list } = at(canvasElement, 1440);
    await inOneLine(bar);
    const links = [...list.querySelectorAll<HTMLElement>('a')];
    await expect(links).toHaveLength(5);
    const groups = [...list.querySelectorAll<HTMLElement>('[data-part="group"]')];
    for (const [i, group] of groups.entries()) {
      await expect(firstOf(group, 'p')).not.toBeVisible();
      await expect(firstOf(group, 'ul')).toHaveAccessibleName(['Guides', 'Decisions'][i]);
    }
    for (const [i, link] of links.entries())
      if (i > 0)
        await expect(boxOf(link).left - boxOf(links[i - 1] as HTMLElement).right).toBeCloseTo(3, 0);
    links[0]?.focus();
    for (const link of links.slice(1)) {
      await userEvent.tab();
      await expect(link).toHaveFocus();
    }
  },
};

export const TopMore = {
  args: many,
  play: async ({ canvasElement }: Play) => {
    const { bar, list } = at(canvasElement, 880);
    const { more, rest } = moreOf(canvasElement);
    const all = fixtures.moreLabel?.items.map(({ label }) => label) ?? [];
    await waitFor(() => expect(more).toBeVisible());
    await inOneLine(bar);
    await expect(more).toHaveAccessibleName('More');
    await expect(more).toHaveAttribute('aria-expanded', 'false');
    await expect(more).toHaveAttribute('aria-controls', rest.id);
    const inBar = textsOf(list);
    await expect(inBar).toContain('Orders of all stores');
    await expect(inBar.length).toBeLessThan(all.length);
    await expect(all.filter((label) => inBar.includes(label))).toEqual(inBar);
    at(canvasElement, 1440);
    await waitFor(() => expect(more).not.toBeVisible());
    await expect(textsOf(list)).toEqual(all);
    at(canvasElement, 880);
    await waitFor(() => expect(textsOf(list)).toEqual(inBar));
  },
};

export const TopMoreOpen = {
  args: many,
  play: async ({ canvasElement }: Play) => {
    const { bar, list } = at(canvasElement, 880);
    const { more, rest } = moreOf(canvasElement);
    await waitFor(() => expect(more).toBeVisible());
    await inOneLine(bar);
    more.focus();
    await userEvent.keyboard('{Enter}');
    await expect(more).toHaveAttribute('aria-expanded', 'true');
    await expect(rest).toBeVisible();
    await fillsWithInk(more);
    const all = fixtures.moreLabel?.items.map(({ label }) => label) ?? [];
    const inBar = textsOf(list);
    await expect(textsOf(rest)).toEqual(all.filter((label) => !inBar.includes(label)));
    await expect(boxOf(rest).top).toBeGreaterThanOrEqual(boxOf(more).bottom);
    await expect(boxOf(rest).right).toBeCloseTo(boxOf(more).right, 0);
    await expect(getComputedStyle(rest).backgroundColor).toBe(tokenRgb('--ui-color-surface'));
    const [first, second] = [...rest.querySelectorAll('a')].filter((link) =>
      link.checkVisibility(),
    );
    if (!first || !second) throw new Error('the list needs 2 links');
    await expect(gapBetween(first, second)).toBe(3);
    const { x, y, width, height } = boxOf(first);
    await expect(first.contains(document.elementFromPoint(x + width / 2, y + height / 2))).toBe(
      true,
    );
    await userEvent.tab();
    await focusRing(first);
    await userEvent.keyboard('{Escape}');
    await focusRing(more);
    await expect(rest).not.toBeVisible();
    await fillsQuiet(more);
    await userEvent.keyboard('{Enter}');
    await fillsWithInk(more);
    await userEvent.click(firstOf(canvasElement, 'main'));
    await expect(rest).not.toBeVisible();
    await fillsQuiet(more);
    more.focus();
    await userEvent.keyboard('{Enter}');
    await expect(rest).toBeVisible();
    await fillsWithInk(more);
    await expect(boxOf(bar).height).toBe(55);
  },
};

export const TopLong = {
  args: { ...args, nav: { ...fixtures.long, moreLabel: 'More' } },
  play: async ({ canvasElement }: Play) => {
    const { bar, list, end } = at(canvasElement, 880);
    await waitFor(() => expect(moreOf(canvasElement).more).toBeVisible());
    await inOneLine(bar);
    const current = firstOf<HTMLElement>(list, '[aria-current="page"]');
    const label = firstOf<HTMLElement>(current, 'span:not([data-part])');
    await expect(boxOf(current).right).toBeLessThanOrEqual(boxOf(list).right + 0.5);
    await expect(boxOf(list).right).toBeLessThanOrEqual(boxOf(end).left);
    await expect(getComputedStyle(label).textOverflow).toBe('ellipsis');
    await expect(label.scrollWidth).toBe(label.clientWidth);
    const text = label.textContent;
    label.textContent = `${text} and of the web shop in Sweden and Norway`;
    await waitFor(() => expect(label.scrollWidth).toBeGreaterThan(label.clientWidth));
    await inOneLine(bar);
    await expect(boxOf(list).right).toBeLessThanOrEqual(boxOf(end).left);
    label.textContent = text;
    await waitFor(() => expect(label.scrollWidth).toBe(label.clientWidth));
    await expect(current).toHaveAccessibleName(label.textContent);
  },
};

export const TopNarrow = {
  args: many,
  play: async ({ canvasElement }: Play) => {
    await reflowsAt(canvasElement, 320);
    const { bar, list, end } = at(canvasElement, 390);
    const button = firstOf<HTMLButtonElement>(canvasElement, '[data-part="menu-button"]');
    const { more } = moreOf(canvasElement);
    await expect(boxOf(bar).height).toBe(55);
    await expect(more).not.toBeVisible();
    await expect(end).toBeVisible();
    await expect(firstOf(canvasElement, '[data-part="page-name"]')).toHaveTextContent(
      'Orders of all stores',
    );
    await userEvent.click(button);
    await fillsWithInk(button);
    await userEvent.keyboard('{Escape}');
    await fillsQuiet(button);
    await userEvent.click(button);
    await fillsWithInk(button);
    await userEvent.click(firstOf(canvasElement, 'main'));
    await fillsQuiet(button);
    await userEvent.click(button);
    await fillsWithInk(button);
    await expect(textsOf(list)).toHaveLength(fixtures.moreLabel?.items.length ?? 0);
    await expect(boxOf(list).top).toBeCloseTo(boxOf(bar).bottom, 0);
    await expect(boxOf(list).width).toBeCloseTo(boxOf(bar).width, 0);
  },
};
