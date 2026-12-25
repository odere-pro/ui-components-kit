import { emptyStart, emptyState } from '@odere-pro/ui-components-kit-core';
import { play20 } from '@odere-pro/ui-components-kit-icons';
import { expect, userEvent } from 'storybook/test';
import { printOn } from '@odere-pro/ui-components-kit-test-kit/colour.ts';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { gapBetween, reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import StoryIcon from '../../test/StoryIcon.svelte';
import EmptyState from './EmptyState.svelte';

type Play = { canvasElement: HTMLElement };

const fixtures = emptyState.fixtures;
const slots = { icon: { component: StoryIcon, props: { svg: play20 } } };
const box = (root: HTMLElement) => firstOf<HTMLElement>(root, '.ui-empty-state');
const part = (root: HTMLElement, name: string) =>
  firstOf<HTMLElement>(root, `.ui-empty-state > [data-part="${name}"]`);
const start = (root: HTMLElement) => firstOf<HTMLButtonElement>(root, '[data-value="start"]');

const middle = (element: Element) => {
  const { left, width } = element.getBoundingClientRect();
  return left + width / 2;
};

const look = async (root: HTMLElement) => {
  emptyStart.bindEmptyStates(root);
  await expect(start(root)).toBeVisible();
  const style = getComputedStyle(box(root));
  await expect(style.borderTopStyle).toBe('dashed');
  await expect(style.borderTopWidth).toBe('1px');
  await expect(style.borderTopColor).toBe(tokenRgb('--ui-color-line'));
  await expect(style.borderTopLeftRadius).toBe('13px');
  await expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)');
  await expect(style.padding).toBe('33px 20px');
  const [icon, title, text] = [part(root, 'icon'), part(root, 'title'), part(root, 'text')];
  await expect(firstOf(icon, 'svg').getBoundingClientRect().width).toBe(20);
  await expect(getComputedStyle(icon).color).toBe(tokenRgb('--ui-color-muted'));
  await expect(getComputedStyle(title).color).toBe(tokenRgb('--ui-color-text'));
  await expect(getComputedStyle(title).fontWeight).toBe('500');
  await expect(getComputedStyle(text).color).toBe(tokenRgb('--ui-color-muted'));
  await expect(getComputedStyle(text).fontSize).toBe('13px');
  await expect(gapBetween(icon, title)).toBe(8);
  await expect(gapBetween(title, text)).toBe(8);
  await expect(gapBetween(text, start(root))).toBe(13);
  for (const element of [icon, title, text, start(root)])
    await expect(Math.abs(middle(element) - middle(box(root)))).toBeLessThan(1);
};

export default {
  title: 'Compositions/Feedback/EmptyState',
  id: 'components-emptystate',
  component: EmptyState,
};

export const Default = {
  args: { ...fixtures.default, slots },
  play: async ({ canvasElement: root }: Play) => {
    await look(root);
    await expect(start(root)).toHaveAccessibleName('Start a run');
    await expect(start(root)).toHaveAccessibleDescription('No runs yet');
    await expect(root.querySelector('[data-seal]')).toBeNull();
    let count = 0;
    root.addEventListener('start', () => (count += 1));
    (document.activeElement as HTMLElement | null)?.blur();
    await userEvent.tab();
    await expect(start(root)).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(count).toBe(2);
    start(root).blur();
  },
};

export const Seal = {
  args: { ...fixtures.seal, slots },
  play: async ({ canvasElement: root }: Play) => {
    await look(root);
    await expect(getComputedStyle(start(root)).backgroundColor).toBe(tokenRgb('--ui-color-seal'));
  },
};

export const Long = {
  args: { ...fixtures.long, slots },
  play: async ({ canvasElement: root }: Play) => {
    await reflowsAt(root, 320);
    await look(root);
  },
};

export const Wide = {
  args: { ...fixtures.long, slots },
  play: async ({ canvasElement: root }: Play) => {
    root.style.inlineSize = '768px';
    await look(root);
    await expect(part(root, 'text').getBoundingClientRect().width).toBeLessThanOrEqual(420);
  },
};

export const Print = {
  args: { ...fixtures.default, slots },
  play: async ({ canvasElement: root }: Play) => {
    emptyStart.bindEmptyStates(root);
    printOn(root);
    await expect(start(root)).not.toBeVisible();
    await expect(part(root, 'text')).toBeVisible();
  },
};
