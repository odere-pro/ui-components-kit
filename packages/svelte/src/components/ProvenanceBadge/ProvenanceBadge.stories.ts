import { provenanceBadge } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import ProvenanceBadge from './ProvenanceBadge.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = provenanceBadge.fixtures;
const box = (root: HTMLElement) => firstOf<HTMLSpanElement>(root, '.ui-provenance-badge');

const look = async ({ canvasElement }: Play) => {
  const root = box(canvasElement);
  const style = getComputedStyle(root);
  await expect(style.fontFamily).toMatch(/^Geist\b/);
  await expect(style.fontSize).toBe('13px');
  await expect(style.fontWeight).toBe('400');
  await expect(style.lineHeight).toBe('21px');
  await expect(style.columnGap).toBe('5px');
  await expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)');
  await expect(style.borderTopWidth).toBe('1px');
  await expect(style.borderTopColor).toBe(tokenRgb('--ui-color-line'));
  await expect(style.borderTopLeftRadius).toBe('5px');
  await expect(style.paddingLeft).toBe('7px');
  await expect(style.paddingRight).toBe('7px');
  const words = firstOf<HTMLSpanElement>(root, ':scope > span');
  await expect(getComputedStyle(words).color).toBe(tokenRgb('--ui-color-muted'));
  const icon = firstOf<SVGElement>(root, ':scope > svg');
  await expect(icon).toHaveAttribute('aria-hidden', 'true');
  await expect(icon.getBoundingClientRect().width).toBe(16);
  await expect(getComputedStyle(icon).color).toBe(tokenRgb('--ui-color-muted'));
  await expect(
    Math.abs(icon.getBoundingClientRect().top - words.getBoundingClientRect().top),
  ).toBeLessThanOrEqual(1);
  await expect(root.tabIndex).toBe(-1);
  await expect(root).not.toHaveAttribute('role');
};

const wordsOnOneLine = async ({ canvasElement }: Play) => {
  const text = firstOf<HTMLSpanElement>(box(canvasElement), ':scope > span').firstChild as Text;
  const range = document.createRange();
  range.setStart(text, 0);
  range.setEnd(text, 'Written by'.length);
  await expect(range.toString()).toBe('Written by');
  await expect(range.getClientRects()).toHaveLength(1);
};

export default {
  title: 'Components/Agent/ProvenanceBadge',
  id: 'agent-parts-provenancebadge',
  component: ProvenanceBadge,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    await look(play);
    await expect(box(play.canvasElement)).toHaveTextContent('Written by agent-2');
    await expect(box(play.canvasElement).getBoundingClientRect().height).toBe(23);
  },
};

export const Long = {
  args: fixtures.long,
  play: async (play: Play) => {
    play.canvasElement.style.inlineSize = '320px';
    await look(play);
    const rect = box(play.canvasElement).getBoundingClientRect();
    await expect(rect.width).toBeLessThanOrEqual(320);
    await expect(rect.height).toBeGreaterThan(23);
    await wordsOnOneLine(play);
  },
};

export const LongestName = {
  args: { ...fixtures.default, agent: 'a'.repeat(102) },
  play: async (play: Play) => {
    play.canvasElement.style.inlineSize = '320px';
    await look(play);
    const badge = box(play.canvasElement);
    await expect(badge.getBoundingClientRect().width).toBeLessThanOrEqual(320);
    await expect(badge.scrollWidth).toBeLessThanOrEqual(badge.clientWidth);
    await wordsOnOneLine(play);
  },
};
