import { disclosure } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor } from 'storybook/test';
import Disclosure from '../Disclosure.svelte';
import { firstOf, ruleOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { gapBetween, reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { mediaRuleOf } from '@odere-pro/ui-components-kit-test-kit/motion.ts';
import { focusRing } from '@odere-pro/ui-components-kit-test-kit/nav-page.ts';
import { looksQuiet } from '@odere-pro/ui-components-kit-test-kit/toggle.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import StoryText from '../../../test/StoryText.svelte';

type Play = { canvasElement: HTMLElement };

const { fixtures } = disclosure;
const TRIGGER = '.ui-disclosure > [data-part="trigger"]';
const paragraphs = [
  'The total is the sum of each paid order of the day.',
  'An order that the customer sent back does not count.',
];
const slots = { default: { component: StoryText, props: { paragraphs } } };
const rootOf = (canvas: HTMLElement) => firstOf<HTMLDetailsElement>(canvas, 'details');
const triggerOf = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, TRIGGER);
const chevronOf = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, '[data-part="chevron"]');
const contentOf = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, '[data-part="content"]');

const looksClosed = async (canvas: HTMLElement) => {
  const trigger = triggerOf(canvas);
  await expect(rootOf(canvas).open).toBe(false);
  await expect(contentOf(canvas).checkVisibility()).toBe(false);
  await settled(trigger);
  await expect(looksQuiet(trigger)).toBe(true);
  await expect(getComputedStyle(trigger).color).toBe(tokenRgb('--ui-color-text'));
  await expect(getComputedStyle(chevronOf(canvas)).color).toBe(tokenRgb('--ui-color-muted'));
  await expect(getComputedStyle(chevronOf(canvas)).rotate).toBe('none');
};

const looksOpen = async (canvas: HTMLElement) => {
  const style = getComputedStyle(triggerOf(canvas));
  await expect(rootOf(canvas).open).toBe(true);
  await expect(contentOf(canvas).checkVisibility()).toBe(true);
  await waitFor(() => expect(style.backgroundColor).toBe(tokenRgb('--ui-color-text')));
  await waitFor(() => expect(style.color).toBe(tokenRgb('--ui-color-page')));
  await expect(getComputedStyle(chevronOf(canvas)).color).toBe(style.color);
  await expect(getComputedStyle(chevronOf(canvas)).rotate).toBe('90deg');
};

export default {
  title: 'Components/Actions/Disclosure',
  id: 'components-disclosure',
  component: Disclosure,
};

export const Default = {
  args: { ...fixtures.default, slots },
  play: async ({ canvasElement }: Play) => {
    await looksClosed(canvasElement);
    const trigger = triggerOf(canvasElement);
    const box = trigger.getBoundingClientRect();
    const icon = firstOf(trigger, 'svg').getBoundingClientRect();
    const label = firstOf(trigger, 'span:last-child').getBoundingClientRect();
    await expect(box.height).toBe(34);
    await expect(box.width).toBeLessThan(rootOf(canvasElement).getBoundingClientRect().width);
    await expect(getComputedStyle(trigger).fontSize).toBe('16px');
    await expect([icon.width, icon.left - box.left]).toEqual([16, 13]);
    await expect(Math.round(label.left - icon.right)).toBe(8);
    canvasElement.dir = 'rtl';
    await expect(getComputedStyle(chevronOf(canvasElement)).scale).toBe('-1 1');
    canvasElement.removeAttribute('dir');
    const hover = ruleOf('.ui-disclosure:not([open]) > [data-part="trigger"]:hover');
    await expect(hover.background).toBe('var(--ui-color-fill-quiet-hover)');
    const held = ruleOf('.ui-disclosure:not([open]) > [data-part="trigger"]:active');
    await expect(held.background).toBe('var(--ui-color-fill-quiet-pressed)');
    const touch = mediaRuleOf('pointer: coarse', TRIGGER);
    await expect(touch.getPropertyValue('min-block-size')).toBe('var(--ui-height-large)');
  },
};

export const Open = {
  tags: ['visual-print'],
  args: { ...fixtures.open, slots },
  play: async ({ canvasElement }: Play) => {
    await looksOpen(canvasElement);
    const text = firstOf(contentOf(canvasElement), 'p');
    await expect(gapBetween(triggerOf(canvasElement), text)).toBe(13);
    canvasElement.dir = 'rtl';
    await expect(getComputedStyle(chevronOf(canvasElement)).scale).toBe('none');
    canvasElement.removeAttribute('dir');
  },
};

export const Long = {
  tags: ['visual-narrow'],
  args: { ...fixtures.long, slots },
  play: async ({ canvasElement }: Play) => {
    await reflowsAt(canvasElement, 320);
    const box = triggerOf(canvasElement).getBoundingClientRect();
    const icon = firstOf(canvasElement, 'svg').getBoundingClientRect();
    await expect(box.height).toBeGreaterThan(55);
    await expect(Math.round(icon.top + icon.height / 2 - box.top)).toBe(17);
    canvasElement.style.removeProperty('inline-size');
  },
};

export const Keyboard = {
  tags: ['visual-none'],
  args: { ...fixtures.default, slots },
  play: async ({ canvasElement }: Play) => {
    const inside = document.createElement('button');
    inside.textContent = 'Count again';
    contentOf(canvasElement).append(inside);
    await userEvent.tab();
    await focusRing(triggerOf(canvasElement));
    inside.focus();
    await expect(triggerOf(canvasElement)).toHaveFocus();
    await userEvent.click(triggerOf(canvasElement));
    await looksOpen(canvasElement);
    await expect(triggerOf(canvasElement)).toHaveFocus();
    await userEvent.tab();
    await expect(inside).toHaveFocus();
    triggerOf(canvasElement).click();
    await looksClosed(canvasElement);
    inside.remove();
  },
};
