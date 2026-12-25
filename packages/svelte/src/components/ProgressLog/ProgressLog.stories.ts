import { progressLog } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import ProgressLog from './ProgressLog.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { baselineOf } from '../../test/baseline.ts';
import { mediaRuleOf, playSeconds } from '@odere-pro/ui-components-kit-test-kit/motion.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = progressLog.fixtures;
const band = '.ui-progress-log summary[data-state="working"] > [data-part="title"]';
const log = (root: HTMLElement) => firstOf<HTMLOListElement>(root, '.ui-progress-log');
const rows = (root: HTMLElement) => [...log(root).querySelectorAll<HTMLElement>('summary')];

const partOf = (row: HTMLElement, name: string) =>
  firstOf<HTMLElement>(row, `:scope > [data-part="${name}"]`);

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
    const entry = row.closest('li') as HTMLLIElement;
    await expect(row.getBoundingClientRect().height).toBe(34);
    await expect(entry.getBoundingClientRect().height).toBe(35);
    await expect(getComputedStyle(entry).borderBottomColor).toBe(tokenRgb('--ui-color-line'));
    await expect(look.fontSize).toBe('16px');
    await expect(look.lineHeight).toBe('26px');
    await expect(look.columnGap).toBe('8px');
    await expect(look.cursor).toBe('pointer');
    await expect(look.backgroundColor).toBe('rgba(0, 0, 0, 0)');
    const icon = firstOf<SVGElement>(row, ':scope > svg');
    await expect(icon).toHaveAttribute('aria-hidden', 'true');
    await expect(icon.getBoundingClientRect().width).toBe(16);
    await expect(getComputedStyle(icon).color).toBe(tokenRgb('--ui-color-muted'));
    const word = firstOf<HTMLElement>(row, ':scope > svg + span');
    await expect(row.textContent?.trim().startsWith(word.textContent ?? ' ')).toBe(true);
    const title = partOf(row, 'title');
    const parts = [icon, title];
    if (['error', 'waiting-for-input'].includes(row.dataset.state ?? '')) {
      parts.splice(1, 0, word);
      const wordLook = getComputedStyle(word);
      await expect(word).toBeVisible();
      await expect(word.scrollWidth).toBeLessThanOrEqual(word.clientWidth);
      await expect(word.getBoundingClientRect().width).toBeGreaterThan(20);
      await expect(word.getBoundingClientRect().height).toBe(21);
      await expect(wordLook.fontSize).toBe('13px');
      await expect(wordLook.color).toBe(tokenRgb('--ui-color-text'));
      await expect(Math.abs(baselineOf(word) - baselineOf(title))).toBeLessThanOrEqual(1);
    } else await expect(word.getBoundingClientRect().width).toBeLessThanOrEqual(1);
    for (const [index, part] of parts.slice(1).entries())
      await expect(
        part.getBoundingClientRect().left - (parts[index] as Element).getBoundingClientRect().right,
      ).toBeCloseTo(8, 0);
    await expect(title.getBoundingClientRect().width).toBeGreaterThanOrEqual(89);
    await expect(getComputedStyle(title).textOverflow).toBe('ellipsis');
    await expect(getComputedStyle(title).whiteSpace).toBe('nowrap');
  }
};

const facts = async ({ canvasElement }: Play) => {
  for (const row of rows(canvasElement)) {
    const command = partOf(row, 'command');
    const duration = partOf(row, 'duration');
    await expect(getComputedStyle(command).fontFamily).toMatch(/^"?Fragment Mono\b/);
    for (const part of [command, duration]) {
      await expect(getComputedStyle(part).color).toBe(tokenRgb('--ui-color-muted'));
      await expect(getComputedStyle(part).fontSize).toBe('13px');
      await expect(getComputedStyle(part).lineHeight).toBe('21px');
    }
    await expect(getComputedStyle(duration).fontVariantNumeric).toBe('tabular-nums');
    await expect(duration.getBoundingClientRect().width).toBeGreaterThanOrEqual(34);
    await expect(baselineOf(command)).toBeCloseTo(baselineOf(duration), 0);
    await expect(
      Math.abs(baselineOf(command) - baselineOf(partOf(row, 'title'))),
    ).toBeLessThanOrEqual(1);
    await expect(
      row.getBoundingClientRect().right - duration.getBoundingClientRect().right,
    ).toBeCloseTo(0, 1);
  }
};

const working = async (play: Play) => {
  await shown(play);
  await facts(play);
  const row = firstOf<HTMLElement>(log(play.canvasElement), 'summary[data-state="working"]');
  const title = partOf(row, 'title');
  const style = getComputedStyle(title);
  await expect(style.animationName).toBe('ui-progress-log-band');
  await expect(style.animationDuration).toBe('2s');
  await expect(style.animationIterationCount).toBe('1');
  await expect(playSeconds(title)).toBeLessThanOrEqual(5);
  await expect(style.backgroundImage).toMatch(/^linear-gradient\(90deg, /);
  const colours = style.backgroundImage.match(/rgba?\([^)]*\)|#[0-9a-f]+/gi);
  await expect(colours).toEqual(
    ['--ui-color-muted', '--ui-color-text', '--ui-color-muted'].map((token) => tokenRgb(token)),
  );
  const still = mediaRuleOf('prefers-reduced-motion: reduce', band);
  await expect(still.animationName).toBe('none');
  await expect(still.backgroundImage).toBe('none');
  await expect(still.color).toBe('var(--ui-color-text)');
  await expect(mediaRuleOf('print', band).backgroundImage).toBe('none');
};

export default {
  title: 'Compositions/Agent/ProgressLog',
  id: 'agent-parts-progresslog',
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

export const WaitingForInput = {
  args: fixtures.waitingForInput,
  play: async (play: Play) => {
    await shown(play);
    const [, last] = rows(play.canvasElement);
    await expect(last).toHaveTextContent('Waiting for input Ask which week to count');
  },
};

export const Error = {
  args: fixtures.error,
  play: async (play: Play) => {
    await shown(play);
    const row = firstOf<HTMLElement>(log(play.canvasElement), 'summary[data-state="error"]');
    await facts(play);
    await expect(row).toHaveTextContent('Error Open the order list data/orders.csv 0:01');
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
      const title = partOf(row, 'title');
      await expect(title.scrollWidth).toBeGreaterThan(title.clientWidth);
      await userEvent.click(row);
      await expect(title.scrollWidth).toBeLessThanOrEqual(title.clientWidth);
      await expect(getComputedStyle(title).whiteSpace).toBe('normal');
      await expect(row.getBoundingClientRect().height).toBeGreaterThan(34);
      const icon = firstOf<SVGElement>(row, ':scope > svg').getBoundingClientRect();
      await expect(icon.top - row.getBoundingClientRect().top).toBe(4);
      await userEvent.click(row);
    }
  },
};

export const EachStateNarrow = {
  args: {
    ...fixtures.open,
    state: 'error',
    steps: (['working', 'waiting-for-input', 'error', 'done'] as const).map((state) => ({
      id: state,
      title: 'A step with a long title that tells what the agent does now',
      state,
      command: 'src/reports/week-1.ts',
      duration: '0:04',
    })),
  },
  play: async (play: Play) => {
    play.canvasElement.style.inlineSize = '320px';
    await shown(play);
    await facts(play);
    for (const row of rows(play.canvasElement))
      await expect(row.scrollWidth).toBeLessThanOrEqual(row.clientWidth);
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
