import { taskCard, taskReview } from '@odere-pro/core';
import { expect, userEvent } from 'storybook/test';
import TaskCard from './TaskCard.astro';
import { firstOf, tokenRgb } from '@odere-pro/test-kit/computed.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = taskCard.fixtures;

const card = (root: Element) => firstOf<HTMLElement>(root, '.ui-task-card');
const review = (root: Element) => firstOf<HTMLButtonElement>(root, '[data-value="review"]');

const bound = async (root: HTMLElement) => {
  taskReview.bindTaskCards(root);
  await expect(review(root).hidden).toBe(false);
};

const look = async (root: HTMLElement) => {
  const box = getComputedStyle(card(root));
  await expect(box.backgroundColor).toBe(tokenRgb('--ui-color-surface'));
  await expect(box.paddingLeft).toBe('21px');
  await expect(box.borderTopLeftRadius).toBe('13px');
  await expect(box.borderTopWidth).toBe('0px');
  await expect(box.rowGap).toBe('13px');
  const heading = getComputedStyle(firstOf(root, 'h3'));
  await expect(heading.fontSize).toBe('16px');
  await expect(heading.fontWeight).toBe('500');
  await expect(heading.color).toBe(tokenRgb('--ui-color-text'));
  await expect(heading.marginTop).toBe('0px');
  for (const part of root.querySelectorAll<HTMLElement>('dt, dd')) {
    const fact = getComputedStyle(part);
    await expect(fact.color).toBe(tokenRgb('--ui-color-muted'));
    await expect(fact.fontSize).toBe('13px');
    await expect(fact.marginLeft).toBe('0px');
    await expect(part).toBeVisible();
  }
  const branch = getComputedStyle(root.querySelectorAll('dd')[1] as HTMLElement);
  await expect(branch.fontFamily).toBe(box.fontFamily);
  const quiet = getComputedStyle(review(root));
  await expect(quiet.backgroundColor).toMatch(/^rgba\(.*, 0\.07\)$/);
  await expect(quiet.color).toBe(tokenRgb('--ui-color-text'));
  await expect(quiet.minHeight).toBe('34px');
  await expect(root.querySelectorAll('[data-seal]')).toHaveLength(0);
};

const stateOf = (state: string) => async (root: HTMLElement) => {
  await bound(root);
  await expect(firstOf<HTMLElement>(root, '.ui-agent-state').dataset.state).toBe(state);
  await expect(getComputedStyle(card(root)).backgroundColor).toBe(tokenRgb('--ui-color-surface'));
};

export default {
  title: 'Agent parts/TaskCard',
  component: TaskCard,
};

export const Default = {
  args: { ...fixtures.default },
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    await look(canvasElement);
    await expect(firstOf(canvasElement, 'article')).toHaveAccessibleName(
      'Count only the open orders',
    );
    await expect(review(canvasElement)).toHaveAccessibleName('Open the review');
    await expect(review(canvasElement)).toHaveAccessibleDescription('Count only the open orders');
    const size = canvasElement.querySelectorAll<HTMLElement>('dd')[2] as HTMLElement;
    await expect(size.textContent).toBe('+Added 16 -Removed 1');
    for (const word of size.querySelectorAll<HTMLElement>('.ui-visually-hidden')) {
      await expect(word.getBoundingClientRect().width).toBeLessThanOrEqual(1);
    }
    const facts = getComputedStyle(firstOf(canvasElement, 'dl'));
    await expect(facts.columnGap).toBe('8px');
    await expect(facts.rowGap).toBe('8px');
    const seen: Event[] = [];
    canvasElement.addEventListener('review', (event) => seen.push(event));
    (document.activeElement as HTMLElement | null)?.blur();
    await userEvent.tab();
    await expect(review(canvasElement)).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(seen).toHaveLength(1);
    await expect(review(canvasElement)).toHaveFocus();
    await userEvent.keyboard(' ');
    await expect(seen).toHaveLength(2);
    await userEvent.tab();
    await expect(card(canvasElement).contains(document.activeElement)).toBe(false);
  },
};

export const Working = {
  args: { ...fixtures.working },
  play: async ({ canvasElement }: Play) => stateOf('working')(canvasElement),
};

export const WaitingForInput = {
  args: { ...fixtures.waitingForInput },
  play: async ({ canvasElement }: Play) => stateOf('waiting-for-input')(canvasElement),
};

export const Error = {
  args: { ...fixtures.error },
  play: async ({ canvasElement }: Play) => {
    await stateOf('error')(canvasElement);
    await expect(canvasElement.querySelector('.ui-agent-state > svg')).not.toBeNull();
    canvasElement.dataset.mode = 'print';
    await expect(getComputedStyle(card(canvasElement)).borderTopWidth).toBe('1px');
    await expect(getComputedStyle(card(canvasElement)).paddingLeft).toBe('20px');
    await expect(review(canvasElement)).not.toBeVisible();
    delete canvasElement.dataset.mode;
  },
};

export const Done = {
  args: { ...fixtures.done },
  play: async ({ canvasElement }: Play) => stateOf('done')(canvasElement),
};

export const Long = {
  args: { ...fixtures.long },
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    canvasElement.style.inlineSize = '320px';
    const box = card(canvasElement);
    await expect(box.getBoundingClientRect().width).toBeLessThanOrEqual(320);
    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth);
    await expect(firstOf(canvasElement, 'h3').getBoundingClientRect().height).toBeGreaterThan(26);
    const branch = canvasElement.querySelectorAll<HTMLElement>('dd')[1] as HTMLElement;
    await expect(branch.getBoundingClientRect().height).toBeGreaterThan(21);
    await expect(getComputedStyle(branch).textOverflow).toBe('clip');
    await expect(branch.scrollWidth).toBeLessThanOrEqual(branch.clientWidth);
  },
};
