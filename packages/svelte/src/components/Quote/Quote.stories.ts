import { quote } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import Quote from './Quote.svelte';

type Play = { canvasElement: HTMLElement };

const fixtures = quote.fixtures;
const rootOf = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, 'blockquote.ui-quote');

const look = async ({ canvasElement }: Play) => {
  const root = rootOf(canvasElement);
  const style = getComputedStyle(root);
  await expect(style.borderLeftWidth).toBe('1px');
  await expect(style.borderLeftColor).toBe(tokenRgb('--ui-color-subtle'));
  await expect(style.borderRightWidth).toBe('0px');
  await expect(style.paddingLeft).toBe('12px');
  await expect(style.margin).toBe('0px');
  await expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)');
  await expect(style.color).toBe(tokenRgb('--ui-color-text'));
  await expect(firstOf(root, 'p').getBoundingClientRect().height).toBe(
    root.getBoundingClientRect().height,
  );
};

export default {
  title: 'Components/Text/Quote',
  id: 'components-quote',
  component: Quote,
};

export const Default = { args: fixtures.default, play: look };

export const Long = {
  tags: ['visual-narrow'],
  args: fixtures.long,
  play: async (play: Play) => {
    await look(play);
    const { canvasElement } = play;
    canvasElement.style.inlineSize = '320px';
    await expect(rootOf(canvasElement).getBoundingClientRect().height).toBeGreaterThan(26);
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(320);
    canvasElement.style.removeProperty('inline-size');
  },
};

export const Blocks = {
  args: { slots: { default: '<p>Close the door at 18:00.</p><p>Turn on the alarm.</p>' } },
  play: async ({ canvasElement }: Play) => {
    const root = rootOf(canvasElement);
    const [first, second] = [...root.children].map((block) => block.getBoundingClientRect());
    if (!first || !second) throw new Error('the Quote has no 2 paragraphs');
    await expect(first.top).toBe(root.getBoundingClientRect().top);
    await expect(second.top - first.bottom).toBe(8);
    await expect(second.bottom).toBe(root.getBoundingClientRect().bottom);
  },
};
