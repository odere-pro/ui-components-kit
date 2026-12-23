import { compose, composer } from '@odere-pro/core';
import { expect, userEvent, waitFor } from 'storybook/test';
import Composer from './Composer.astro';
import { firstOf, tokenRgb } from '@odere-pro/test-kit/computed.ts';
import { reflowsAt } from '@odere-pro/test-kit/layout.ts';
import { mediaRuleOf, playSeconds } from '@odere-pro/test-kit/motion.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = composer.fixtures;
const part = (root: HTMLElement, name: string) =>
  firstOf<HTMLElement>(root, `[data-part="${name}"]`);
const rootOf = (canvas: HTMLElement) => firstOf<HTMLFormElement>(canvas, '.ui-composer');
const fieldOf = (canvas: HTMLElement) => firstOf<HTMLTextAreaElement>(canvas, 'textarea');
const wordsOf = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, '[role="status"] > span');
const heightOf = (element: Element) => element.getBoundingClientRect().height;

const bind = (canvas: HTMLElement): HTMLFormElement => {
  compose.bindComposers(canvas);
  return rootOf(canvas);
};

const sent = (root: HTMLElement): string[] => {
  const texts: string[] = [];
  root.addEventListener('send', (event) => texts.push((event as CustomEvent).detail.text));
  return texts;
};

const look = async (canvas: HTMLElement) => {
  const box = part(canvas, 'box');
  const style = getComputedStyle(box);
  await expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)');
  await expect(style.borderTopWidth).toBe('1px');
  await expect(style.borderTopColor).toBe(tokenRgb('--ui-color-subtle'));
  await expect(style.borderTopLeftRadius).toBe('13px');
  await expect(heightOf(box)).toBe(55);
  const field = getComputedStyle(fieldOf(canvas));
  await expect(field.fontSize).toBe('16px');
  await expect(field.color).toBe(tokenRgb('--ui-color-text'));
  await expect(heightOf(fieldOf(canvas))).toBe(26);
  for (const button of box.querySelectorAll('button:not([hidden])')) {
    const place = button.getBoundingClientRect();
    await expect([place.width, place.height]).toEqual([34, 34]);
  }
};

export default {
  title: 'Components/Composer',
  component: Composer,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const root = bind(canvasElement);
    await look(canvasElement);
    await expect(fieldOf(canvasElement)).toHaveAccessibleName('Reply to the agent');
    await expect(getComputedStyle(part(root, 'aura-edge')).opacity).toBe('0');
    await expect(getComputedStyle(part(root, 'aura-pulse')).opacity).toBe('0');
    await expect(part(root, 'working-text')).toHaveTextContent('');
    const box = part(root, 'box').getBoundingClientRect();
    const send = firstOf(root, '[data-value="send"]').getBoundingClientRect();
    await expect(box.right - send.right).toBe(8);
  },
};

export const Working = {
  args: fixtures.working,
  play: async ({ canvasElement }: Play) => {
    const root = bind(canvasElement);
    await look(canvasElement);
    const words = wordsOf(canvasElement);
    await expect(getComputedStyle(words).animationIterationCount).toBe('1');
    await expect(playSeconds(words)).toBeLessThanOrEqual(2);
    const line = getComputedStyle(part(root, 'working-text'));
    await expect(line.color).toBe(tokenRgb('--ui-color-muted'));
    for (const name of ['aura-edge', 'aura-pulse']) {
      const [own, ...others] = part(root, name)
        .getAnimations({ subtree: true })
        .filter((animation) => animation instanceof CSSAnimation);
      const ends = [own, ...others].map((one) => Number(one?.effect?.getComputedTiming().endTime));
      await expect(Math.max(...ends)).toBe(5000);
    }
    const stop = firstOf<HTMLButtonElement>(root, '[data-value="stop"]');
    await expect(stop).toBeVisible();
    await expect(stop).toHaveAccessibleName('Stop the agent');
    for (const still of [
      '.ui-composer > [data-part="working-text"] > span',
      '.ui-composer[data-working] [data-part^="aura"]::before',
    ])
      await expect(mediaRuleOf('prefers-reduced-motion: reduce', still).animationName).toBe('none');
  },
};

