import { Fragment } from 'react';
import type { FilterBarProps } from '@odere-pro/ui-components-kit-core';
import Button from '../../Button/Button.tsx';
import FilterBar from '../FilterBar.tsx';
import Link from '../../Link/Link.tsx';
import Table from '../../Table/Table.tsx';

const orders = [
  { number: '1042', state: 'waiting', label: 'Waiting', note: 'The store waits for 1 blanket.' },
  { number: '1041', state: 'sent', label: 'Sent', note: 'The van left at 08:15.' },
  { number: '1040', state: 'waiting', label: 'Waiting', note: 'The buyer was not at home.' },
];

export default function FilterBarNotes(props: FilterBarProps) {
  return (
    <>
      <p>
        <Link href="#note-order-1041" label="Go to order 1041" />
      </p>
      <FilterBar {...props} />
      <Table
        id={props.table ?? ''}
        caption="Orders"
        head={['Order', 'State']}
        rows={[]}
        rowsContent={
          <>
            <thead>
              <tr>
                <th scope="col">Order</th>
                <th scope="col">State</th>
              </tr>
            </thead>
            <tbody data-closed-label="Details closed" data-open-label="Details open">
              {orders.map(({ number, state, label, note }) => (
                <Fragment key={number}>
                  <tr id={`note-order-${number}`} data-values={state}>
                    <th scope="row" data-short="">
                      {number}
                    </th>
                    <td data-short="">{label}</td>
                  </tr>
                  <tr data-part="detail-row">
                    <td colSpan={2}>
                      <p>{note}</p>
                      <Button label="Close" data-value="dismiss" />
                    </td>
                  </tr>
                </Fragment>
              ))}
            </tbody>
          </>
        }
      />
    </>
  );
}
