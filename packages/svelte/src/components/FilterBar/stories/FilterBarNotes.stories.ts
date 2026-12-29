import { filters, rowNotes } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import FilterBarNotes from './FilterBarNotes.svelte';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';

type Play = { canvasElement: HTMLElement };

const args = {
  table: 'orders-with-notes',
  label: 'Filter by state',
  count: '{shown} of {total} rows in {caption}',
  filters: [
    { value: '', label: 'All' },
    { value: 'waiting', label: 'Waiting' },
    { value: 'sent', label: 'Sent' },
  ],
};

const partsOf = (canvasElement: HTMLElement) => {
  rowNotes.bindRowNotes(canvasElement);
  filters.bindFilterBars(canvasElement);
  const row = firstOf<HTMLElement>(canvasElement, '#note-order-1041');
  const note = row.nextElementSibling as HTMLElement;
  const count = firstOf(canvasElement, '.ui-filter-bar [role="status"]');
  return { canvas: within(canvasElement), row, note, count };
};

export default {
  title: 'Compositions/Forms/FilterBar/Rows with notes',
  id: 'components-filterbar-rows-with-notes',
  component: FilterBarNotes,
  tags: ['visual-none'],
};

export const NoteUnderFilter = {
  args,
  play: async ({ canvasElement }: Play) => {
    const { canvas, row, note, count } = partsOf(canvasElement);
    await expect(count).toHaveTextContent('3 of 3 rows in Orders');
    await userEvent.click(firstOf(row, 'td'));
    await expect(note).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Waiting' }));
    await expect(count).toHaveTextContent('2 of 3 rows in Orders');
    await expect(row).not.toBeVisible();
    await expect(note).not.toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'All' }));
    await expect(row).toBeVisible();
    await waitFor(() => expect(note).not.toBeVisible());
  },
};

export const LinkToHiddenRow = {
  args,
  play: async ({ canvasElement }: Play) => {
    const { canvas, row, note, count } = partsOf(canvasElement);
    const { href } = window.location;
    await userEvent.click(canvas.getByRole('button', { name: 'Waiting' }));
    await expect(row).not.toBeVisible();
    window.history.replaceState(window.history.state, '', '#note-order-1041');
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    await expect(row).toBeVisible();
    await waitFor(() => expect(note).toBeVisible());
    await expect(canvas.getByRole('button', { name: 'All' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await expect(count).toHaveTextContent('3 of 3 rows in Orders');
    window.history.replaceState(window.history.state, '', href);
  },
};
