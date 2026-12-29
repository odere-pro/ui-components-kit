import { copy } from '@odere-pro/ui-components-kit-core';
import { expect, fn, userEvent, within } from 'storybook/test';
import { textOf } from '../shared/code.ts';
import { keepPage, startExample, type Play } from '../shared/story.ts';
import ApiReference from './ApiReference.svelte';
import { call, endpoints, statusCodes } from './data.ts';

const start = async (canvas: HTMLElement) => {
  const writeText = fn(() => Promise.resolve());
  await startExample(canvas, (root) =>
    copy.bindCopyButtons(root, { writeText }, { resetMs: 60000 }),
  );
  return { canvas: within(canvas), writeText };
};

export default {
  title: 'Compositions/Data/Examples/API reference',
  id: 'components-api-reference',
  component: ApiReference,
  parameters: { layout: 'fullscreen' },
  beforeEach: keepPage,
};

export const Default = {
  play: async ({ canvasElement }: Play) => {
    const { canvas, writeText } = await start(canvasElement);
    const table = canvas.getByRole('table', { name: 'Endpoints' });
    await expect(within(table).getAllByRole('rowheader')).toHaveLength(endpoints.length);
    const known = statusCodes.map(([code]) => code);
    const used = endpoints.flatMap(({ codes }) => codes.split(', '));
    await expect(used.filter((code) => !known.includes(code))).toEqual([]);
    await userEvent.click(canvas.getByRole('button', { name: 'Copy the example call' }));
    await expect(writeText).toHaveBeenLastCalledWith(textOf(call));
  },
};

export const NoApi = {
  name: 'No API',
  args: { hasApi: false },
  play: async ({ canvasElement }: Play) => {
    const { canvas } = await start(canvasElement);
    await expect(canvas.getByRole('note', { name: 'This service has no API' })).toBeVisible();
    await expect(canvas.queryByRole('table')).toBeNull();
  },
};

export const OnAPhone = {
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    await start(canvasElement);
    canvasElement.style.inlineSize = '390px';
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(390);
  },
};
