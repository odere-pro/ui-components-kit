import { summary, workSummary } from '@odere-pro/core';
import { expect, userEvent } from 'storybook/test';
import WorkSummary from './WorkSummary.astro';
import { firstOf, tokenRgb } from '@odere-pro/test-kit/computed.ts';
import { mediaRuleOf } from '@odere-pro/test-kit/motion.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = workSummary.fixtures;
const root = (canvas: HTMLElement) => firstOf<HTMLDivElement>(canvas, 'div.ui-work-summary');
const box = (canvas: HTMLElement) => firstOf<HTMLButtonElement>(root(canvas), ':scope > button');

const line = async ({ canvasElement }: Play) => {
  const summaryLine = root(canvasElement);
  const style = getComputedStyle(summaryLine);
  await expect(summaryLine.querySelectorAll('button')).toHaveLength(1);
  await expect(style.fontFamily).toMatch(/^Geist\b/);
  await expect(style.fontSize).toBe('13px');
  await expect(style.lineHeight).toBe('21px');
  await expect(style.columnGap).toBe('8px');
  await expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)');
  await expect(style.borderTopWidth).toBe('0px');
  await expect(style.color).toBe(tokenRgb('--ui-color-text'));
  for (const item of summaryLine.querySelectorAll<HTMLSpanElement>(':scope > span'))
    await expect(getComputedStyle(item).color).toBe(tokenRgb('--ui-color-text'));
  const button = box(canvasElement);
  const look = getComputedStyle(button);
  await expect(button).toHaveAttribute('type', 'button');
  await expect(button).not.toHaveAttribute('aria-controls');
  await expect(button).toHaveAccessibleName(button.textContent?.trim() ?? '');
  await expect(button.getBoundingClientRect().height).toBe(34);
  await expect(look.paddingLeft).toBe('12px');
  await expect(look.borderTopLeftRadius).toBe('8px');
  await expect(look.backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
  await expect(look.color).toBe(tokenRgb('--ui-color-text'));
  const icon = firstOf<SVGElement>(button, ':scope > svg');
  await expect(icon).toHaveAttribute('aria-hidden', 'true');
  await expect(icon.getBoundingClientRect().width).toBe(16);
  await expect(getComputedStyle(icon).color).toBe(tokenRgb('--ui-color-muted'));
  await expect(mediaRuleOf('prefers-reduced-motion: reduce', '.ui-button').transition).toMatch(
    /^none|all 0s/,
  );
};

const toggles = async ({ canvasElement }: Play, open: boolean) => {
  const button = box(canvasElement);
  if (!button.hasAttribute('data-ui-bound')) summary.bindSummaries(canvasElement);
  const seen: unknown[] = [];
  canvasElement.addEventListener('summaryToggle', (event) =>
    seen.push((event as CustomEvent<{ open: boolean }>).detail),
  );
  const before = button.getAttribute('aria-expanded');
  await userEvent.click(button);
  await expect(seen).toEqual([{ open }]);
  await expect(button).toHaveAttribute('aria-expanded', before ?? '');
};

export default {
  title: 'Agent parts/WorkSummary',
  component: WorkSummary,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    await line(play);
    const button = box(play.canvasElement);
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(button).toHaveAccessibleName('Steps');
    await expect(getComputedStyle(firstOf(button, ':scope > svg')).rotate).toBe('none');
    await userEvent.tab();
    await expect(button).toHaveFocus();
    const ring = getComputedStyle(button);
    await expect(ring.outlineStyle).toBe('solid');
    await expect(ring.outlineWidth).toBe('2px');
    await expect(ring.outlineOffset).toBe('2px');
    await expect(ring.outlineColor).toBe(tokenRgb('--ui-color-focus'));
    await toggles(play, true);
  },
};

export const Open = {
  args: fixtures.open,
  play: async (play: Play) => {
    await line(play);
    const button = box(play.canvasElement);
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(getComputedStyle(firstOf(button, ':scope > svg')).rotate).toBe('180deg');
    await toggles(play, false);
  },
};

export const Empty = {
  args: fixtures.empty,
  play: async (play: Play) => {
    await line(play);
    await expect(root(play.canvasElement)).toHaveTextContent(
      '0 files read 0 files changed 0 commands 2 s Steps',
    );
  },
};

export const Long = {
  args: fixtures.long,
  play: async (play: Play) => {
    play.canvasElement.style.inlineSize = '320px';
    await line(play);
    const rect = root(play.canvasElement).getBoundingClientRect();
    await expect(rect.width).toBeLessThanOrEqual(320);
    await expect(rect.height).toBeGreaterThan(34);
  },
};
