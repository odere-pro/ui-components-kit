import { stateChange, stateLabels, taskCard, taskReview } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import TaskCard from './TaskCard.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { baselineOf } from '../../test/baseline.ts';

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
  const age = firstOf<HTMLElement>(root, 'header > span:last-child');
  for (const part of [age, ...root.querySelectorAll<HTMLElement>('dd, dd > *')]) {
    const fact = getComputedStyle(part);
    await expect(fact.color).toBe(tokenRgb('--ui-color-muted'));
    await expect(fact.fontSize).toBe('13px');
    await expect(fact.lineHeight).toBe('21px');
    await expect(fact.marginLeft).toBe('0px');
    await expect(part).toBeVisible();
  }
  for (const word of root.querySelectorAll<HTMLElement>('.ui-visually-hidden'))
    await expect(word.getBoundingClientRect().width).toBeLessThanOrEqual(1);
  const branch = getComputedStyle(firstOf(root, 'dd > code'));
  await expect(branch.fontFamily).toMatch(/^"?Fragment Mono\b/);
  for (const icon of root.querySelectorAll('dd > svg, [data-value="review"] > svg')) {
    await expect(icon).toHaveAttribute('aria-hidden', 'true');
    await expect(icon.getBoundingClientRect().width).toBe(16);
  }
  const quiet = getComputedStyle(review(root));
  await expect(quiet.backgroundColor).toMatch(/^rgba\(.*, 0\.07\)$/);
  await expect(quiet.color).toBe(tokenRgb('--ui-color-text'));
  await expect(quiet.minHeight).toBe('34px');
  await expect(root.querySelectorAll('[data-seal]')).toHaveLength(0);
};

const firstRow = async (root: HTMLElement) => {
  const header = firstOf<HTMLElement>(root, 'header');
  const word = firstOf<HTMLElement>(header, '.ui-agent-state > span:not([aria-hidden])');
  const age = firstOf<HTMLElement>(header, ':scope > span:last-child');
  await expect(header.getBoundingClientRect().height).toBe(21);
  await expect(baselineOf(word)).toBeCloseTo(baselineOf(age), 1);
  const title = firstOf(root, 'h3').getBoundingClientRect();
  await expect(title.top - header.getBoundingClientRect().bottom).toBe(13);
};

const stateOf = (state: string) => async (root: HTMLElement) => {
  await bound(root);
  await expect(firstOf<HTMLElement>(root, '.ui-agent-state').dataset.state).toBe(state);
  await firstRow(root);
  await expect(getComputedStyle(card(root)).backgroundColor).toBe(tokenRgb('--ui-color-surface'));
};

export default {
  title: 'Compositions/Agent/TaskCard',
  id: 'agent-parts-taskcard',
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
    const parts = ['.ui-agent-state', 'header > span:last-child', 'h3', 'dl', '.ui-button'].map(
      (selector) => firstOf<HTMLElement>(canvasElement, selector),
    );
    for (const [index, part] of parts.slice(1).entries())
      await expect(
        (parts[index] as HTMLElement).compareDocumentPosition(part) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    const tops = parts.map((part) => part.getBoundingClientRect().top);
    await expect(tops[0]).toBe(tops[1]);
    await expect(tops).toEqual([...tops].sort((one, two) => one - two));
    const [branch, size] = canvasElement.querySelectorAll<HTMLElement>('dd');
    await expect(size?.textContent?.trim()).toBe('+Added 16 \u2212Removed 1 in 2 files');
    await expect(
      (size?.getBoundingClientRect().top ?? 0) - (branch?.getBoundingClientRect().bottom ?? 0),
    ).toBe(5);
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

export const Agent = {
  args: { ...fixtures.agent },
  play: async ({ canvasElement }: Play) => {
    await stateOf('waiting-for-input')(canvasElement);
    const facts = [...canvasElement.querySelectorAll<HTMLElement>('dd')];
    await expect(facts.map((fact) => fact.innerText.trim())[0]).toBe('agent-2');
    const lines = facts.map((fact) => fact.getBoundingClientRect());
    for (const [index, line] of lines.slice(1).entries()) {
      await expect(line.top - (lines[index]?.bottom ?? 0)).toBe(5);
      await expect(line.height).toBe(lines[0]?.height);
    }
    const drawings = facts.map((fact) => firstOf(fact, 'svg').getBoundingClientRect());
    for (const drawing of drawings) {
      await expect(drawing.width).toBe(16);
      await expect(drawing.left).toBe(drawings[0]?.left);
    }
  },
};

export const LongAgent = {
  args: { ...fixtures.longAgent },
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    canvasElement.style.inlineSize = '320px';
    const name = firstOf<HTMLElement>(canvasElement, 'dd > span');
    await expect(name.getBoundingClientRect().height).toBeGreaterThan(21);
    await expect(name.scrollWidth).toBeLessThanOrEqual(name.clientWidth);
    await expect(card(canvasElement).scrollWidth).toBeLessThanOrEqual(
      card(canvasElement).clientWidth,
    );
  },
};

export const Long = {
  args: { ...fixtures.long },
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    canvasElement.style.inlineSize = '320px';
    const box = card(canvasElement);
    await expect(box.getBoundingClientRect().width).toBeLessThanOrEqual(320);
    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth);
    await firstRow(canvasElement);
    await expect(firstOf(canvasElement, 'h3').getBoundingClientRect().height).toBeGreaterThan(26);
    const branch = firstOf<HTMLElement>(canvasElement, 'dd > code');
    await expect(branch.getBoundingClientRect().height).toBeGreaterThan(21);
    await expect(getComputedStyle(branch).textOverflow).toBe('clip');
    await expect(branch.scrollWidth).toBeLessThanOrEqual(branch.clientWidth);
  },
};

export const StateChange = {
  args: { ...fixtures.working },
  play: async ({ canvasElement }: Play) => {
    const parts = () => [...card(canvasElement).children].slice(1).map((part) => part.textContent);
    await bound(canvasElement);
    const before = parts();
    for (const state of ['error', 'done'] as const) {
      stateChange.setAgentState(card(canvasElement), { state, label: stateLabels[state] });
      await stateOf(state)(canvasElement);
      await expect(firstOf(canvasElement, '.ui-agent-state')).toHaveTextContent(stateLabels[state]);
    }
    await expect(parts()).toEqual(before);
  },
};
