import { appNav, appNavList } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import AppNav from '../AppNav.svelte';
import { firstOf, ruleOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { gapBetween, reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { mediaRuleOf } from '@odere-pro/ui-components-kit-test-kit/motion.ts';
import { focusRing } from '@odere-pro/ui-components-kit-test-kit/nav-page.ts';

type Play = { canvasElement: HTMLElement };

const { fixtures } = appNav;
const linksOf = (canvas: HTMLElement) => [...canvas.querySelectorAll<HTMLElement>('li > a')];

const list = async (canvas: HTMLElement) => {
  const nav = firstOf<HTMLElement>(canvas, 'nav.ui-app-nav');
  await expect(nav).toHaveAttribute('aria-label', 'Pages');
  await expect(firstOf(canvas, '[data-part="menu-button"]')).not.toBeVisible();
  const [first, second] = linksOf(canvas);
  if (!first || !second) throw new Error('the list needs 2 links');
  const style = getComputedStyle(first);
  await expect(style.fontFamily).toMatch(/^Geist\b/);
  await expect(style.fontSize).toBe('16px');
  await expect(style.lineHeight).toBe('26px');
  await expect(style.padding).toBe('3px 8px');
  await expect(style.borderRadius).toBe('8px');
  await expect(style.color).toBe(tokenRgb('--ui-color-muted'));
  await expect(style.textDecorationLine).toBe('none');
  await expect(first.getBoundingClientRect().height).toBe(34);
  await expect(gapBetween(first, second)).toBe(3);
};

const currentPage = async (canvas: HTMLElement) => {
  const current = canvas.querySelectorAll('[aria-current="page"]');
  await expect(current).toHaveLength(1);
  const style = getComputedStyle(firstOf(canvas, '[aria-current="page"]'));
  await expect(style.backgroundColor).toBe(tokenRgb('--ui-color-page'));
  await expect(style.color).toBe(tokenRgb('--ui-color-text'));
  await expect(style.fontWeight).toBe('500');
};

export default {
  title: 'Compositions/Navigation/AppNav',
  id: 'components-appnav',
  component: AppNav,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await list(canvasElement);
    await currentPage(canvasElement);
    const name = firstOf<HTMLElement>(canvasElement, '[data-part="app-name"]');
    await expect(getComputedStyle(name).textTransform).toBe('uppercase');
    await expect(getComputedStyle(name).marginInline).toBe('8px');
    await expect(gapBetween(name, firstOf(canvasElement, 'ul'))).toBe(24);
    const icon = firstOf<SVGElement>(canvasElement, 'li svg');
    await expect(getComputedStyle(icon).width).toBe('20px');
    await expect(ruleOf('.ui-app-nav a:hover').background).toBe('var(--ui-color-fill-quiet)');
    await expect(mediaRuleOf('prefers-reduced-motion: reduce', '.ui-app-nav a').transition).toMatch(
      /^none|all 0s/,
    );
    const [first, second] = linksOf(canvasElement);
    await userEvent.tab();
    await focusRing(first as HTMLElement);
    await userEvent.tab();
    await expect(second).toHaveFocus();
  },
};

export const NoCurrent = {
  args: fixtures.noCurrent,
  play: async ({ canvasElement }: Play) => {
    await list(canvasElement);
    await expect(canvasElement.querySelector('[aria-current]')).toBeNull();
  },
};

export const NoIcons = {
  args: fixtures.noIcons,
  play: async ({ canvasElement }: Play) => {
    await list(canvasElement);
    await expect(canvasElement.querySelector('li svg')).toBeNull();
  },
};

export const Counts = {
  args: fixtures.counts,
  play: async ({ canvasElement }: Play) => {
    await list(canvasElement);
    const [count, large] = canvasElement.querySelectorAll<HTMLElement>('[data-part="count"]');
    if (!count || !large) throw new Error('2 links have a count');
    const link = firstOf<HTMLElement>(canvasElement, '[aria-current="page"]');
    await expect(link).toHaveAccessibleName('Chats 3');
    await expect(getComputedStyle(count).fontSize).toBe('13px');
    await expect(getComputedStyle(large).color).toBe(tokenRgb('--ui-color-muted'));
    const right = (element: Element) => element.getBoundingClientRect().right;
    await expect(right(link) - right(count)).toBe(8);
    await expect(right(large)).toBe(right(count));
  },
};

export const ButtonItem = {
  args: fixtures.buttonItem,
  play: async ({ canvasElement }: Play) => {
    await list(canvasElement);
    const nav = firstOf<HTMLElement>(canvasElement, '[data-ui-app-nav]');
    if (!nav.hasAttribute('data-ui-bound')) appNavList.bindAppNavs(canvasElement);
    const button = firstOf<HTMLButtonElement>(canvasElement, 'li > button');
    const link = linksOf(canvasElement)[0] as HTMLElement;
    const looks = ({ color, padding, font, blockSize, inlineSize }: CSSStyleDeclaration) =>
      [color, padding, font, blockSize, inlineSize].join();
    await expect(looks(getComputedStyle(button))).toBe(looks(getComputedStyle(link)));
    const seen: unknown[] = [];
    const hears = (event: Event) => seen.push((event as CustomEvent<unknown>).detail);
    canvasElement.addEventListener('chooseItem', hears);
    await userEvent.click(button);
    canvasElement.removeEventListener('chooseItem', hears);
    await expect(seen).toEqual([{ value: 'new-order' }]);
    button.blur();
  },
};

export const MoreLabel = {
  args: fixtures.moreLabel,
  play: async ({ canvasElement }: Play) => {
    await list(canvasElement);
    await currentPage(canvasElement);
    await expect(firstOf(canvasElement, '[data-part="more"]')).not.toBeVisible();
  },
};

export const Groups = {
  args: fixtures.groups,
  play: async ({ canvasElement }: Play) => {
    const [alone, install, backup] = linksOf(canvasElement) as [
      HTMLElement,
      HTMLElement,
      HTMLElement,
    ];
    await expect(gapBetween(alone, install)).toBe(3 + 21 + 21 + 5);
    await expect(gapBetween(install, backup)).toBe(3);
    await currentPage(canvasElement);
    const groups = [...canvasElement.querySelectorAll<HTMLElement>('[data-part="group"]')];
    const names = ['Guides', 'Decisions'];
    await expect(groups).toHaveLength(2);
    for (const [i, group] of groups.entries()) {
      const heading = firstOf<HTMLElement>(group, 'p');
      const own = firstOf<HTMLElement>(group, 'ul');
      await expect(own).toHaveAccessibleName(names[i]);
      await expect(own.querySelectorAll('a')).toHaveLength(2);
      await expect(getComputedStyle(heading).color).toBe(tokenRgb('--ui-color-muted'));
      await expect(getComputedStyle(heading).textTransform).toBe('uppercase');
      const link = firstOf<HTMLElement>(own, 'a');
      await expect(getComputedStyle(heading).marginInlineStart).toBe(
        getComputedStyle(link).paddingInlineStart,
      );
    }
    await reflowsAt(canvasElement, 240);
  },
};

export const Long = {
  args: fixtures.long,
  play: async ({ canvasElement }: Play) => {
    await currentPage(canvasElement);
    await reflowsAt(canvasElement, 240);
    const label = firstOf<HTMLElement>(
      canvasElement,
      '[aria-current="page"] > span:not([data-part])',
    );
    await expect(label.getBoundingClientRect().height).toBeGreaterThan(26);
    await expect(label.scrollWidth).toBeLessThanOrEqual(label.clientWidth + 1);
  },
};
