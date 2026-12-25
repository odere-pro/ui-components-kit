import { agentLine } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import AgentLine from './AgentLine.svelte';

type Play = { canvasElement: HTMLElement };

const fixtures = agentLine.fixtures;
const line = (root: HTMLElement) => firstOf<HTMLElement>(root, '.ui-agent-line');
const part = (root: HTMLElement, name: string) =>
  firstOf<HTMLElement>(root, `.ui-agent-line [data-part="${name}"]`);

const look = async ({ canvasElement: root }: Play) => {
  const style = getComputedStyle(line(root));
  await expect(style.color).toBe(tokenRgb('--ui-color-muted'));
  await expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)');
  await expect(style.fontSize).toBe('13px');
  await expect(style.fontWeight).toBe('500');
  await expect(style.lineHeight).toBe('21px');
  await expect(style.letterSpacing).toBe('1.04px');
  await expect(style.textTransform).toBe('uppercase');
  await expect(style.fontVariantNumeric).toBe('normal');
  await expect(style.animationName).toBe('none');
  await expect(style.marginTop).toBe('0px');
  const icon = part(root, 'icon').getBoundingClientRect();
  await expect(icon.width).toBe(16);
  await expect(part(root, 'label').getBoundingClientRect().left - icon.right).toBe(8);
  await expect(icon.top).toBe(line(root).getBoundingClientRect().top);
  await expect(icon.height).toBe(21);
};

const oneRow = async (play: Play) => {
  await look(play);
  await expect(line(play.canvasElement).getBoundingClientRect().height).toBe(21);
};

export default {
  title: 'Components/Agent/AgentLine',
  id: 'agent-parts-agentline',
  component: AgentLine,
};

export const Default = { args: fixtures.default, play: oneRow };

export const Working = { args: fixtures.working, play: oneRow };

export const WaitingForInput = { args: fixtures.waitingForInput, play: oneRow };

export const Error = { args: fixtures.error, play: oneRow };

export const Done = { args: fixtures.done, play: oneRow };

export const Long = {
  args: fixtures.long,
  play: async (play: Play) => {
    const root = play.canvasElement;
    await reflowsAt(root, 320);
    await look(play);
    await expect(line(root).getBoundingClientRect().height).toBeGreaterThan(21);
    const [label, state] = [part(root, 'label'), part(root, 'state')];
    await expect(state.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      label.getBoundingClientRect().bottom,
    );
    for (const divider of root.querySelectorAll('[data-part="divider"]')) {
      const text = divider.parentElement?.querySelector('[data-part]') as Element;
      const lines = [...text.getClientRects()];
      const dot = divider.getBoundingClientRect();
      await expect(dot.top).toBe(lines.at(-1)?.top);
      await expect(dot.left).toBeGreaterThan(lines.at(-1)?.right ?? 0);
    }
  },
};
