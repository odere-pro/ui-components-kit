import { toolCallCard } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import ToolCallCard from './ToolCallCard.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = toolCallCard.fixtures;
const box = (root: HTMLElement) => firstOf<HTMLDivElement>(root, '.ui-tool-call-card');
const blocks = (root: HTMLElement) => [
  ...box(root).querySelectorAll<HTMLDivElement>(':scope > dl > div'),
];

const card = async ({ canvasElement }: Play) => {
  const root = box(canvasElement);
  const style = getComputedStyle(root);
  await expect(root).toHaveAttribute('role', 'group');
  await expect(root).toHaveAccessibleName('Read file');
  await expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)');
  await expect(style.borderTopWidth).toBe('0px');
  await expect(style.rowGap).toBe('13px');
  await expect(root.querySelector('[role="status"], [aria-live]')).toBeNull();
  const icon = firstOf<SVGElement>(root, ':scope > div svg');
  await expect(icon).toHaveAttribute('aria-hidden', 'true');
  await expect(icon.getBoundingClientRect().width).toBe(16);
  await expect(getComputedStyle(icon).color).toBe(tokenRgb('--ui-color-text'));
  const tool = firstOf<HTMLSpanElement>(root, ':scope > div > span:first-child');
  await expect(getComputedStyle(tool).columnGap).toBe('8px');
  await expect(getComputedStyle(tool).fontSize).toBe('13px');
  for (const block of blocks(canvasElement)) {
    const edge = getComputedStyle(block);
    await expect(edge.borderTopWidth).toBe('1px');
    await expect(edge.borderTopColor).toBe(tokenRgb('--ui-color-line'));
    await expect(edge.borderTopLeftRadius).toBe('8px');
    await expect(edge.paddingTop).toBe('12px');
    await expect(edge.backgroundColor).toBe('rgba(0, 0, 0, 0)');
    const label = firstOf<HTMLElement>(block, 'dt');
    await expect(getComputedStyle(label).color).toBe(tokenRgb('--ui-color-muted'));
    await expect(getComputedStyle(label).fontSize).toBe('13px');
  }
  const input = firstOf<HTMLPreElement>(blocks(canvasElement)[0] as HTMLElement, 'pre');
  await expect(getComputedStyle(input).fontFamily).toMatch(/^"?Fragment Mono/);
  await expect(getComputedStyle(input).color).toBe(tokenRgb('--ui-color-text'));
};

const output = (font: RegExp, lineHeight: string) => async (play: Play) => {
  await card(play);
  const [, block] = blocks(play.canvasElement);
  const text = firstOf<HTMLPreElement>(block as HTMLElement, 'pre');
  await expect(getComputedStyle(text).fontFamily).toMatch(font);
  await expect(getComputedStyle(text).fontSize).toBe('13px');
  await expect(getComputedStyle(text).lineHeight).toBe(lineHeight);
  await expect(getComputedStyle(text).whiteSpace).toBe('pre-wrap');
};

const prose = output(/^Geist\b/, '21px');

const state = (word: string) => async (play: Play) => {
  const mark = firstOf<HTMLElement>(play.canvasElement, '.ui-agent-state');
  await expect(mark).toHaveTextContent(word);
  await expect(mark).not.toHaveAttribute('role');
};

export default {
  title: 'Compositions/Agent/ToolCallCard',
  id: 'agent-parts-toolcallcard',
  component: ToolCallCard,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    await prose(play);
    await state('Done')(play);
  },
};

export const Working = {
  args: fixtures.working,
  play: async (play: Play) => {
    await card(play);
    await expect(blocks(play.canvasElement)).toHaveLength(1);
    await state('Working')(play);
  },
};

export const WaitingForInput = {
  args: fixtures.waitingForInput,
  play: async (play: Play) => {
    await card(play);
    await state('Waiting for input')(play);
  },
};

export const Error = {
  args: fixtures.error,
  play: async (play: Play) => {
    await prose(play);
    await state('Error')(play);
    await expect(getComputedStyle(box(play.canvasElement)).backgroundColor).toBe(
      'rgba(0, 0, 0, 0)',
    );
  },
};

export const Done = { args: fixtures.done, play: prose };

export const OutputIsCode = {
  args: fixtures.outputIsCode,
  play: output(/^"?Fragment Mono/, '26px'),
};

export const Long = {
  args: fixtures.long,
  play: async (play: Play) => {
    play.canvasElement.style.inlineSize = '320px';
    await prose(play);
    for (const block of blocks(play.canvasElement)) {
      await expect(block.getBoundingClientRect().width).toBeLessThanOrEqual(320);
      const text = firstOf<HTMLPreElement>(block, 'pre');
      await expect(text.scrollWidth).toBeLessThanOrEqual(text.clientWidth);
    }
  },
};
