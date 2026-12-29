import { Fragment } from 'react';
import Button from '../../Button/Button.tsx';
import Link from '../../Link/Link.tsx';
import Table from '../Table.tsx';

const orders = [
  { number: '1042', store: 'Göteborg', total: '549', note: 'The store waits for 1 blanket.' },
  { number: '1041', store: 'Malmö', total: '199', note: 'The van left at 08:15.' },
  { number: '1040', store: 'Uppsala', total: '349', note: 'The buyer was not at home.' },
];

export default function RowNotes() {
  return (
    <Table
      caption="Orders with notes"
      head={['Order', 'Store', 'Total (kr)']}
      rows={[]}
      numeric={[2]}
      total={['Total', '', '1 097']}
      rowsContent={
        <>
          <thead>
            <tr>
              <th scope="col">Order</th>
              <th scope="col">Store</th>
              <th scope="col" data-num="">
                Total (kr)
              </th>
            </tr>
          </thead>
          <tbody data-closed-label="Details closed" data-open-label="Details open">
            {orders.map(({ number, store, total, note }) => (
              <Fragment key={number}>
                <tr id={`order-${number}`}>
                  <th scope="row" data-short="">
                    {number}
                  </th>
                  <td data-short="">
                    <Link href={`#store-${number}`} label={store} />
                  </td>
                  <td data-short="" data-num="">
                    {total}
                  </td>
                </tr>
                <tr id={`note-${number}`} data-part="detail-row">
                  <td colSpan={3}>
                    <h3>{`Order ${number}`}</h3>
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
  );
}
