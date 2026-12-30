import { compose, composer } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import Composer from './Composer.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { mediaRuleOf, playSeconds } from '@odere-pro/ui-components-kit-test-kit/motion.ts';
import { auraCorner, auraEnds, auraGap, auraIsGone, auraShows } from '../../test/aura.ts';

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

const look = async (canvas: HTMLElement, edge = tokenRgb('--ui-color-subtle')) => {
  const box = part(canvas, 'box');
  const style = getComputedStyle(box);
  await expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)');
  await expect(style.borderTopWidth).toBe('1px');
  await expect(style.borderTopColor).toBe(edge);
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
  title: 'Compositions/Agent/Composer',
  id: 'components-composer',
  component: Composer,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const root = bind(canvasElement);
    await look(canvasElement);
    await expect(fieldOf(canvasElement)).toHaveAccessibleName('Reply to the agent');
    await auraIsGone(part(root, 'box'));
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
    await look(canvasElement, 'rgba(0, 0, 0, 0)');
    const words = wordsOf(canvasElement);
    await expect(getComputedStyle(words).animationIterationCount).toBe('1');
    await expect(playSeconds(words)).toBeLessThanOrEqual(2);
    const line = getComputedStyle(part(root, 'working-text'));
    await expect(line.color).toBe(tokenRgb('--ui-color-muted'));
    await auraShows(part(root, 'box'));
    await expect(auraEnds(part(root, 'box'))).toEqual([5000]);
    await expect(auraCorner(part(root, 'box'))).toBe('13px');
    const stop = firstOf<HTMLButtonElement>(root, '[data-value="stop"]');
    await expect(stop).toBeVisible();
    await expect(stop).toHaveAccessibleName('Stop the agent');
    const still = '.ui-composer > [data-part="working-text"] > span';
    await expect(mediaRuleOf('prefers-reduced-motion: reduce', still).animationName).toBe('none');
  },
};

export const Limit = {
  args: fixtures.limit,
  play: async ({ canvasElement }: Play) => {
    const root = bind(canvasElement);
    const field = fieldOf(canvasElement);
    const line = part(root, 'limit');
    const height = heightOf(root);
    await expect(height).toBe(21 + 8 + 55);
    await userEvent.click(field);
    await userEvent.type(field, 'Count the orders of the last 2 weeks, ');
    await expect(line).toHaveTextContent('');
    await userEvent.type(field, 'then stop');
    await expect(field.value).toHaveLength(40);
    await expect(line).toHaveTextContent('A message has 40 characters or less.');
    await expect(getComputedStyle(line).color).toBe(tokenRgb('--ui-color-muted'));
    const space =
      line.getBoundingClientRect().top - part(root, 'box').getBoundingClientRect().bottom;
    await expect(space).toBe(8);
    await userEvent.keyboard('{Backspace}');
    await expect(line).toHaveTextContent('');
    await expect(heightOf(root)).toBe(height);
    await userEvent.keyboard('s');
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
    await expect(ring.outlineOffset).toBe('3px');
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
    await auraShows(part(root, 'box'));
    await expect(auraGap(part(root, 'box'), part(root, 'box'))).toBe(3);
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
    await auraShows(part(root, 'box'));
    compose.setWorking(root, undefined);
    await auraIsGone(part(root, 'box'));
    await expect(heightOf(root)).toBe(height);
  },
};
