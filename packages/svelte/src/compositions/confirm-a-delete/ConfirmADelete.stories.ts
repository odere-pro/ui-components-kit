import { dialogOpening, toastMessages } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { keepPage, startExample, type Play } from '../shared/story.ts';
import ConfirmADelete from './ConfirmADelete.svelte';
import { bindConfirmADelete } from './confirm-a-delete.ts';

const start = async (canvas: HTMLElement) => {
  await startExample(
    canvas,
    dialogOpening.bindDialogs,
    toastMessages.bindToasts,
    bindConfirmADelete,
  );
  return within(canvas);
};

const deleteButton = (canvas: HTMLElement) =>
  within(canvas).getByRole('button', { name: 'Delete the report Low stock' });

const ask = async (canvas: HTMLElement) => {
  await userEvent.click(deleteButton(canvas));
  const dialog = within(canvas).getByRole('dialog', { name: 'Delete the report Low stock?' });
  await settled(dialog);
  return dialog;
};

const confirm = async (canvas: HTMLElement) => {
  const dialog = await ask(canvas);
  await userEvent.click(within(dialog).getByRole('button', { name: 'Delete the report' }));
  await waitFor(() =>
    expect(within(canvas).getByRole('status')).toHaveTextContent('The report Low stock is deleted'),
  );
  await settled(firstOf(canvas, '.ui-toast'));
};

export default {
  title: 'Compositions/Overlays/Examples/Confirm a delete',
  id: 'components-confirm-a-delete',
  component: ConfirmADelete,
  parameters: { layout: 'fullscreen' },
  beforeEach: keepPage,
};

export const Default = {
  play: async ({ canvasElement }: Play) => {
    await start(canvasElement);
    const opener = deleteButton(canvasElement);
    opener.focus();
    await userEvent.keyboard('{Enter}');
    const dialog = within(canvasElement).getByRole('dialog');
    await settled(dialog);
    await expect(dialog).toBeVisible();
    await userEvent.click(within(dialog).getByRole('button', { name: 'Cancel' }));
    await expect(dialog).not.toBeVisible();
    await expect(opener).toHaveFocus();
    await expect(within(canvasElement).getAllByRole('article')).toHaveLength(3);
  },
};

export const Asks = {
  play: async ({ canvasElement }: Play) => {
    await start(canvasElement);
    await expect(await ask(canvasElement)).toBeVisible();
  },
};

export const Deleted = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await confirm(canvasElement);
    await expect(canvas.queryByRole('article', { name: 'Low stock' })).toBeNull();
    await expect(canvas.getByRole('heading', { name: 'Saved reports' })).toHaveFocus();
  },
};

export const Undone = {
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await confirm(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Undo' }));
    await expect(canvas.getByRole('article', { name: 'Low stock' })).toBeVisible();
    await expect(deleteButton(canvasElement)).toHaveFocus();
    await expect(canvas.getByRole('status')).toBeEmptyDOMElement();
  },
};
