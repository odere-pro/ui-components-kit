import { expect } from 'storybook/test';
import InTable from './InTable.svelte';

type Play = { canvasElement: HTMLElement };

const rowsAre =
  (height: number) =>
  async ({ canvasElement }: Play) => {
    const rows = [...canvasElement.querySelectorAll('tbody tr')];
    await expect(rows.map((row) => row.getBoundingClientRect().height)).toEqual([
      height,
      height,
      height,
    ]);
    const box = canvasElement.querySelector('input');
    await expect(box).toHaveAccessibleName('Choose order 2184');
    const [place, row] = [box, rows[0]].map((part) => part?.getBoundingClientRect());
    const middle = (part?: DOMRect) => (part ? part.top + part.height / 2 : 0);
    await expect(Math.abs(middle(place) - middle(row))).toBeLessThanOrEqual(1);
  };

export default {
  title: 'Components/Forms/Checkbox/In a table',
  id: 'components-checkbox-in-a-table',
  component: InTable,
};

export const Default = { args: { compact: false }, play: rowsAre(55) };

export const Compact = { args: { compact: true }, play: rowsAre(34) };
