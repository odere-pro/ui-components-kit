import { agentStateContract, stateChange } from '@odere-pro/ui-components-kit-core';
import { errorCircle16 } from '@odere-pro/ui-components-kit-icons';
import { expect } from 'storybook/test';
import AgentState from './AgentState.svelte';
import {
  channelsOf,
  contrastOf,
  firstOf,
  tokenRgb,
} from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { mediaRuleOf, playSeconds } from '@odere-pro/ui-components-kit-test-kit/motion.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = agentStateContract.fixtures;
const band =
  '.ui-agent-state[data-state="working"] > span:nth-last-child(1 of :where(:not(:empty)))';
const box = (root: HTMLElement) => firstOf<HTMLSpanElement>(root, '.ui-agent-state');
const texts = (root: HTMLElement) => [
  ...box(root).querySelectorAll<HTMLSpanElement>(':scope > span:not([aria-hidden])'),
];

const look = async ({ canvasElement }: Play, wash?: string) => {
  const root = box(canvasElement);
  const style = getComputedStyle(root);
  await expect(style.fontFamily).toMatch(/^Geist\b/);
  await expect(style.fontSize).toBe('13px');
  await expect(style.fontWeight).toBe('400');
  await expect(style.lineHeight).toBe('21px');
  await expect(style.columnGap).toBe('5px');
  await expect(style.backgroundColor).toBe(wash ? tokenRgb(wash) : 'rgba(0, 0, 0, 0)');
  await expect(style.paddingLeft).toBe(wash ? '7px' : '0px');
  await expect(style.paddingRight).toBe(wash ? '7px' : '0px');
  await expect(style.paddingTop).toBe('0px');
  await expect(style.borderTopLeftRadius).toBe(wash ? '5px' : '0px');
  await expect(style.borderTopWidth).toBe('0px');
  await expect(root).not.toHaveAttribute('role');
  await expect(root).not.toHaveAttribute('aria-live');
  await expect(root.tabIndex).toBe(-1);
};

const marked = (token: string) => async (play: Play) => {
  await look(play, `${token}-wash`);
  const mark = firstOf<HTMLSpanElement>(play.canvasElement, '.ui-agent-state > span');
  const style = getComputedStyle(mark);
  await expect(mark).toHaveAttribute('aria-hidden', 'true');
  await expect(style.width).toBe('5px');
  await expect(style.height).toBe('5px');
  await expect(style.borderTopLeftRadius).toBe('0px');
  await expect(style.backgroundColor).toBe(tokenRgb(token));
  await expect(style.printColorAdjust).toBe('exact');
  const [label] = texts(play.canvasElement);
  const middle = (element: Element) => {
    const rect = element.getBoundingClientRect();
    return rect.top + Math.min(rect.height, 21) / 2;
  };
  await expect(Math.abs(middle(mark) - middle(label as Element))).toBeLessThanOrEqual(1);
};

const still = async (play: Play) => {
  for (const text of texts(play.canvasElement)) {
    await expect(getComputedStyle(text).color).toBe(tokenRgb('--ui-color-text'));
    await expect(text.getAnimations()).toHaveLength(0);
  }
};

const banded = async (play: Play) => {
  await marked('--ui-color-agent-working')(play);
  const parts = texts(play.canvasElement);
  const moving = parts.at(-1) as HTMLSpanElement;
  for (const part of parts.slice(0, -1))
    await expect(getComputedStyle(part).color).toBe(tokenRgb('--ui-color-text'));
  const style = getComputedStyle(moving);
  await expect(style.animationName).toBe('ui-agent-state-band');
  await expect(style.animationDuration).toBe('2s');
  await expect(style.animationTimingFunction).toBe('cubic-bezier(0, 0, 1, 1)');
  await expect(style.animationIterationCount).toBe('1');
  await expect(playSeconds(moving)).toBeLessThanOrEqual(5);
  await expect(style.backgroundImage).toContain(tokenRgb('--ui-color-muted'));
  for (const ground of ['--ui-color-page', '--ui-color-surface'])
    await expect(
      contrastOf(channelsOf(tokenRgb('--ui-color-muted')), channelsOf(tokenRgb(ground))),
    ).toBeGreaterThanOrEqual(4.5);
  for (const animation of moving.getAnimations()) animation.finish();
  await expect(getComputedStyle(moving).backgroundPosition).toMatch(/^0(px|%) 0(px|%)$/);
  await expect(mediaRuleOf('prefers-reduced-motion: reduce', band).animationName).toBe('none');
  for (const media of ['forced-colors: active', 'print'])
    await expect(mediaRuleOf(media, band).backgroundImage).toBe('none');
  await expect(mediaRuleOf('print', band).color).toBe('var(--ui-color-text)');
};

