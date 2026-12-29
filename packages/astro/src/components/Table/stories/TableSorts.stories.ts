import { tableChoices } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor } from 'storybook/test';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import SortedTable from './SortedTable.astro';
import { sortsRows } from './sorts-rows.ts';

type Play = { canvasElement: HTMLElement };

export default {
  title: 'Components/Data/Table/A page that sorts',
  id: 'components-table-a-page-that-sorts',
  component: SortedTable,
};

const names = (root: HTMLElement) =>
  [...root.querySelectorAll('tbody th')].map((cell) => cell.textContent.trim());

export const SortsAndChooses = {
  play: async ({ canvasElement }: Play) => {
    const stop = sortsRows(canvasElement);
    tableChoices.bindTableChoices(canvasElement);
    const orders = firstOf<HTMLButtonElement>(canvasElement, 'thead th:nth-child(3) button');
    await waitFor(() => expect(orders).toBeEnabled());
    await expect(names(canvasElement)).toEqual(['North', 'Old town', 'South']);
    await userEvent.click(firstOf(canvasElement, 'tbody tr:nth-child(1) td'));
    await waitFor(() =>
      expect(firstOf(canvasElement, 'tbody tr:nth-child(1)')).toHaveAttribute(
        'aria-current',
        'true',
      ),
    );
    await userEvent.click(orders);
    await waitFor(() => expect(names(canvasElement)).toEqual(['South', 'North', 'Old town']));
    await userEvent.click(orders);
    await waitFor(() => expect(names(canvasElement)).toEqual(['Old town', 'North', 'South']));
    await expect(orders).toHaveFocus();
    await expect(orders.closest('th')).toHaveAttribute('aria-sort', 'descending');
    await expect(firstOf(canvasElement, 'tbody tr:nth-child(2)')).toHaveAttribute(
      'aria-current',
      'true',
    );
    orders.blur();
    await userEvent.unhover(orders);
    stop();
  },
};
