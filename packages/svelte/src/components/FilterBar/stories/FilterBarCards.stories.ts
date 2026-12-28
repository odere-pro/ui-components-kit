import { filters, taskReview } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, within } from 'storybook/test';
import FilterBarCards from './FilterBarCards.svelte';

type Play = { canvasElement: HTMLElement };

const args = {
  list: 'tasks',
  label: 'Filter by state',
  count: '{shown} of {total} in {caption}',
  filters: [
    { value: '', label: 'All' },
    { value: 'waiting-for-input', label: 'Waiting for input' },
    { value: 'working', label: 'Working' },
    { value: 'error', label: 'Error' },
    { value: 'done', label: 'Done' },
  ],
};

const bound = (canvasElement: HTMLElement) => {
  taskReview.bindTaskCards(canvasElement);
  filters.bindFilterBars(canvasElement);
  const canvas = within(canvasElement);
  return {
    canvas,
    titles: () => canvas.queryAllByRole('heading').map((title) => title.textContent),
    press: (name: string) => userEvent.click(canvas.getByRole('button', { name })),
    said: () => canvas.getByRole('status').textContent,
  };
};

export default {
  title: 'Compositions/Forms/FilterBar/Cards',
  id: 'components-filterbar-cards',
  component: FilterBarCards,
};

export const CardList = {
  args,
  play: async ({ canvasElement }: Play) => {
    const { canvas, titles, press, said } = bound(canvasElement);
    await expect(titles()).toHaveLength(4);
    await expect(said()).toBe('4 of 4 in Agent tasks');
    await press('Error');
    await expect(titles()).toEqual([]);
    await expect(said()).toBe('0 of 4 in Agent tasks');
    await press('Waiting for input');
    await expect(titles()).toEqual(['Count only the open orders', 'Sort the refunds by date']);
    await expect(said()).toBe('2 of 4 in Agent tasks');
    const [first, second] = canvas
      .getAllByRole('listitem')
      .map((item) => item.getBoundingClientRect());
    await expect((second?.top ?? 0) - (first?.bottom ?? 0)).toBe(21);
  },
};

export const CardListByName = {
  args: { ...args, list: 'tasks-by-name', searchField: 'find-task' },
  play: async ({ canvasElement }: Play) => {
    const { canvas, titles, press, said } = bound(canvasElement);
    const field = canvas.getByRole('searchbox', { name: 'Find a task' });
    await userEvent.type(field, 'the RT');
    await expect(titles()).toEqual(['Write the weekly report', 'Sort the refunds by date']);
    await expect(field).toHaveFocus();
    await press('Waiting for input');
    await expect(titles()).toEqual(['Sort the refunds by date']);
    await expect(said()).toBe('1 of 4 in Agent tasks');
    await userEvent.clear(field);
    await expect(titles()).toHaveLength(2);
    await userEvent.type(field, 'orders open');
    await expect(titles()).toEqual(['Count only the open orders']);
    await expect(said()).toBe('1 of 4 in Agent tasks');
    field.blur();
  },
};
