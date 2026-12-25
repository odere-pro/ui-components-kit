import { dialogOpening, toastMessages } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { keepPage, startExample, type Play } from '../shared/story.ts';
import EditInADialog from './EditInADialog.svelte';
import { bindEditInADialog } from './edit-in-a-dialog.ts';

const start = (canvas: HTMLElement) =>
  startExample(canvas, dialogOpening.bindDialogs, toastMessages.bindToasts, bindEditInADialog);

const opened = async (canvas: HTMLElement) => {
  await userEvent.click(within(canvas).getByRole('button', { name: 'Edit the store' }));
  const element = within(canvas).getByRole('dialog', { name: 'Edit the store' });
  await settled(element);
  return { element, dialog: within(element) };
};

const write = async (field: HTMLElement, text: string) => {
  await userEvent.clear(field);
  await userEvent.type(field, text);
};

const NAME = 'Web address (required)';

export default {
  title: 'Compositions/Overlays/Examples/Edit in a dialog',
  id: 'components-edit-in-a-dialog',
  component: EditInADialog,
  parameters: { layout: 'fullscreen' },
  beforeEach: keepPage,
};

export const Default = {
  play: async ({ canvasElement }: Play) => {
    await start(canvasElement);
    const { element, dialog } = await opened(canvasElement);
    const street = dialog.getByLabelText('Street (required)');
    await expect(street).toHaveFocus();
    await write(street, 'Hornsgatan 8');
    await userEvent.click(dialog.getByRole('button', { name: 'Cancel' }));
    await expect(element).not.toBeVisible();
    await expect(street).toHaveValue('Götgatan 34');
    await expect(
      within(canvasElement).getByRole('button', { name: 'Edit the store' }),
    ).toHaveFocus();
  },
};

export const Invalid = {
  play: async ({ canvasElement }: Play) => {
    await start(canvasElement);
    const { element, dialog } = await opened(canvasElement);
    const web = dialog.getByLabelText(NAME);
    await write(web, 'sodermalm');
    await userEvent.click(dialog.getByRole('button', { name: 'Save' }));
    await expect(element).toBeVisible();
    await expect(web).toHaveFocus();
    await expect(web).toBeInvalid();
    await expect(web).toHaveAccessibleDescription(
      'Invalid. Write the full address, with https:// at the start. The page of the store in the web shop',
    );
  },
};

export const Saved = {
  play: async ({ canvasElement }: Play) => {
    await start(canvasElement);
    const canvas = within(canvasElement);
    const { element, dialog } = await opened(canvasElement);
    const web = dialog.getByLabelText(NAME);
    await write(web, 'sodermalm');
    await userEvent.keyboard('{Enter}');
    await expect(element).toBeVisible();
    await write(web, 'https://example.com/stores/14');
    await userEvent.keyboard('{Enter}');
    await expect(element).not.toBeVisible();
    await expect(web).toBeValid();
    await expect(canvas.getByText('https://example.com/stores/14')).toBeVisible();
    await waitFor(() => expect(canvas.getByRole('status')).toHaveTextContent('The store is saved'));
    await expect(canvas.getByRole('button', { name: 'Edit the store' })).toHaveFocus();
  },
};
