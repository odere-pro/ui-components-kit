'use client';

import './row-menu.css';
import { arrowUndo16, moreHorizontal16 } from '@odere-pro/ui-components-kit-icons';
import Badge from '../../components/Badge/Badge.tsx';
import Menu from '../../components/Menu/Menu.tsx';
import Section from '../../components/Section/Section.tsx';
import Table from '../../components/Table/Table.tsx';
import Toast from '../../components/Toast/Toast.tsx';
import VisuallyHidden from '../../components/VisuallyHidden/VisuallyHidden.tsx';
import Icon from '../../Icon.tsx';
import Example from '../shared/Example.tsx';
import { entries, orders, statuses } from './data.ts';
import { bindRowMenu } from './row-menu.ts';

export default function RowMenu() {
  const rows = (
    <>
      <thead>
        <tr>
          <th scope="col">Order</th>
          <th scope="col" data-wide="">
            Store
          </th>
          <th scope="col">State</th>
          <th scope="col" data-num="">
            Total
          </th>
          <th scope="col">
            <VisuallyHidden text="Actions" />
          </th>
        </tr>
      </thead>
      <tbody>
        {orders.map(({ number, store, status, total }) => (
          <tr key={number} data-order={number} data-status={status}>
            <th scope="row" data-short="">
              {number}
            </th>
            <td data-short="" data-wide="">
              {store}
            </td>
            <td data-short="">
              {statuses.map(({ value, label, tone }) => (
                <Badge
                  key={value}
                  label={label}
                  tone={tone}
                  data-value={value}
                  hidden={value !== status}
                />
              ))}
            </td>
            <td data-short="" data-num="">
              {total}
            </td>
            <td data-short="" data-row-menu="actions">
              <Menu
                label={`Actions of order ${number}`}
                items={entries}
                iconAlone
                icon={<Icon svg={moreHorizontal16} />}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </>
  );
  return (
    <Example
      name="row-menu"
      bind={bindRowMenu}
      overlays={<Toast closeLabel="Close" buttonIcon={<Icon svg={arrowUndo16} />} />}
    >
      <Section id="orders" title="Orders">
        <Table
          caption="Orders"
          captionHidden
          head={['Order', 'Store', 'State', 'Total', 'Actions']}
          rows={[]}
          rowsContent={rows}
        />
      </Section>
    </Example>
  );
}
