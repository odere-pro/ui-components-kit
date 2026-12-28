import { pageFoot } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { gapBetween, reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { mediaRuleOf } from '@odere-pro/ui-components-kit-test-kit/motion.ts';
import { focusRing, leavePage } from '@odere-pro/ui-components-kit-test-kit/nav-page.ts';
import PageFoot from './PageFoot.svelte';

type Play = { canvasElement: HTMLElement };

const { fixtures } = pageFoot;
const partOf = (canvas: HTMLElement, part: string) =>
  firstOf<HTMLElement>(canvas, `[data-part="${part}"]`);
const linksOf = (canvas: HTMLElement) => [...canvas.querySelectorAll<HTMLElement>('.ui-link')];

const looks = async (canvas: HTMLElement) => {
  const root = getComputedStyle(partOf(canvas, 'root'));
  await expect(root.color).toBe(tokenRgb('--ui-color-muted'));
  await expect(root.fontSize).toBe('13px');
  await expect(root.lineHeight).toBe('21px');
  await expect(root.borderTopWidth).toBe('1px');
  await expect(root.borderTopColor).toBe(tokenRgb('--ui-color-line'));
  for (const link of linksOf(canvas))
    await expect(link.getBoundingClientRect().height).toBeGreaterThanOrEqual(24);
};

export default {
  title: 'Compositions/Content/PageFoot',
  id: 'components-pagefoot',
  component: PageFoot,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await looks(canvasElement);
    const root = partOf(canvasElement, 'root').getBoundingClientRect();
    const [name, version, top] = ['name', 'version', 'top'].map((part) =>
      partOf(canvasElement, part).getBoundingClientRect(),
    );
    await expect(Math.round((name?.top ?? 0) - root.top)).toBe(22);
    await expect(Math.round((version?.left ?? 0) - (name?.right ?? 0))).toBe(21);
    await expect(Math.round((top?.left ?? 0) - (version?.right ?? 0))).toBe(21);
    await expect(partOf(canvasElement, 'version')).toHaveTextContent(
      'Built from commit a1b2c3d of 2026-12-28',
    );
    const touch = mediaRuleOf('pointer: coarse', '.ui-page-foot .ui-link');
    await expect(touch.getPropertyValue('min-block-size')).toBe('var(--ui-height-large)');
  },
};

export const NoVersion = {
  args: fixtures.noVersion,
  play: async ({ canvasElement }: Play) => {
    await looks(canvasElement);
    await expect(canvasElement.querySelector('time')).toBeNull();
    await expect(linksOf(canvasElement)).toHaveLength(1);
  },
};

export const Narrow = {
  tags: ['visual-narrow', 'visual-print'],
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await reflowsAt(canvasElement, 320);
    await looks(canvasElement);
    const [name, version] = ['name', 'version'].map((part) => partOf(canvasElement, part));
    await expect(gapBetween(name as HTMLElement, version as HTMLElement)).toBe(8);
    canvasElement.style.removeProperty('inline-size');
  },
};

export const ToTheTop = {
  tags: ['visual-none'],
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const start = document.createElement('h1');
    start.id = 'top';
    start.tabIndex = -1;
    start.textContent = 'Orders guide';
    canvasElement.prepend(start);
    await userEvent.tab();
    await focusRing(linksOf(canvasElement)[0] as HTMLElement);
    await userEvent.tab();
    await expect(partOf(canvasElement, 'top')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(start).toHaveFocus();
    leavePage(start);
  },
};
