import { copy } from '@odere-pro/ui-components-kit-core';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { keepPage, startExample, type Play } from '../shared/story.ts';
import StepsWithCommands from './StepsWithCommands.svelte';

const start = async (canvas: HTMLElement, writeText = fn(() => Promise.resolve())) => {
  const options = { resetMs: 60000 };
  await startExample(
    canvas,
    (root) => copy.bindCopyButtons(root, { writeText }, options),
    (root) => copy.bindInlineCommands(root, { writeText }, options),
  );
  return { canvas: within(canvas), writeText };
};

const refuse = () => fn(() => Promise.reject(new Error('denied')));

export default {
  title: 'Compositions/Content/Examples/Steps with commands',
  id: 'components-steps-with-commands',
  component: StepsWithCommands,
  parameters: { layout: 'fullscreen' },
  beforeEach: keepPage,
};

export const Default = {
  play: async ({ canvasElement }: Play) => {
    const { canvas } = await start(canvasElement);
    const names = canvas
      .getAllByRole('button')
      .map((button) => button.textContent?.replace(/\s+/g, ' ').trim());
    await expect(new Set(names).size).toBe(names.length);
    await expect(canvas.getByRole('table', { name: 'The tools that you need' })).toBeVisible();
    await expect(canvas.getByRole('note', { name: 'Use a test database' })).toBeVisible();
  },
};

export const CopiesAStep = {
  play: async ({ canvasElement }: Play) => {
    const { canvas, writeText } = await start(canvasElement);
    const button = canvas.getByRole('button', {
      name: 'Copy the commands that start the service',
    });
    await userEvent.click(button);
    await expect(writeText).toHaveBeenLastCalledWith(
      '# The first start takes 20 s\nmake seed --week\nmake start PORT=8080',
    );
    await waitFor(() => expect(within(button).getByText('Copied')).toBeVisible());
    await userEvent.click(canvas.getByRole('button', { name: 'Copy cd store-orders' }));
    await expect(writeText).toHaveBeenLastCalledWith('cd store-orders');
  },
};

export const CopyRefused = {
  play: async ({ canvasElement }: Play) => {
    const { canvas } = await start(canvasElement, refuse());
    const button = canvas.getByRole('button', { name: 'Copy the command that gets the code' });
    await userEvent.click(button);
    await waitFor(() => expect(within(button).getByText('Error: Select the text')).toBeVisible());
  },
};

export const OnAPhone = {
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    const { canvas } = await start(canvasElement);
    canvasElement.style.inlineSize = '390px';
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(390);
    const list = firstOf<HTMLElement>(canvasElement, 'ol');
    await expect(list.scrollWidth).toBeLessThanOrEqual(list.clientWidth);
    await expect(canvas.getByRole('button', { name: 'Copy pnpm install' })).toBeVisible();
  },
};
