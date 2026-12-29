import { filters } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, within } from 'storybook/test';
import { keepPage, startExample, type Play } from '../shared/story.ts';
import Questions from './Questions.svelte';
import { questions, readers } from './data.ts';

const start = async (canvas: HTMLElement) => {
  await startExample(canvas, filters.bindFilterBars);
  return within(canvas);
};

const keepAddress = () => {
  const { href } = window.location;
  const stop = keepPage();
  return () => {
    stop();
    window.history.replaceState(window.history.state, '', href);
  };
};

export default {
  title: 'Compositions/Content/Examples/Questions',
  id: 'components-questions',
  component: Questions,
  parameters: { layout: 'fullscreen' },
  beforeEach: keepAddress,
};

export const Default = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await expect(canvas.getAllByRole('heading')).toHaveLength(questions.length);
    await expect(canvas.getByText('5 of 5 questions in Questions')).toBeVisible();
  },
};

export const FiltersAReader = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    for (const { value, label } of readers) {
      await userEvent.click(canvas.getByRole('button', { name: label }));
      const count = questions.filter((question) => question.readers.includes(value)).length;
      await expect(canvas.getAllByRole('heading')).toHaveLength(count);
      await expect(canvas.getByText(`${String(count)} of 5 questions in Questions`)).toBeVisible();
    }
  },
};

export const OpensFromAnAddress = {
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'I build the service' }));
    await expect(canvas.queryByRole('heading', { name: /When is an order late/ })).toBeNull();
    window.history.replaceState(window.history.state, '', '#question-late-order');
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    await expect(canvas.getByRole('heading', { name: /When is an order late/ })).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'All' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  },
};
