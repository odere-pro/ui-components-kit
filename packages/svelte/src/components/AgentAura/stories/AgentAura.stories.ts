import { agentAura } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import {
  auraCorner,
  auraEnds,
  auraIsGone,
  auraShows,
  bindAuras,
  edgeOf,
  pulseOf,
} from '../../../test/aura.ts';
import Button from '../../Button/Button.svelte';
import Field from '../../Field/Field.svelte';
import Select from '../../Select/Select.svelte';
import AgentAura from '../AgentAura.svelte';

type Play = { canvasElement: HTMLElement };

const { fixtures } = agentAura;
const rootOf = (canvas: HTMLElement) => {
  bindAuras(canvas);
  return firstOf<HTMLElement>(canvas, '.ui-agent-aura');
};
const wordsOf = (canvas: HTMLElement) =>
  firstOf<HTMLElement>(canvas, '[role="status"] > [data-part="state"]');
const slotOf = (component: unknown, props: object) => ({ default: { component, props } });
const writing = slotOf(Button, { label: 'Write a summary' });

export default {
  title: 'Components/AI overlay/AgentAura/Checks',
  id: 'components-agentaura',
  component: AgentAura,
  tags: ['!dev'],
};

export const Default = {
  args: {
    ...fixtures.working,
    slots: slotOf(Field, {
      label: 'Summary',
      name: 'summary',
      value: 'The report counts only',
      help: fixtures.default.stateLabel,
    }),
  },
  play: async ({ canvasElement }: Play) => {
    const root = rootOf(canvasElement);
    await auraShows(firstOf(root, '[data-part="box"]'));
    const words = firstOf(root, '[data-part="help"]');
    await expect(words).toBeVisible();
    await expect(words.textContent).toBe(wordsOf(canvasElement).textContent);
  },
};

export const Stopped = {
  args: { ...fixtures.default, slots: writing },
  play: async ({ canvasElement }: Play) => {
    const root = rootOf(canvasElement);
    const button = firstOf(root, 'button');
    await auraIsGone(root);
    await expect(wordsOf(canvasElement)).not.toBeVisible();
    await expect(root.getBoundingClientRect()).toEqual(button.getBoundingClientRect());
  },
};

export const Working = {
  args: { ...fixtures.working, slots: writing },
  play: async ({ canvasElement }: Play) => {
    const root = rootOf(canvasElement);
    await auraShows(root);
    await expect(auraEnds(root)).toEqual([5000]);
    await expect(auraCorner(root)).toBe('10px');
    await expect(wordsOf(canvasElement).textContent).toBe('agent-2 is writing a summary');
    await expect(getComputedStyle(wordsOf(canvasElement)).display).not.toBe('none');
    await expect(firstOf(root, 'button')).toHaveAccessibleName('Write a summary');
  },
};

export const AroundTheInput = {
  args: {
    stateLabel: 'agent-2 is filling in this field',
    working: true,
    slots: slotOf(Field, {
      label: 'Agent name',
      name: 'agent',
      value: 'agent-2',
      help: 'agent-2 is filling in this field',
    }),
  },
  play: async ({ canvasElement }: Play) => {
    const root = rootOf(canvasElement);
    const box = firstOf(root, '[data-part="box"]');
    await auraShows(box);
    await expect(edgeOf(root).content).toBe('none');
    const input = firstOf(root, 'input').getBoundingClientRect();
    await expect(box.getBoundingClientRect()).toEqual(input);
    const help = firstOf(root, '[data-part="help"]').getBoundingClientRect();
    await expect(help.top - input.bottom).toBe(8);
  },
};

export const DisabledField = {
  args: {
    stateLabel: 'agent-2 is filling in this field',
    working: true,
    slots: slotOf(Field, { label: 'Agent name', name: 'agent', value: 'agent-2', disabled: true }),
  },
  play: async ({ canvasElement }: Play) => {
    const box = firstOf(rootOf(canvasElement), '[data-part="box"]');
    await auraShows(box);
    await expect(getComputedStyle(box).opacity).toBe('1');
    await expect(getComputedStyle(firstOf(box, 'input')).opacity).toBe('0.4');
  },
};

export const DisabledSelect = {
  tags: ['!dev', 'visual-none'],
  args: {
    stateLabel: 'agent-2 chooses a model',
    working: true,
    slots: slotOf(Select, {
      label: 'Model',
      name: 'model',
      options: [{ value: 'large', label: 'Large' }],
      disabled: true,
    }),
  },
  play: async ({ canvasElement }: Play) => {
    const box = firstOf(rootOf(canvasElement), '[data-part="box"]');
    await auraShows(box);
    for (const part of ['select', '[data-part="chevron"]'])
      await expect(getComputedStyle(firstOf(box, part)).opacity, part).toBe('0.4');
  },
};

export const Starts = {
  args: { ...fixtures.default, slots: writing },
  play: async ({ canvasElement }: Play) => {
    const root = rootOf(canvasElement);
    const height = root.getBoundingClientRect().height;
    root.dataset.working = '';
    await auraShows(root);
    await expect(getComputedStyle(wordsOf(canvasElement)).display).not.toBe('none');
    await expect(root.getBoundingClientRect().height).toBe(height);
    delete root.dataset.working;
    await auraIsGone(root);
    await expect(getComputedStyle(wordsOf(canvasElement)).display).toBe('none');
    await expect(root.getBoundingClientRect().height).toBe(height);
  },
};

export const Still = {
  args: { ...fixtures.working, slots: writing },
  play: async ({ canvasElement }: Play) => {
    const root = rootOf(canvasElement);
    await auraShows(root);
    for (const one of root.getAnimations({ subtree: true })) one.finish();
    await expect(edgeOf(root).opacity).toBe('1');
    await expect(pulseOf(root).opacity).toBe('0.72');
  },
};
