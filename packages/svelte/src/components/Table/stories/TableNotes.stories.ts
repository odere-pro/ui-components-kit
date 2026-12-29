import { rowNotes } from '@odere-pro/ui-components-kit-core';
import { chevronRight16 } from '@odere-pro/ui-components-kit-icons';
import { expect, userEvent } from 'storybook/test';
import RowNotes from './RowNotes.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';

type Play = { canvasElement: HTMLElement };

const partsOf = (canvas: HTMLElement) => {
  const table = firstOf<HTMLElement>(canvas, 'table');
  if (!table.hasAttribute('data-ui-bound')) rowNotes.bindRowNotes(canvas);
  return {
    row: firstOf<HTMLElement>(canvas, '#order-1042'),
    note: firstOf<HTMLElement>(canvas, '#note-1042'),
    second: firstOf<HTMLElement>(canvas, '#order-1041'),
    secondNote: firstOf<HTMLElement>(canvas, '#note-1041'),
  };
};

const says = (row: HTMLElement, state: 'closed' | 'open') =>
  expect(firstOf(row, 'th')).toHaveTextContent(new RegExp(`Details ${state}$`));

export default {
  title: 'Components/Data/Table/Note of a row',
  id: 'components-table-note-of-a-row',
  component: RowNotes,
};

export const RowNote = {
  play: async ({ canvasElement }: Play) => {
    const { row, note, second, secondNote } = partsOf(canvasElement);
    const heights = [row, second].map((part) => part.getBoundingClientRect().height);
    await expect(heights).toEqual([55, 55]);
    await expect(note).not.toBeVisible();
    await says(row, 'closed');
    const chevron = firstOf<SVGElement>(row, 'th > svg');
    await expect(chevronRight16).toContain(chevron.innerHTML.replace(/><\/path>$/, '/>'));
    await expect(getComputedStyle(chevron).color).toBe(tokenRgb('--ui-color-muted'));
    await expect(getComputedStyle(row).cursor).toBe('pointer');
    await userEvent.click(firstOf(second, 'a'));
    await expect(secondNote).not.toBeVisible();
    await userEvent.click(firstOf(second, 'td:last-child'));
    await expect(secondNote).toBeVisible();
    await userEvent.click(firstOf(second, 'td:last-child'));
    await expect(secondNote).not.toBeVisible();
    await userEvent.click(firstOf(second, 'td:last-child'));
    row.focus();
    await userEvent.keyboard('{Enter}');
    await expect(note).toBeVisible();
    await expect(secondNote).not.toBeVisible();
    await says(row, 'open');
    await says(second, 'closed');
    await expect(getComputedStyle(chevron).rotate).toBe('90deg');
    await expect(row).toHaveFocus();
    const ring = getComputedStyle(row);
    await expect(ring.outlineStyle).toBe('solid');
    await expect(ring.outlineWidth).toBe('2px');
    await expect(ring.outlineOffset).toBe('-4px');
    await expect(ring.outlineColor).toBe(tokenRgb('--ui-color-focus'));
    const [start, end] = [row.firstElementChild, row.lastElementChild] as [Element, Element];
    await expect(getComputedStyle(start).paddingInlineStart).toBe('8px');
    await expect(getComputedStyle(end).paddingInlineEnd).toBe('8px');
    await userEvent.tab();
    await userEvent.tab();
    await expect(firstOf(note, 'button')).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await expect(note).not.toBeVisible();
    await expect(row).toHaveFocus();
    await expect(canvasElement.querySelector('tr[role], tr[aria-expanded]')).toBeNull();
  },
};

export const RowNoteOpen = {
  play: async ({ canvasElement }: Play) => {
    const { row, note } = partsOf(canvasElement);
    const widths = () =>
      [...row.children].map((cell) => Math.round(cell.getBoundingClientRect().width));
    const before = widths();
    await userEvent.click(firstOf(row, 'td:last-child'));
    await expect(note).toBeVisible();
    await expect(widths()).toEqual(before);
    await expect(firstOf(note, 'td')).toHaveAttribute('colspan', '3');
    await expect(getComputedStyle(firstOf(note, 'h3')).fontWeight).toBe('500');
  },
};

export const RowNoteNarrow = {
  play: async ({ canvasElement }: Play) => {
    const { row, note } = partsOf(canvasElement);
    firstOf<HTMLElement>(canvasElement, 'table').style.minInlineSize = '600px';
    canvasElement.style.inlineSize = '320px';
    await userEvent.click(firstOf(row, 'td:last-child'));
    const scroll = firstOf<HTMLElement>(canvasElement, '.ui-table');
    const shown = scroll.getBoundingClientRect();
    for (const left of [0, 100, scroll.scrollWidth]) {
      scroll.scrollLeft = left;
      for (const part of note.querySelectorAll('td > *')) {
        const box = part.getBoundingClientRect();
        await expect(Math.abs(box.left - shown.left - 8)).toBeLessThanOrEqual(1);
        await expect(box.right).toBeLessThanOrEqual(shown.right - 7);
      }
    }
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(320);
    scroll.scrollLeft = 0;
  },
};

export const RowNoteLink = {
  play: async ({ canvasElement }: Play) => {
    const { href } = window.location;
    window.history.replaceState(window.history.state, '', '#order-1040');
    partsOf(canvasElement);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    await expect(firstOf(canvasElement, '#note-1040')).toBeVisible();
    await expect(firstOf(canvasElement, '#note-1042')).not.toBeVisible();
    window.history.replaceState(window.history.state, '', href);
  },
};
