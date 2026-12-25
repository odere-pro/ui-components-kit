import { agentLabel } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import AgentLabel from './AgentLabel.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = agentLabel.fixtures;
const box = (root: HTMLElement) => firstOf<HTMLSpanElement>(root, '.ui-agent-label');

const look = async ({ canvasElement }: Play) => {
  const root = box(canvasElement);
  const style = getComputedStyle(root);
  await expect(style.fontFamily).toMatch(/^Geist\b/);
  await expect(style.fontSize).toBe('16px');
  await expect(style.lineHeight).toBe('26px');
  await expect(style.columnGap).toBe('8px');
  await expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)');
  await expect(style.borderTopWidth).toBe('0px');
  await expect(style.transitionDuration).toBe('0s');
  const [name, word] = [...root.querySelectorAll<HTMLSpanElement>(':scope > span')];
  await expect(getComputedStyle(name as HTMLSpanElement).color).toBe(tokenRgb('--ui-color-text'));
  await expect(getComputedStyle(word as HTMLSpanElement).color).toBe(tokenRgb('--ui-color-muted'));
  const icon = firstOf<SVGElement>(root, ':scope > svg');
  await expect(icon).toHaveAttribute('aria-hidden', 'true');
  await expect(icon.getBoundingClientRect().width).toBe(16);
  await expect(getComputedStyle(icon).color).toBe(tokenRgb('--ui-color-text'));
  const iconTop = icon.getBoundingClientRect().top;
  const nameTop = (name as HTMLSpanElement).getBoundingClientRect().top;
  await expect(Math.abs(iconTop - nameTop)).toBeLessThanOrEqual(1);
  await expect(root.tabIndex).toBe(-1);
  await expect(root).not.toHaveAttribute('role');
};

export default {
  title: 'Components/Agent/AgentLabel',
  id: 'agent-parts-agentlabel',
  component: AgentLabel,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    await look(play);
    await expect(box(play.canvasElement)).toHaveTextContent('agent-2 Agent');
  },
};

export const Long = {
  args: fixtures.long,
  play: async (play: Play) => {
    play.canvasElement.style.inlineSize = '320px';
    await look(play);
    const rect = box(play.canvasElement).getBoundingClientRect();
    await expect(rect.width).toBeLessThanOrEqual(320);
    await expect(rect.height).toBeGreaterThan(26);
    const word = firstOf<HTMLElement>(play.canvasElement, '.ui-agent-label > span:last-child');
    await expect(word.getBoundingClientRect().height).toBe(26);
  },
};
