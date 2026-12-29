import Checkbox from '@odere-pro/ui-components-kit-react/Checkbox';
import Table from '@odere-pro/ui-components-kit-react/Table';

type Props = { compact?: boolean };

const orders = [
  { id: '2184', store: 'Store 1' },
  { id: '2185', store: 'Store 2' },
  { id: '2186', store: 'Store 3' },
];

export default function InTable({ compact = false }: Props) {
  return (
    <Table
      caption="Orders to send"
      head={['Choose', 'Order', 'Store']}
      rows={[]}
      compact={compact}
      rowsContent={
        <>
          <thead>
            <tr>
              <th scope="col">Choose</th>
              <th scope="col">Order</th>
              <th scope="col">Store</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(({ id, store }) => (
              <tr key={id}>
                <td data-short="">
                  <Checkbox label={`Choose order ${id}`} labelHidden name="order" value={id} />
                </td>
                <th scope="row" data-short="">
                  {id}
                </th>
                <td data-short="">{store}</td>
              </tr>
            ))}
          </tbody>
        </>
      }
    />
  );
}
