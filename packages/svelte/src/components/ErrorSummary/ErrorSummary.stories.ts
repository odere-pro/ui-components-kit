import { errorLinks, errorSummary } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { gapBetween, reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { stopComponentScripts } from '../../test/component-scripts.ts';
import ErrorSummary from './ErrorSummary.svelte';

type Play = { canvasElement: HTMLElement };

const fixtures = errorSummary.fixtures;
const rootOf = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, '.ui-error-summary');
const linksOf = (canvas: HTMLElement) => [...canvas.querySelectorAll('a')];

const look = async (canvas: HTMLElement) => {
  stopComponentScripts();
  errorLinks.bindErrorSummaries(canvas);
  const root = rootOf(canvas);
  const title = firstOf<HTMLElement>(root, '[data-part="title"]');
  const icon = firstOf<SVGElement>(title, 'svg');
  const words = firstOf<HTMLElement>(title, 'span');
  const list = firstOf<HTMLElement>(root, '[data-part="list"]');
  const ink = tokenRgb('--ui-color-text');
  await expect(root).toHaveAccessibleName(words.textContent ?? '');
  await expect(getComputedStyle(root).borderLeftColor).toBe(tokenRgb('--ui-color-subtle'));
  for (const part of [title, icon, ...linksOf(canvas)])
    await expect(getComputedStyle(part).color).toBe(ink);
  await expect(getComputedStyle(title).fontWeight).toBe('500');
  await expect(icon.getBoundingClientRect().width).toBe(16);
  await expect(gapBetween(title, list)).toBe(8);
  await expect(list.getBoundingClientRect().left).toBe(title.getBoundingClientRect().left);
  const items = [...list.children];
  for (const [index, item] of items.entries()) {
    await expect(item.getBoundingClientRect().height).toBeGreaterThanOrEqual(26);
    if (index > 0) await expect(gapBetween(items[index - 1] ?? item, item)).toBe(3);
  }
};

export default {
  title: 'Compositions/Forms/ErrorSummary',
  id: 'components-error-summary',
  component: ErrorSummary,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement: canvas }: Play) => {
    await look(canvas);
    const root = rootOf(canvas);
    errorLinks.focusSummary(root);
    await expect(root).toHaveFocus();
    const style = getComputedStyle(root);
    await expect([style.outlineStyle, style.outlineWidth, style.outlineOffset]).toEqual([
      'solid',
      '2px',
      '2px',
    ]);
    await expect(style.outlineColor).toBe(tokenRgb('--ui-color-focus'));
    await userEvent.tab();
    await expect(linksOf(canvas)[0]).toHaveFocus();
    linksOf(canvas)[0]?.blur();
  },
};

export const One = {
  args: fixtures.one,
  play: async ({ canvasElement: canvas }: Play) => {
    await look(canvas);
    await expect(linksOf(canvas)).toHaveLength(1);
  },
};

export const None = {
  args: fixtures.none,
  tags: ['visual-none'],
  play: async ({ canvasElement: canvas }: Play) => {
    const root = rootOf(canvas);
    await expect(root).not.toBeVisible();
    errorLinks.focusSummary(root);
    await expect(root).not.toHaveFocus();
  },
};

export const Long = {
  args: fixtures.long,
  play: async ({ canvasElement: canvas }: Play) => {
    await reflowsAt(canvas, 320);
    await look(canvas);
    await expect(linksOf(canvas)).toHaveLength(5);
  },
};
