import { copy, filters } from '@odere-pro/ui-components-kit-core';
import { expect, fn, userEvent, within } from 'storybook/test';
import { keepPage, startExample, type Play } from '../shared/story.ts';
import CommandReference from './CommandReference.svelte';
import { commands, groups } from './data.ts';

const start = async (canvas: HTMLElement) => {
  const writeText = fn(() => Promise.resolve());
  await startExample(canvas, filters.bindFilterBars, (root) =>
    copy.bindInlineCommands(root, { writeText }, { resetMs: 60000 }),
  );
  return { canvas: within(canvas), writeText };
};

const shownRows = (canvas: HTMLElement) =>
  [...canvas.querySelectorAll('tbody tr')].filter((row) => row.checkVisibility());

export default {
  title: 'Compositions/Data/Examples/Command reference',
  id: 'components-command-reference',
  component: CommandReference,
  parameters: { layout: 'fullscreen' },
  beforeEach: keepPage,
};

export const Default = {
  play: async ({ canvasElement }: Play) => {
    const { canvas } = await start(canvasElement);
    await expect(canvas.getByText('10 of 10 rows in Commands')).toBeVisible();
    await expect(shownRows(canvasElement)).toHaveLength(commands.length);
  },
};

export const FiltersAGroup = {
  play: async ({ canvasElement }: Play) => {
    const { canvas } = await start(canvasElement);
    for (const { value, label } of groups) {
      await userEvent.click(canvas.getByRole('button', { name: label }));
      const count = commands.filter(({ group }) => group === value).length;
      await expect(shownRows(canvasElement)).toHaveLength(count);
      await expect(canvas.getByText(`${String(count)} of 10 rows in Commands`)).toBeVisible();
    }
    await userEvent.click(canvas.getByRole('button', { name: 'Test' }));
  },
};

export const CopiesACommand = {
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const { canvas, writeText } = await start(canvasElement);
    for (const { command } of commands) {
      await userEvent.click(canvas.getByRole('button', { name: `Copy ${command}` }));
      await expect(writeText).toHaveBeenLastCalledWith(command);
    }
  },
};

export const OnAPhone = {
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    const { canvas } = await start(canvasElement);
    canvasElement.style.inlineSize = '390px';
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(390);
    for (const { command } of commands) {
      const button = canvas.getByRole('button', { name: `Copy ${command}` });
      await expect(button.getClientRects()).toHaveLength(1);
      await expect(button.getBoundingClientRect().height).toBeLessThan(30);
    }
  },
};
