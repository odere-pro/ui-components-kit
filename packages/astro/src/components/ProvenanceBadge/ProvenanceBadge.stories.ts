import { provenanceBadge } from '@odere-pro/core';
import { expect } from 'storybook/test';
import ProvenanceBadge from './ProvenanceBadge.astro';
import { firstOf, tokenRgb } from '@odere-pro/test-kit/computed.ts';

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
  await expect(style.columnGap).toBe('8px');
  await expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)');
  await expect(style.borderTopWidth).toBe('0px');
  const [words, name] = [...root.querySelectorAll<HTMLSpanElement>(':scope > span')];
  await expect(getComputedStyle(words as Element).color).toBe(tokenRgb('--ui-color-muted'));
  await expect(getComputedStyle(name as Element).color).toBe(tokenRgb('--ui-color-text'));
  const icon = firstOf<SVGElement>(root, ':scope > svg');
  await expect(icon).toHaveAttribute('aria-hidden', 'true');
  await expect(icon.getBoundingClientRect().width).toBe(16);
  await expect(getComputedStyle(icon).color).toBe(tokenRgb('--ui-color-muted'));
  await expect(
    Math.abs(icon.getBoundingClientRect().top - (words as Element).getBoundingClientRect().top),
  ).toBeLessThanOrEqual(1);
  await expect(root.tabIndex).toBe(-1);
  await expect(root).not.toHaveAttribute('role');
};

export default {
  title: 'Agent parts/ProvenanceBadge',
  component: ProvenanceBadge,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    await look(play);
    await expect(box(play.canvasElement)).toHaveTextContent('Written by agent-2');
  },
};

export const Long = {
  args: fixtures.long,
  play: async (play: Play) => {
    play.canvasElement.style.inlineSize = '320px';
    await look(play);
    const rect = box(play.canvasElement).getBoundingClientRect();
    await expect(rect.width).toBeLessThanOrEqual(320);
    await expect(rect.height).toBeGreaterThan(21);
  },
};
