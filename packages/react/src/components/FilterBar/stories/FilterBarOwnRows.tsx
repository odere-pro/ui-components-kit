import type { FilterBarProps } from '@odere-pro/ui-components-kit-core';
import Badge from '../../Badge/Badge.tsx';
import Button from '../../Button/Button.tsx';
import Table from '../../Table/Table.tsx';
import FilterBar from '../FilterBar.tsx';

const orders = [
  { order: '1042', state: 'waiting', label: 'Waiting', tone: 'warn' },
  { order: '1041', state: 'sent', label: 'Sent', tone: 'pass' },
  { order: '1040', state: 'waiting', label: 'Waiting', tone: 'warn' },
] as const;

export default function FilterBarOwnRows(props: FilterBarProps) {
  return (
    <>
      <FilterBar {...props} />
      <Table
        id={props.table ?? ''}
        caption="Orders"
        head={['Order', 'State', 'Action']}
        rows={[]}
        rowsContent={
          <>
            <thead>
              <tr>
                <th scope="col">Order</th>
                <th scope="col">State</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(({ order, state, label, tone }) => (
                <tr key={order} data-values={state}>
                  <th scope="row" data-short="">
                    {order}
                  </th>
                  <td data-short="">
                    <Badge label={label} tone={tone} />
                  </td>
                  <td data-short="">
                    <Button label={`Open ${order}`} value={order} />
                  </td>
                </tr>
              ))}
            </tbody>
          </>
        }
      />
    </>
  );
}
