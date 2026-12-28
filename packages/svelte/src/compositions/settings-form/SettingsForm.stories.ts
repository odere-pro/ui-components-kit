import { appNavList, errorLinks, toastMessages } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { answerAfter, heldAnswer } from '../shared/fake-server.ts';
import { keepPage, startExample, toastSays, type Play } from '../shared/story.ts';
import SettingsForm from './SettingsForm.svelte';
import { settingsForm } from './settings-form.ts';

const start = async (canvas: HTMLElement, answer = answerAfter(1)) => {
  await startExample(
    canvas,
    appNavList.bindAppNavs,
    errorLinks.bindErrorSummaries,
    toastMessages.bindToasts,
    settingsForm(answer),
  );
  return within(canvas);
};

const write = async (field: HTMLElement, text: string) => {
  await userEvent.clear(field);
  if (text !== '') await userEvent.type(field, text);
};

const summaryIn = (canvas: HTMLElement) =>
  within(canvas).queryByRole('group', { name: /^Error: / });

const save = (canvas: HTMLElement) =>
  userEvent.click(within(canvas).getByRole('button', { name: 'Save the settings' }));

const withFaults = async (canvas: HTMLElement) => {
  await write(within(canvas).getByLabelText('Name (required)'), '');
  await write(within(canvas).getByLabelText('Web address (required)'), 'sodermalm');
  await save(canvas);
};

export default {
  title: 'Compositions/Forms/Examples/Settings form',
  id: 'components-settings-form',
  component: SettingsForm,
  parameters: { layout: 'fullscreen' },
  beforeEach: keepPage,
};

export const Default = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await expect(summaryIn(canvasElement)).toBeNull();
    for (const name of ['Name (required)', 'Web address (required)'])
      await expect(canvas.getByLabelText(name)).toBeRequired();
    await expect(canvas.getByLabelText('Language')).toHaveValue('sv');
  },
};

export const PutBack = {
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    const name = canvas.getByLabelText('Name (required)');
    await write(name, 'Vasastan');
    await userEvent.click(canvas.getByLabelText('The finance team'));
    await userEvent.click(canvas.getByRole('button', { name: 'Put back the saved values' }));
    await expect(name).toHaveValue('Södermalm');
    await expect(canvas.getByLabelText('The finance team')).not.toBeChecked();
    await expect(summaryIn(canvasElement)).toBeNull();
  },
};

export const Invalid = {
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await withFaults(canvasElement);
    const summary = canvas.getByRole('group', { name: 'Error: 2 fields need a change' });
    await waitFor(() => expect(summary).toHaveFocus());
    const links = within(summary).getAllByRole('link');
    await expect(links.map((link) => link.textContent)).toEqual([
      'Name: Give the store a name.',
      'Web address: Write the full address, with https:// at the start.',
    ]);
    await expect(canvas.getByLabelText('Web address (required)')).toHaveAccessibleDescription(
      'Invalid. Write the full address, with https:// at the start. The page of the store in the web shop',
    );
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByLabelText('Web address (required)')).toHaveFocus();
  },
};

export const Sending = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement, heldAnswer().answer);
    const button = canvas.getByRole('button', { name: 'Save the settings' });
    await document.fonts.ready;
    const { width } = button.getBoundingClientRect();
    await save(canvasElement);
    await expect(canvas.getByText('The app saves the settings')).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Saving' })).toHaveAttribute(
      'aria-disabled',
      'true',
    );
    await expect(button.getBoundingClientRect().width).toBe(width);
  },
};

export const ChangedWhileSending = {
  tags: ['!dev', 'visual-none'],
  play: async ({ canvasElement }: Play) => {
    const { answer, send } = heldAnswer();
    const canvas = await start(canvasElement, answer);
    const name = canvas.getByLabelText('Name (required)');
    const language = canvas.getByLabelText('Language');
    const finance = canvas.getByLabelText('The finance team');
    await write(name, 'Vasastan');
    await save(canvasElement);
    await write(name, 'Kungsholmen');
    await userEvent.selectOptions(language, 'en');
    await userEvent.click(finance);
    send();
    await toastSays(canvasElement, 'The settings are saved');
    await expect([name, language].map((field) => (field as HTMLInputElement).value)).toEqual([
      'Kungsholmen',
      'en',
    ]);
    await expect(finance).toBeChecked();
    await userEvent.click(canvas.getByRole('button', { name: 'Put back the saved values' }));
    await expect(name).toHaveValue('Vasastan');
    await expect(language).toHaveValue('sv');
    await expect(finance).not.toBeChecked();
  },
};

export const Sent = {
  play: async ({ canvasElement }: Play) => {
    const { answer, send } = heldAnswer();
    const canvas = await start(canvasElement, answer);
    await withFaults(canvasElement);
    await write(canvas.getByLabelText('Name (required)'), 'Vasastan');
    const web = canvas.getByLabelText('Web address (required)');
    await write(web, 'https://example.com/vasastan');
    await userEvent.keyboard('{Enter}');
    await expect(summaryIn(canvasElement)).toBeNull();
    await expect(web).toBeValid();
    send();
    await toastSays(canvasElement, 'The settings are saved');
    await expect(canvas.getByRole('button', { name: 'Save the settings' })).not.toHaveAttribute(
      'aria-disabled',
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Put back the saved values' }));
    await expect(canvas.getByLabelText('Name (required)')).toHaveValue('Vasastan');
  },
};
