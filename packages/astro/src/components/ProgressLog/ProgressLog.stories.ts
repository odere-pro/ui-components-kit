import { progressLog } from '@odere-pro/core';
import { expect, userEvent } from 'storybook/test';
import ProgressLog from './ProgressLog.astro';
import { firstOf, tokenRgb } from '@odere-pro/test-kit/computed.ts';
import { mediaRuleOf, playSeconds } from '@odere-pro/test-kit/motion.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = progressLog.fixtures;
const band = '.ui-progress-log summary[data-state="working"] > span:first-of-type';
const log = (root: HTMLElement) => firstOf<HTMLOListElement>(root, '.ui-progress-log');
const rows = (root: HTMLElement) => [...log(root).querySelectorAll<HTMLElement>('summary')];

const closed = async ({ canvasElement }: Play) => {
  await expect(log(canvasElement)).toHaveAttribute('hidden');
  await expect(log(canvasElement)).not.toBeVisible();
  await expect(log(canvasElement).getBoundingClientRect().height).toBe(0);
};

const shown = async ({ canvasElement }: Play) => {
  const list = log(canvasElement);
  const style = getComputedStyle(list);
  await expect(list).toBeVisible();
  await expect(list).toHaveAccessibleName(list.getAttribute('aria-label') ?? '');
  await expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)');
  await expect(style.borderTopWidth).toBe('0px');
  await expect(style.paddingLeft).toBe('0px');
  await expect(list.querySelector('[role="status"], [aria-live]')).toBeNull();
  for (const row of rows(canvasElement)) {
    const look = getComputedStyle(row);
    await expect(row.getBoundingClientRect().height).toBeGreaterThanOrEqual(34);
    await expect(look.fontSize).toBe('16px');
    await expect(look.lineHeight).toBe('26px');
    await expect(look.columnGap).toBe('8px');
    await expect(look.backgroundColor).toBe('rgba(0, 0, 0, 0)');
    await expect(look.borderBottomWidth).toBe('0px');
    const icon = firstOf<SVGElement>(row, ':scope > svg');
    await expect(icon).toHaveAttribute('aria-hidden', 'true');
    await expect(icon.getBoundingClientRect().width).toBe(16);
    await expect(getComputedStyle(icon).color).toBe(tokenRgb('--ui-color-text'));
    const title = firstOf<HTMLSpanElement>(
      row,
      ':scope > span:first-of-type',
    ).getBoundingClientRect();
    const state = firstOf<HTMLElement>(row, '.ui-agent-state');
    await expect(title.left - icon.getBoundingClientRect().right).toBeCloseTo(8, 0);
    await expect(state.getBoundingClientRect().left - title.right).toBeCloseTo(13, 0);
    await expect(state).not.toHaveAttribute('role');
  }
};

const working = async (play: Play) => {
  await shown(play);
  const row = firstOf<HTMLElement>(log(play.canvasElement), 'summary[data-state="working"]');
  const title = firstOf<HTMLSpanElement>(row, ':scope > span:first-of-type');
  const style = getComputedStyle(title);
  await expect(style.animationName).toBe('ui-progress-log-band');
  await expect(style.animationDuration).toBe('2s');
  await expect(style.animationIterationCount).toBe('1');
  await expect(playSeconds(title)).toBeLessThanOrEqual(5);
  const word = firstOf<HTMLSpanElement>(row, '.ui-agent-state > span:last-child');
  await expect(word.getAnimations()).toHaveLength(0);
  await expect(getComputedStyle(word).color).toBe(tokenRgb('--ui-color-text'));
  await expect(mediaRuleOf('prefers-reduced-motion: reduce', band).animationName).toBe('none');
  await expect(mediaRuleOf('print', band).backgroundImage).toBe('none');
};

export default {
  title: 'Agent parts/ProgressLog',
  component: ProgressLog,
};

export const Default = { args: fixtures.default, play: closed };

