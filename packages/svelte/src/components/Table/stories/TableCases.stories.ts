import { expect } from 'storybook/test';
import Table from '../Table.svelte';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { cellsOf, checks, linesOf, shortCellsStay, textOf, type Play } from './table-cells.ts';

export default {
  title: 'Components/Data/Table/Cases',
  id: 'components-table-cases',
  component: Table,
};

export const ShortCells = { args: checks, play: shortCellsStay };

export const FirstLine = {
  args: {
    ...checks,
    head: ['Rule of the project', 'Result', 'Note'],
    rows: checks.rows.slice(1),
  },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '390px';
    await expect(linesOf([...firstOf(canvasElement, 'thead tr').children])).toEqual([1, 1, 1]);
    const cells = cellsOf(canvasElement, 1);
    const [rule, result, note] = linesOf(cells);
    await expect([rule, result]).toEqual([1, 1]);
    await expect(note).toBeGreaterThan(1);
    const tops = cells.map((cell) => textOf(cell).top);
    await expect(new Set(tops).size).toBe(1);
  },
};

export const LongCell = {
  args: {
    caption: 'Checks of each rule',
    head: ['Rule', 'Result', 'Day', 'Note', 'Time (h)'],
    rows: [
      [
        'R-M10',
        'Not checked',
        'Monday',
        'A long note of the check that needs more than 1 line',
        '2.5',
      ],
    ],
    numeric: [4],
    total: ['Total of all the checks of this week', '', '', '', '2.5'],
  },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '320px';
    const cells = cellsOf(canvasElement, 1);
    const note = cells[3] as HTMLElement;
    await expect(note.getBoundingClientRect().width).toBeGreaterThanOrEqual(144);
    await expect(textOf(note).lines).toBeGreaterThan(1);
    await expect(linesOf(cells.filter((cell) => cell !== note))).toEqual([1, 1, 1, 1]);
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(320);
  },
};
