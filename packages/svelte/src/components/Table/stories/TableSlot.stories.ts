import SlotCells from './SlotCells.svelte';
import { checks, shortCellsStay } from './table-cells.ts';

export default {
  title: 'Components/Data/Table/Cells in the slot',
  id: 'components-table-cells-in-the-slot',
  component: SlotCells,
};

export const ShortCellsSlot = { args: checks, play: shortCellsStay };