export const Open = {
  tags: ['visual-narrow', 'visual-print'],
  args: fixtures.open,
  play: async (play: Play) => {
    await working(play);
    const [first] = rows(play.canvasElement);
    const details = (first as HTMLElement).parentElement as HTMLDetailsElement;
    await expect(details.open).toBe(false);
    await userEvent.tab();
    await expect(first).toHaveFocus();
    const ring = getComputedStyle(first as HTMLElement);
    await expect(ring.outlineStyle).toBe('solid');
    await expect(ring.outlineWidth).toBe('2px');
    await expect(ring.outlineOffset).toBe('2px');
    await expect(ring.outlineColor).toBe(tokenRgb('--ui-color-focus'));
    await userEvent.click(first as HTMLElement);
    await expect(details.open).toBe(true);
    const icon = firstOf<SVGElement>(first as HTMLElement, ':scope > svg');
    await expect(getComputedStyle(icon).rotate).toBe('180deg');
    const card = firstOf<HTMLElement>(details, ':scope > .ui-tool-call-card');
    await expect(card).toBeVisible();
    await expect(card).toHaveAccessibleName('read_file');
    await expect(getComputedStyle(card).paddingLeft).toBe('21px');
    await userEvent.click(first as HTMLElement);
    await expect(details.open).toBe(false);
    const workingRow = firstOf<HTMLElement>(
      log(play.canvasElement),
      'summary[data-state="working"]',
    );
    await userEvent.click(workingRow);
    const inner = firstOf<HTMLSpanElement>(
      workingRow.parentElement as HTMLElement,
      ':scope > .ui-tool-call-card .ui-agent-state[data-state="working"] > span:last-child',
    );
    await expect(inner).toBeVisible();
    await expect(inner.getAnimations()).toHaveLength(0);
    await expect(getComputedStyle(inner).color).toBe(tokenRgb('--ui-color-text'));
    await userEvent.click(workingRow);
  },
};

export const Working = { args: fixtures.working, play: closed };

export const WaitingForInput = { args: fixtures.waitingForInput, play: shown };

export const Error = {
  args: fixtures.error,
  play: async (play: Play) => {
    await shown(play);
    const row = firstOf<HTMLElement>(log(play.canvasElement), 'summary[data-state="error"]');
    await expect(firstOf(row, '.ui-agent-state > svg')).toHaveAttribute('aria-hidden', 'true');
    await expect(row).toHaveTextContent('Open the order list Error');
  },
};

export const Done = { args: fixtures.done, play: closed };

export const Long = {
  args: fixtures.long,
  play: async (play: Play) => {
    play.canvasElement.style.inlineSize = '320px';
    await working(play);
    await expect(rows(play.canvasElement)).toHaveLength(12);
    for (const row of rows(play.canvasElement)) {
      await expect(row.getBoundingClientRect().width).toBeLessThanOrEqual(320);
      await expect(row.getBoundingClientRect().height).toBeGreaterThan(34);
      const state = firstOf<HTMLElement>(row, '.ui-agent-state').getBoundingClientRect();
      const word = firstOf<HTMLElement>(row, '.ui-agent-state > span:last-child');
      await expect(word.getBoundingClientRect().height).toBe(21);
      await expect(state.right - word.getBoundingClientRect().right).toBeCloseTo(8, 1);
    }
  },
};

export const OpenStep = {
  args: fixtures.open,
  play: async (play: Play) => {
    const [first] = rows(play.canvasElement);
    await userEvent.click(first as HTMLElement);
    const entries = [...log(play.canvasElement).querySelectorAll('details')];
    await expect(entries.map(({ open }) => open)).toEqual([true, false]);
    const card = firstOf<HTMLElement>(entries[0] as HTMLElement, ':scope > .ui-tool-call-card');
    await expect(card).toBeVisible();
    await expect(card).toHaveAccessibleName('read_file');
    await expect(firstOf(card, '.ui-agent-state')).toHaveTextContent('Done');
    await expect(card).toHaveTextContent('src/report.ts');
    await expect(card).toHaveTextContent('42 lines');
    const style = getComputedStyle(card);
    await expect(style.paddingLeft).toBe('21px');
    await expect(style.paddingTop).toBe('8px');
    await expect(style.paddingBottom).toBe('13px');
    await expect(first).toHaveFocus();
    const row = (first as HTMLElement).getBoundingClientRect();
    const ring = getComputedStyle(first as HTMLElement);
    const ringEnd = row.bottom + parseFloat(ring.outlineOffset) + parseFloat(ring.outlineWidth);
    await expect(ringEnd - row.bottom).toBe(4);
    for (const element of card.querySelectorAll('*'))
      await expect(element.getBoundingClientRect().top).toBeGreaterThanOrEqual(ringEnd);
  },
};
