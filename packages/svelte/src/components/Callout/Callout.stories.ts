import { callout } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import Callout from './Callout.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = callout.fixtures;
const slots = { default: '<p>The text of the callout.</p>' };

const look = async ({ canvasElement }: Play) => {
  const box = firstOf<HTMLElement>(canvasElement, '.ui-callout');
  const style = getComputedStyle(box);
  await expect(style.borderLeftWidth).toBe('1px');
  await expect(style.borderLeftColor).toBe(tokenRgb('--ui-color-subtle'));
  await expect(style.paddingLeft).toBe('12px');
  await expect(style.rowGap).toBe('8px');
  await expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)');
  const word = getComputedStyle(firstOf(box, 'p > span'));
  await expect(word.fontWeight).toBe('500');
  await expect(word.color).toBe(tokenRgb('--ui-color-text'));
  const icon = firstOf<SVGElement>(box, 'p > svg');
  await expect(icon.getBoundingClientRect().width).toBe(16);
  await expect(icon.getAttribute('aria-hidden')).toBe('true');
  await expect(box.getAttribute('role')).toBe('note');
  await expect(box).toHaveAccessibleName(firstOf(box, 'p > span').textContent ?? '');
};

export default {
  title: 'Components/Text/Callout',
  id: 'components-callout',
  component: Callout,
};

export const Default = { args: { ...fixtures.default, slots }, play: look };

export const Info = { args: { ...fixtures.info, slots }, play: look };

export const Check = { args: { ...fixtures.check, slots }, play: look };

export const Warning = { args: { ...fixtures.warning, slots }, play: look };

export const Error = { args: { ...fixtures.error, slots }, play: look };

export const Help = { args: { ...fixtures.help, slots }, play: look };

export const Long = {
  args: { ...fixtures.long, slots },
  play: async (play: Play) => {
    await look(play);
    play.canvasElement.style.inlineSize = '320px';
    await expect(play.canvasElement.scrollWidth).toBeLessThanOrEqual(320);
  },
};

export const LabelAlone = { args: fixtures.info, play: look };
