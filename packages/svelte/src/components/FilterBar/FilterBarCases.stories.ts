import { filters } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, within } from 'storybook/test';
import FilterBarOwnRows from '../../test/FilterBarOwnRows.svelte';

type Play = { canvasElement: HTMLElement };

const args = {
  table: 'orders-with-a-button',
  label: 'Filter by state',
  count: '{shown} of {total} rows in {caption}',
  filters: [
    { value: '', label: 'All' },
    { value: 'waiting', label: 'Waiting' },
    { value: 'sent', label: 'Sent' },
  ],
};

export default {
  title: 'Compositions/Forms/FilterBar/Cases',
  id: 'components-filterbar-cases',
  component: FilterBarOwnRows,
};

export const TableWithButtons = {
  args,
  play: async ({ canvasElement }: Play) => {
    filters.bindFilterBars(canvasElement);
    const canvas = within(canvasElement);
    const orders = () => canvas.getAllByRole('rowheader').map((cell) => cell.textContent);
    await expect(orders()).toEqual(['1042', '1041', '1040']);
    await userEvent.click(canvas.getByRole('button', { name: 'Sent' }));
    await expect(orders()).toEqual(['1041']);
    await userEvent.click(canvas.getByRole('button', { name: 'Waiting' }));
    await expect(orders()).toEqual(['1042', '1040']);
    await expect(canvas.getByRole('status')).toHaveTextContent('2 of 3 rows in Orders');
    await expect(canvas.queryByRole('button', { name: 'Open 1041' })).toBeNull();
    await expect(canvas.getByRole('button', { name: 'Open 1040' })).toBeVisible();
  },
};
