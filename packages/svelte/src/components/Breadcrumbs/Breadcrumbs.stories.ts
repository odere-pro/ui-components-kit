import { breadcrumbs } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import { firstOf, ruleOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { mediaRuleOf } from '@odere-pro/ui-components-kit-test-kit/motion.ts';
import { focusRing } from '@odere-pro/ui-components-kit-test-kit/nav-page.ts';
import Breadcrumbs from './Breadcrumbs.svelte';

type Play = { canvasElement: HTMLElement };

const { fixtures } = breadcrumbs;
const LINK = '.ui-breadcrumbs .ui-link';
const linksOf = (canvas: HTMLElement) => [...canvas.querySelectorAll<HTMLElement>(LINK)];
const shown = (canvas: HTMLElement, part: string) =>
  [...canvas.querySelectorAll<HTMLElement>(`[data-part="${part}"]`)].filter(
    (element) => element.getClientRects().length > 0,
  );
const levels = (canvas: HTMLElement) =>
  shown(canvas, 'level').map((level) => level.textContent.trim());

const looks = async (canvas: HTMLElement) => {
  for (const link of linksOf(canvas).filter((each) => each.getClientRects().length > 0)) {
    const style = getComputedStyle(link);
    await expect(style.color).toBe(tokenRgb('--ui-color-muted'));
    await expect(style.textDecorationLine).toBe('none');
    await expect(style.fontSize).toBe('13px');
    await expect(link.getBoundingClientRect().height).toBeGreaterThanOrEqual(24);
  }
  for (const current of shown(canvas, 'current'))
    await expect(getComputedStyle(current).color).toBe(tokenRgb('--ui-color-text'));
};

const onlyTheLevelAbove = async (canvas: HTMLElement, name: string) => {
  await reflowsAt(canvas, 320);
  await expect(levels(canvas)).toEqual([name]);
  await expect(shown(canvas, 'back')).toHaveLength(1);
  await expect(shown(canvas, 'divider')).toHaveLength(0);
  await looks(canvas);
};

export default {
  title: 'Compositions/Navigation/Breadcrumbs',
  id: 'components-breadcrumbs',
  component: Breadcrumbs,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await expect(firstOf(canvasElement, 'nav')).toHaveAccessibleName('Path');
    await expect(levels(canvasElement)).toEqual(['Stores', 'Malmö', 'Opening hours']);
    await expect(shown(canvasElement, 'divider')).toHaveLength(2);
    await expect(shown(canvasElement, 'back')).toHaveLength(0);
    await looks(canvasElement);
    const divider = firstOf<HTMLElement>(canvasElement, '[data-part="divider"]');
    const icon = firstOf(divider, 'svg').getBoundingClientRect();
    const [first, second] = linksOf(canvasElement).map((link) => link.getBoundingClientRect());
    await expect(icon.width).toBe(16);
    await expect(Math.round(icon.left - (first?.right ?? 0))).toBe(8);
    await expect(Math.round((second?.left ?? 0) - icon.right)).toBe(8);
    await expect(ruleOf(`${LINK}:hover`).color).toBe('var(--ui-color-text)');
    const touch = mediaRuleOf('pointer: coarse', LINK);
    await expect(touch.getPropertyValue('min-block-size')).toBe('var(--ui-height-control)');
  },
};

export const InBar = {
  args: fixtures.inBar,
  play: async ({ canvasElement }: Play) => {
    const path = firstOf<HTMLElement>(canvasElement, 'nav');
    await expect(getComputedStyle(path).marginBlockEnd).toBe('0px');
    await looks(canvasElement);
  },
};

export const Narrow = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await onlyTheLevelAbove(canvasElement, 'Malmö');
    const back = firstOf(canvasElement, '[data-part="back"] svg').getBoundingClientRect();
    const link = linksOf(canvasElement)[1] as HTMLElement;
    await expect(Math.round(link.getBoundingClientRect().left - back.right)).toBe(8);
    await userEvent.tab();
    await focusRing(link);
    await userEvent.tab();
    await expect(firstOf(canvasElement, 'nav').contains(document.activeElement)).toBe(false);
    link.blur();
  },
};

export const OnlyCurrent = {
  args: fixtures.onlyCurrent,
  play: async ({ canvasElement }: Play) => {
    await expect(levels(canvasElement)).toEqual(['Stores']);
    await reflowsAt(canvasElement, 320);
    await expect(levels(canvasElement)).toEqual(['Stores']);
    await looks(canvasElement);
  },
};

export const Long = {
  tags: ['visual-narrow', 'visual-print'],
  args: fixtures.long,
  play: async ({ canvasElement }: Play) => {
    await onlyTheLevelAbove(canvasElement, 'Opening hours and days off');
    await reflowsAt(canvasElement, 600);
    await expect(levels(canvasElement)).toEqual(fixtures.long?.items.map((item) => item.label));
    await expect(shown(canvasElement, 'back')).toHaveLength(0);
    const tops = shown(canvasElement, 'level').map((level) => level.getBoundingClientRect().top);
    await expect(new Set(tops).size).toBeGreaterThan(1);
    await looks(canvasElement);
    canvasElement.style.removeProperty('inline-size');
  },
};

export const RightToLeft = {
  tags: ['visual-none'],
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    canvasElement.dir = 'rtl';
    const icon = firstOf(canvasElement, '[data-part="divider"] svg');
    await expect(getComputedStyle(icon).scale).toBe('-1 1');
    canvasElement.removeAttribute('dir');
    await expect(getComputedStyle(icon).scale).toBe('none');
  },
};
