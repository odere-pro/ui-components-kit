import type { FilterBarProps } from '@odere-pro/ui-components-kit-core';
import Badge from '../../Badge/Badge.tsx';
import Field from '../../Field/Field.tsx';
import Table from '../../Table/Table.tsx';
import FilterBar from '../FilterBar.tsx';

const orders = [
  { customer: 'Zoë Nyström', order: '1042', state: 'waiting', label: 'Waiting', tone: 'warn' },
  { customer: 'Jon Nyström', order: '1041', state: 'sent', label: 'Sent', tone: 'pass' },
  { customer: 'Maria Costa', order: '1040', state: 'waiting', label: 'Waiting', tone: 'warn' },
] as const;

export default function FilterBarByName(props: FilterBarProps) {
  return (
    <div style={{ display: 'grid', gap: 'var(--ui-space-5)' }}>
      <Field
        id={props.searchField ?? undefined}
        type="search"
        label="Find a customer"
        name="customer"
      />
      <FilterBar {...props} />
      <Table
        id={props.table ?? ''}
        caption="Orders"
        head={['Customer', 'Order', 'State']}
        rows={[]}
        rowsContent={
          <>
            <thead>
              <tr>
                <th scope="col">Customer</th>
                <th scope="col">Order</th>
                <th scope="col">State</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(({ customer, order, state, label, tone }) => (
                <tr key={order} data-values={state}>
                  <th scope="row" data-short="">
                    {customer}
                  </th>
                  <td data-short="">{order}</td>
                  <td data-short="">
                    <Badge label={label} tone={tone} />
                  </td>
                </tr>
              ))}
            </tbody>
          </>
        }
      />
    </div>
  );
}
