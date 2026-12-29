import { moreHorizontal16 } from '@odere-pro/ui-components-kit-icons';
import Badge from '../../components/Badge/Badge.tsx';
import Checkbox from '../../components/Checkbox/Checkbox.tsx';
import Link from '../../components/Link/Link.tsx';
import Menu from '../../components/Menu/Menu.tsx';
import VisuallyHidden from '../../components/VisuallyHidden/VisuallyHidden.tsx';
import Icon from '../../Icon.tsx';
import { orderHref } from '../shared/app.ts';
import { kronor, orders } from '../shared/orders.ts';
import { entriesFor, rowStates } from './data.ts';

export default function OrderRows() {
  return (
    <>
      <thead>
        <tr>
          <th scope="col" data-choose="">
            <Checkbox name="all" label="Choose all shown orders" labelHidden />
          </th>
          <th scope="col">Order</th>
          <th scope="col">Store</th>
          <th scope="col" data-wide="detail">
            Day
          </th>
          <th scope="col">State</th>
          <th scope="col" data-wide="detail" data-num="">
            Items
          </th>
          <th scope="col" data-wide="" data-num="">
            Total
          </th>
          <th scope="col">
            <VisuallyHidden text="Actions" />
          </th>
        </tr>
      </thead>
      <tbody>
        {orders.map(({ number, store, day, items, state, total }) => (
          <tr
            key={number}
            data-order={number}
            data-store={store}
            data-state={state}
            data-total={kronor(total)}
          >
            <td data-short="" data-choose="">
              <Checkbox name="order" value={number} label={`Choose order ${number}`} labelHidden />
            </td>
            <th scope="row" data-short="">
              <Link href={orderHref(number)} label={number} />
            </th>
            <td data-short="">{store}</td>
            <td data-short="" data-wide="detail">
              <time dateTime={day}>{day}</time>
            </td>
            <td data-short="">
              {rowStates.map(({ value, label, tone }) => (
                <Badge
                  key={value}
                  label={label}
                  tone={tone}
                  data-value={value}
                  hidden={value !== state}
                />
              ))}
            </td>
            <td data-short="" data-wide="detail" data-num="">
              {items}
            </td>
            <td data-short="" data-wide="" data-num="">
              {kronor(total)}
            </td>
            <td data-short="" data-row-menu="actions">
              <Menu
                label={`Actions of order ${number}`}
                items={entriesFor(store)}
                iconAlone
                icon={<Icon svg={moreHorizontal16} />}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </>
  );
}
