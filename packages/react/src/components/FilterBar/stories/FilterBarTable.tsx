import { dataTable, type FilterBarProps } from '@odere-pro/ui-components-kit-core';
import DataTable from '../../DataTable/DataTable.tsx';
import FilterBar from '../FilterBar.tsx';

const captions: Record<string, string> = {
  orders: 'Orders',
  'orders-long': 'Orders of the long week',
};

const tableNamed = (id: string) => {
  const found = Object.values(dataTable.fixtures).find((fixture) => fixture.id === id);
  if (!found) throw new Error(`FilterBarTable: no DataTable fixture has the id ${id}`);
  return found;
};

export default function FilterBarTable(props: FilterBarProps) {
  const id = props.table ?? '';
  const table = tableNamed(id);
  return (
    <>
      <FilterBar {...props} />
      <DataTable {...table} caption={captions[id] ?? table.caption} />
    </>
  );
}