export const Long = {
  args: fixtures.long,
  play: async ({ canvasElement }: Play) => {
    bind(canvasElement);
    await reflowsAt(canvasElement, 320);
    await expect(heightOf(part(canvasElement, 'working-text'))).toBeGreaterThan(21);
  },
};

export const Keyboard = {
  args: fixtures.working,
  play: async ({ canvasElement }: Play) => {
    const root = bind(canvasElement);
    const texts = sent(root);
    const field = fieldOf(canvasElement);
    await userEvent.click(field);
    await userEvent.type(field, 'Count the orders.{Shift>}{Enter}{/Shift}Then stop.');
    await expect(texts).toEqual([]);
    await expect(heightOf(field)).toBe(52);
    await userEvent.keyboard('{Enter}');
    await expect(texts).toEqual(['Count the orders.\nThen stop.']);
    await expect(field).toHaveValue('');
    await expect(heightOf(field)).toBe(26);
    await expect(field).toHaveFocus();
    const ring = getComputedStyle(part(root, 'box'));
    await expect(ring.outlineWidth).toBe('2px');
    await expect(ring.outlineOffset).toBe('2px');
    await expect(ring.outlineColor).toBe(tokenRgb('--ui-color-focus'));
    await userEvent.tab();
    await expect(firstOf(root, '[data-value="stop"]')).toHaveFocus();
    await expect(getComputedStyle(part(root, 'box')).outlineStyle).toBe('none');
    compose.setWorking(root, undefined);
    await expect(field).toHaveFocus();
    await userEvent.tab();
    await expect(firstOf(root, '[data-value="send"]')).toHaveFocus();
    await userEvent.tab({ shift: true });
    await expect(field).toHaveFocus();
  },
};

export const Writes = {
  args: { ...fixtures.working, attachLabel: 'Attach a file' },
  play: async ({ canvasElement }: Play) => {
    const root = bind(canvasElement);
    const field = fieldOf(canvasElement);
    await userEvent.click(field);
    await userEvent.type(field, 'Count the open orders.');
    await expect(field).toHaveFocus();
    await expect(getComputedStyle(part(root, 'box')).outlineStyle).toBe('solid');
    await waitFor(() => expect(getComputedStyle(part(root, 'aura-edge')).opacity).toBe('0.85'));
  },
};

export const Grown = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const root = bind(canvasElement);
    const field = fieldOf(canvasElement);
    await userEvent.tab();
    await expect(firstOf(root, '[data-value="attach"]')).toHaveFocus();
    await userEvent.tab();
    await expect(field).toHaveFocus();
    field.blur();
    field.value = Array.from({ length: 5 }, (_, line) => `Step ${line + 1}`).join('\n');
    field.dispatchEvent(new Event('input', { bubbles: true }));
    await expect(heightOf(field)).toBe(130);
    await expect(field.scrollHeight).toBe(field.clientHeight);
    field.value += '\nStep 6\nStep 7\nStep 8';
    field.dispatchEvent(new Event('input', { bubbles: true }));
    await expect(heightOf(field)).toBe(130);
    await expect(field.scrollHeight).toBeGreaterThan(field.clientHeight);
    const box = part(root, 'box').getBoundingClientRect();
    for (const name of ['attach', 'send'])
      await expect(
        box.bottom - firstOf(root, `[data-value="${name}"]`).getBoundingClientRect().bottom,
      ).toBe(10.5);
  },
};

export const Starts = {
  args: { ...fixtures.working, working: undefined },
  play: async ({ canvasElement }: Play) => {
    const root = bind(canvasElement);
    const height = heightOf(root);
    const stop = firstOf<HTMLButtonElement>(root, '[data-value="stop"]');
    await expect(stop).not.toBeVisible();
    compose.setWorking(root, 'agent-2 is writing a reply');
    await expect(stop).toBeVisible();
    await expect(heightOf(root)).toBe(height);
    await waitFor(() => expect(getComputedStyle(part(root, 'aura-edge')).opacity).toBe('0.85'));
    compose.setWorking(root, undefined);
    await waitFor(() => expect(getComputedStyle(part(root, 'aura-edge')).opacity).toBe('0'));
    await expect(heightOf(root)).toBe(height);
  },
};
