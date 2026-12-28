import { filters } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, within } from 'storybook/test';
import FilterBarByName from './FilterBarByName.svelte';

type Play = { canvasElement: HTMLElement };

export default {
  title: 'Compositions/Forms/FilterBar/By name',
  id: 'components-filterbar-by-name',
  component: FilterBarByName,
};

export const TableByName = {
  args: {
    table: 'orders-by-name',
    searchField: 'find-customer',
    label: 'Filter by state',
    count: '{shown} of {total} rows in {caption}',
    filters: [
      { value: '', label: 'All' },
      { value: 'waiting', label: 'Waiting' },
      { value: 'sent', label: 'Sent' },
    ],
  },
  play: async ({ canvasElement }: Play) => {
    filters.bindFilterBars(canvasElement);
    const canvas = within(canvasElement);
    const names = () => canvas.queryAllByRole('rowheader').map((cell) => cell.textContent);
    const field = canvas.getByRole('searchbox', { name: 'Find a customer' });
    await userEvent.type(field, '1040');
    await expect(names()).toEqual([]);
    await userEvent.clear(field);
    await userEvent.type(field, 'nystrom');
    await expect(names()).toEqual(['Zoë Nyström', 'Jon Nyström']);
    await userEvent.click(canvas.getByRole('button', { name: 'Waiting' }));
    await expect(names()).toEqual(['Zoë Nyström']);
    await expect(canvas.getByRole('status')).toHaveTextContent('1 of 3 rows in Orders');
    field.blur();
  },
};