export default {
  title: 'Components/Agent/AgentState',
  id: 'agent-parts-agentstate',
  component: AgentState,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    await banded(play);
    await expect(box(play.canvasElement)).toHaveTextContent('Working Reads the order list');
  },
};

export const Working = { args: fixtures.working, play: banded };

export const WorkingLabel = {
  args: { state: 'working', label: 'Working' },
  play: async (play: Play) => {
    await banded(play);
    await expect(texts(play.canvasElement)).toHaveLength(1);
  },
};

export const WaitingForInput = {
  args: fixtures.waitingForInput,
  play: async (play: Play) => {
    await marked('--ui-color-agent-waiting-for-input')(play);
    await still(play);
  },
};

export const Error = {
  args: fixtures.error,
  play: async (play: Play) => {
    await look(play);
    await still(play);
    const icon = firstOf<SVGElement>(play.canvasElement, '.ui-agent-state > svg');
    await expect(icon).toHaveAttribute('aria-hidden', 'true');
    await expect(icon.getBoundingClientRect().width).toBe(16);
    await expect(getComputedStyle(icon).color).toBe(tokenRgb('--ui-color-text'));
    await expect(play.canvasElement.querySelector('[aria-hidden="true"]:not(svg)')).toBeNull();
  },
};

export const Done = {
  args: fixtures.done,
  play: async (play: Play) => {
    await marked('--ui-color-agent-done')(play);
    await still(play);
  },
};

export const Long = {
  args: fixtures.long,
  play: async (play: Play) => {
    play.canvasElement.style.inlineSize = '320px';
    await banded(play);
    const rect = box(play.canvasElement).getBoundingClientRect();
    await expect(rect.width).toBeLessThanOrEqual(320);
    await expect(rect.height).toBeGreaterThan(21);
    const [label] = texts(play.canvasElement);
    await expect(label?.getBoundingClientRect().height).toBe(21);
  },
};

export const StateChange = {
  args: fixtures.working,
  play: async (play: Play) => {
    const root = box(play.canvasElement);
    const shown = () => [...root.children].filter((part) => part.getClientRects().length > 0);
    stateChange.setAgentState(root, { state: 'error', label: 'Error' });
    await look(play);
    await expect(root).toHaveTextContent(/^Error$/);
    const [icon, ...words] = shown();
    await expect(words).toHaveLength(1);
    await expect(icon?.getBoundingClientRect().width).toBe(16);
    await expect(errorCircle16).toContain(icon?.innerHTML.replace(/><\/path>$/, '/>'));
    stateChange.setAgentState(root, { state: 'working', label: 'Working' });
    await expect(
      getComputedStyle(texts(root.parentElement ?? root)[0] as HTMLElement).animationName,
    ).toBe('ui-agent-state-band');
    stateChange.setAgentState(root, {
      state: 'working',
      label: 'Working',
      step: 'Writes the report',
    });
    await banded(play);
    await expect(root).toHaveTextContent('Working Writes the report');
    stateChange.setAgentState(root, { state: 'waiting-for-input', label: 'Waiting for input' });
    await expect(shown()).toHaveLength(2);
    await expect(root).toHaveTextContent(/^Waiting for input$/);
    await expect(getComputedStyle(root).backgroundColor).toBe(
      tokenRgb('--ui-color-agent-waiting-for-input-wash'),
    );
  },
};
