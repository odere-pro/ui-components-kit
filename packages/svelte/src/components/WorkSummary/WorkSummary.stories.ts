import { summary, workSummary } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import WorkSummary from './WorkSummary.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { mediaRuleOf } from '@odere-pro/ui-components-kit-test-kit/motion.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = workSummary.fixtures;
const box = (canvas: HTMLElement) => firstOf<HTMLButtonElement>(canvas, 'button.ui-work-summary');

const line = async (
  { canvasElement }: Play,
  fill = 'rgba(0, 0, 0, 0)',
  ink = '--ui-color-muted',
) => {
  const button = box(canvasElement);
  const style = getComputedStyle(button);
  await expect(canvasElement.querySelectorAll('button')).toHaveLength(1);
  await expect(button).toHaveAttribute('type', 'button');
  await expect(button).not.toHaveAttribute('aria-controls');
  await expect(style.fontFamily).toMatch(/^Geist\b/);
  await expect(style.fontSize).toBe('13px');
  await expect(style.lineHeight).toBe('21px');
  await expect(style.columnGap).toBe('8px');
  await expect(style.minHeight).toBe('34px');
  await expect(style.paddingLeft).toBe('13px');
  await expect(style.paddingRight).toBe('13px');
  await expect(style.borderTopLeftRadius).toBe('8px');
  await expect(style.backgroundColor).toBe(fill);
  await expect(style.borderTopWidth).toBe('0px');
  await expect(style.color).toBe(tokenRgb(ink));
  await expect(style.cursor).toBe('pointer');
  const icon = firstOf<SVGElement>(button, ':scope > svg');
  await expect(button.firstElementChild).toBe(icon);
  await expect(icon).toHaveAttribute('aria-hidden', 'true');
  await expect(getComputedStyle(icon).width).toBe('16px');
  await expect(getComputedStyle(icon).color).toBe(tokenRgb(ink));
  for (const dot of button.querySelectorAll('span > span[aria-hidden="true"]'))
    await expect(getComputedStyle(dot).color).toBe(tokenRgb(ink));
  await expect(
    mediaRuleOf('prefers-reduced-motion: reduce', '.ui-work-summary').transition,
  ).toMatch(/^none|all 0s/);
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
  title: 'Components/Agent/WorkSummary',
  id: 'agent-parts-worksummary',
  component: WorkSummary,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    await line(play);
    const button = box(play.canvasElement);
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(button).toHaveAccessibleName(
      '1 min 20 s 6 files read 2 files changed 3 commands Steps',
    );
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
    await line(play, tokenRgb('--ui-color-text'), '--ui-color-page');
    const button = box(play.canvasElement);
    await expect(getComputedStyle(button).printColorAdjust).toBe('exact');
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(getComputedStyle(firstOf(button, ':scope > svg')).rotate).toBe('90deg');
    await toggles(play, false);
  },
};

export const Empty = {
  args: fixtures.empty,
  play: async (play: Play) => {
    await line(play);
    await expect(box(play.canvasElement)).toHaveTextContent(
      '2 s · 0 files read · 0 files changed · 0 commands',
    );
    await expect(box(play.canvasElement)).toHaveAccessibleName(
      '2 s 0 files read 0 files changed 0 commands',
    );
    await expect(box(play.canvasElement).getBoundingClientRect().height).toBe(34);
  },
};

export const Long = {
  args: fixtures.long,
  play: async (play: Play) => {
    play.canvasElement.style.inlineSize = '320px';
    await line(play);
    const rect = box(play.canvasElement).getBoundingClientRect();
    await expect(rect.width).toBeLessThanOrEqual(320);
    await expect(rect.height).toBeGreaterThan(34);
  },
};
