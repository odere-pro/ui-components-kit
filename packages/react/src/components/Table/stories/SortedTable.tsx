import { useState } from 'react';
import type { tableChoices } from '@odere-pro/ui-components-kit-core';
import Table from '../Table.tsx';
import { rowOf, sorted, texts } from './stores.ts';

export default function SortedTable() {
  const [sort, setSort] = useState<tableChoices.TableSort>({ column: 0, direction: 'ascending' });
  const [current, setCurrent] = useState<string>();
  const shown = sorted(sort);
  const currentRow = shown.findIndex(({ name }) => name === current);
  return (
    <Table
      {...texts}
      data-sorts-rows=""
      rows={shown.map(rowOf)}
      sortColumn={sort.column}
      sortDirection={sort.direction}
      currentRow={currentRow < 0 ? undefined : currentRow}
      onChangeSort={({ detail }) => setSort(detail)}
      onChooseRow={({ detail }) => setCurrent(shown[detail.row]?.name)}
    />
  );
}
