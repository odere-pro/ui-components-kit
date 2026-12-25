import { badge } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import Badge from '../Badge.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = badge.fixtures;
const box = (root: HTMLElement) => firstOf<HTMLSpanElement>(root, '.ui-badge');

const shape = async ({ canvasElement }: Play) => {
  const style = getComputedStyle(box(canvasElement));
  await expect(style.borderTopLeftRadius).toBe('5px');
  await expect(style.borderTopWidth).toBe('1px');
  await expect(style.borderTopColor).toBe(tokenRgb('--ui-color-line'));
  await expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)');
  await expect(style.paddingLeft).toBe('7px');
  await expect(style.columnGap).toBe('5px');
  await expect(style.fontSize).toBe('13px');
  await expect(style.fontWeight).toBe('400');
  await expect(style.lineHeight).toBe('19px');
  await expect(style.fontFamily).toMatch(/^Geist\b/);
  const { height } = box(canvasElement).getBoundingClientRect();
  await expect(height).toBeGreaterThanOrEqual(21);
  await expect((height - 2) % 19).toBe(0);
};

const marked = (token: string) => async (play: Play) => {
  await shape(play);
  await expect(getComputedStyle(box(play.canvasElement)).color).toBe(tokenRgb('--ui-color-text'));
  const mark = firstOf<HTMLSpanElement>(play.canvasElement, '.ui-badge > [aria-hidden]');
  const style = getComputedStyle(mark);
  await expect(mark.getAttribute('aria-hidden')).toBe('true');
  await expect(style.width).toBe('5px');
  await expect(style.height).toBe('5px');
  await expect(style.borderTopLeftRadius).toBe('0px');
  await expect(style.backgroundColor).toBe(tokenRgb(token));
};

const unmarked = async (play: Play) => {
  await shape(play);
  await expect(getComputedStyle(box(play.canvasElement)).color).toBe(tokenRgb('--ui-color-muted'));
  await expect(play.canvasElement.querySelector('.ui-badge > [aria-hidden]')).toBeNull();
};

export default {
  title: 'Components/Status/Badge',
  id: 'components-badge',
  component: Badge,
};

export const Default = { args: fixtures.default, play: unmarked };

export const Pass = { args: fixtures.pass, play: marked('--ui-color-agent-done') };

export const Fail = { args: fixtures.fail, play: marked('--ui-color-agent-error') };

export const Warn = { args: fixtures.warn, play: marked('--ui-color-agent-waiting-for-input') };

export const Neutral = { args: fixtures.neutral, play: unmarked };

export const Long = {
  args: fixtures.long,
  play: async (play: Play) => {
    await marked('--ui-color-agent-waiting-for-input')(play);
    play.canvasElement.style.inlineSize = '320px';
    const rect = box(play.canvasElement).getBoundingClientRect();
    await expect(rect.width).toBeLessThanOrEqual(320);
    await expect(rect.height).toBeGreaterThan(21);
  },
};

export const LongWord = {
  tags: ['visual-narrow'],
  args: { label: 'Donaudampfschifffahrtsgesellschaftskapitaenswitwe', tone: 'warn' },
  play: async (play: Play) => {
    const { canvasElement } = play;
    canvasElement.style.inlineSize = '320px';
    await marked('--ui-color-agent-waiting-for-input')(play);
    const badge = box(canvasElement);
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(320);
    await expect(badge.scrollWidth).toBeLessThanOrEqual(badge.clientWidth);
    await expect(badge.getBoundingClientRect().height).toBeGreaterThan(21);
  },
};
