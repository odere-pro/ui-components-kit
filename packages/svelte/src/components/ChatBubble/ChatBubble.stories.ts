import { chatBubble } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import ChatBubble from './ChatBubble.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { mediaRuleOf, playSeconds } from '@odere-pro/ui-components-kit-test-kit/motion.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = chatBubble.fixtures;
const slots = { default: '<p>Count only the open orders.</p>' };
const word = 'a-branch-with-a-long-name-for-the-weekly-report-of-each-store-in-the-north-region';
const longText = `Count only the open orders of the last week, and leave the closed orders out of the report. Then compare the totals with the week before, and name each store with a change of more than 10 orders. Put the result in the branch ${word} and open a pull request, so the team can read it on Monday before the meeting of the stores.`;
const newBubble = '.ui-chat-bubble[data-new] > [data-part="bubble"]';

const look = async ({ canvasElement }: Play) => {
  const root = firstOf<HTMLElement>(canvasElement, '.ui-chat-bubble');
  const bubble = firstOf<HTMLElement>(root, '[data-part="bubble"]');
  const style = getComputedStyle(bubble);
  await expect(style.backgroundColor).toBe(tokenRgb('--ui-color-surface'));
  await expect(style.color).toBe(tokenRgb('--ui-color-text'));
  await expect(style.padding).toBe('5px 13px');
  await expect(style.borderTopWidth).toBe('0px');
  await expect(style.borderTopLeftRadius).toBe('13px');
  await expect(style.fontSize).toBe('16px');
  for (const animation of bubble.getAnimations()) animation.finish();
  const outer = root.getBoundingClientRect();
  const inner = bubble.getBoundingClientRect();
  await expect(Math.abs(inner.right - outer.right)).toBeLessThan(0.5);
  await expect(inner.width).toBeLessThanOrEqual(outer.width * 0.8 + 0.5);
};

export default {
  title: 'Components/Agent/ChatBubble',
  id: 'components-chatbubble',
  component: ChatBubble,
};

export const Default = {
  args: { ...fixtures.default, slots },
  play: async (play: Play) => {
    await look(play);
    const bubble = firstOf<HTMLElement>(play.canvasElement, '[data-part="bubble"]');
    await expect(bubble.getBoundingClientRect().height).toBe(36);
    await expect(bubble).toHaveTextContent('You Count only the open orders.');
    await expect(bubble.getAnimations()).toHaveLength(0);
  },
};

export const IsNew = {
  args: { ...fixtures.isNew, slots },
  play: async (play: Play) => {
    const bubble = firstOf<HTMLElement>(play.canvasElement, '[data-part="bubble"]');
    const style = getComputedStyle(bubble);
    await expect(style.animationName).toBe('ui-chat-bubble-enter');
    await expect(style.animationDuration).toBe('0.2s');
    await expect(style.animationIterationCount).toBe('1');
    await expect(playSeconds(bubble)).toBeLessThanOrEqual(0.2);
    await expect(mediaRuleOf('prefers-reduced-motion: reduce', newBubble).animationName).toBe(
      'none',
    );
    await look(play);
  },
};

export const Long = {
  args: { ...fixtures.long, slots: { default: `<p>${longText}</p>` } },
  play: async (play: Play) => {
    await reflowsAt(play.canvasElement, 320);
    await look(play);
  },
};

export const Lines = {
  args: {
    ...fixtures.default,
    slots: { default: '<p>Count the orders.\nThen write the report.</p><p>Start now.</p>' },
  },
  play: async (play: Play) => {
    await look(play);
    const [first, second] = play.canvasElement.querySelectorAll('p');
    await expect(first?.getBoundingClientRect().height).toBe(52);
    const gap =
      (second?.getBoundingClientRect().top ?? 0) - (first?.getBoundingClientRect().bottom ?? 0);
    await expect(gap).toBe(8);
  },
};
