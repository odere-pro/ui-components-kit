import Link from '../../components/Link/Link.tsx';
import Table from '../../components/Table/Table.tsx';
import { orderHref } from '../shared/app.ts';
import { kronor } from '../shared/orders.ts';
import { allStores, late, storeRows } from './data.ts';

const lateRows = (
  <>
    <thead>
      <tr>
        <th scope="col">Order</th>
        <th scope="col">Store</th>
        <th scope="col">Day</th>
        <th scope="col" data-num="">
          Total
        </th>
      </tr>
    </thead>
    <tbody>
      {late.map(({ number, store, day, total }) => (
        <tr key={number}>
          <th scope="row" data-short="">
            <Link href={orderHref(number)} label={number} />
          </th>
          <td data-short="">{store}</td>
          <td data-short="">
            <time dateTime={day}>{day}</time>
          </td>
          <td data-short="" data-num="">
            {kronor(total)}
          </td>
        </tr>
      ))}
    </tbody>
  </>
);

const storesContent = (
  <>
    <thead>
      <tr>
        <th scope="col">Store</th>
        <th scope="col" data-num="">
          Orders
        </th>
        <th scope="col" data-num="">
          Late
        </th>
        <th scope="col" data-num="">
          Sales
        </th>
      </tr>
    </thead>
    <tbody>
      {storeRows.map((row) => (
        <tr key={row.label}>
          <th scope="row" data-short="">
            {row.label}
          </th>
          <td data-short="" data-num="">
            {row.orders}
          </td>
          <td data-short="" data-num="">
            {row.late}
          </td>
          <td data-short="" data-num="">
            {row.sales}
          </td>
        </tr>
      ))}
      <tr>
        <th scope="row" data-short="">
          <strong>{allStores.label}</strong>
        </th>
        <td data-short="" data-num="">
          <strong>{allStores.orders}</strong>
        </td>
        <td data-short="" data-num="">
          <strong>{allStores.late}</strong>
        </td>
        <td data-short="" data-num="">
          <strong>{allStores.sales}</strong>
        </td>
      </tr>
    </tbody>
  </>
);

export function LateOrders() {
  return (
    <Table caption="Late orders" captionHidden head={['Order']} rows={[]} rowsContent={lateRows} />
  );
}

export function AllStores() {
  return (
    <Table
      caption="Orders and sales of all stores"
      captionHidden
      head={['Store']}
      rows={[]}
      rowsContent={storesContent}
    />
  );
}
