import { popoverPanel } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, within } from 'storybook/test';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { keepPage, startExample, type Play } from '../shared/story.ts';
import FilterInAPopover from './FilterInAPopover.svelte';
import { bindFilterInAPopover } from './filter-in-a-popover.ts';

const start = async (canvas: HTMLElement) => {
  await startExample(canvas, popoverPanel.bindPopovers, bindFilterInAPopover);
  return within(canvas);
};

const trigger = (canvas: HTMLElement) => within(canvas).getByRole('button', { name: 'Filter' });

const opened = async (canvas: HTMLElement) => {
  await userEvent.click(trigger(canvas));
  const panel = within(canvas).getByRole('dialog', { name: 'Filter' });
  await settled(panel);
  return within(panel);
};

const choose = async (canvas: HTMLElement) => {
  const panel = await opened(canvas);
  await userEvent.selectOptions(panel.getByLabelText('Store'), 'Södermalm');
  await userEvent.click(panel.getByLabelText('Waiting'));
  return panel;
};

const orderNumbers = (canvas: HTMLElement) =>
  within(canvas)
    .getAllByRole('rowheader')
    .map((cell) => cell.textContent);

export default {
  title: 'Compositions/Overlays/Examples/Filter in a popover',
  id: 'components-filter-in-a-popover',
  component: FilterInAPopover,
  parameters: { layout: 'fullscreen' },
  beforeEach: keepPage,
};

export const Default = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    trigger(canvasElement).focus();
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByLabelText('Store')).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await expect(trigger(canvasElement)).toHaveFocus();
    await expect(canvas.queryByRole('dialog')).toBeNull();
    await expect(orderNumbers(canvasElement)).toHaveLength(8);
  },
};

export const Open = {
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    await start(canvasElement);
    const panel = await choose(canvasElement);
    await expect(panel.getByRole('button', { name: 'Show the orders' })).toBeVisible();
    await expect(orderNumbers(canvasElement)).toHaveLength(8);
  },
};

export const Filtered = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    const panel = await choose(canvasElement);
    await userEvent.click(panel.getByRole('button', { name: 'Show the orders' }));
    await expect(orderNumbers(canvasElement)).toEqual(['1042', '1039']);
    await expect(canvas.getByRole('status')).toHaveTextContent('2 of 8 orders: Södermalm, Waiting');
    await expect(trigger(canvasElement)).toHaveFocus();
  },
};

export const Cleared = {
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    const panel = await choose(canvasElement);
    await userEvent.click(panel.getByRole('button', { name: 'Show the orders' }));
    await userEvent.click((await opened(canvasElement)).getByRole('button', { name: 'Clear' }));
    await expect(orderNumbers(canvasElement)).toHaveLength(8);
    await expect(canvas.getByRole('status')).toHaveTextContent('8 orders');
  },
};

export const NotApplied = {
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    await start(canvasElement);
    await choose(canvasElement);
    await userEvent.keyboard('{Escape}');
    await expect(orderNumbers(canvasElement)).toHaveLength(8);
    const panel = await opened(canvasElement);
    await expect(panel.getByLabelText('Store')).toHaveValue('');
    await expect(panel.getByLabelText('Waiting')).not.toBeChecked();
  },
};
