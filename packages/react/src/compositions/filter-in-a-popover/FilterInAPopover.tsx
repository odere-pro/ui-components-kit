'use client';

import { filter16 } from '@odere-pro/ui-components-kit-icons';
import Badge from '../../components/Badge/Badge.tsx';
import Button from '../../components/Button/Button.tsx';
import CheckboxGroup from '../../components/CheckboxGroup/CheckboxGroup.tsx';
import Popover from '../../components/Popover/Popover.tsx';
import Section from '../../components/Section/Section.tsx';
import Select from '../../components/Select/Select.tsx';
import Table from '../../components/Table/Table.tsx';
import Icon from '../../Icon.tsx';
import Example from '../shared/Example.tsx';
import { orders, states, stores } from './data.ts';
import { bindFilterInAPopover } from './filter-in-a-popover.ts';

const stateOptions = states.map(({ value, label }) => ({ value, label }));

export default function FilterInAPopover() {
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
        </tr>
      </thead>
      <tbody>
        {orders.map(({ number, store, state, total }) => (
          <tr key={number} data-store={store} data-state={state}>
            <th scope="row" data-short="">
              {number}
            </th>
            <td data-short="" data-wide="">
              {store}
            </td>
            <td data-short="">
              {states
                .filter(({ value }) => value === state)
                .map(({ value, label, tone }) => (
                  <Badge key={value} label={label} tone={tone} />
                ))}
            </td>
            <td data-short="" data-num="">
              {total}
            </td>
          </tr>
        ))}
      </tbody>
    </>
  );
  return (
    <Example name="filter-in-a-popover" bind={bindFilterInAPopover}>
      <Section id="orders" title="Orders">
        <div className="example-fields">
          <div className="example-actions">
            <Popover label="Filter" icon={<Icon svg={filter16} />}>
              <Select name="store" label="Store" options={stores} defaultValue="" />
              <CheckboxGroup name="state" label="State" options={stateOptions} />
              <div className="example-actions">
                <Button label="Clear" value="clear" />
                <Button label="Show the orders" value="apply" />
              </div>
            </Popover>
            <p className="example-small" role="status" data-count="">
              {`${String(orders.length)} orders`}
            </p>
          </div>
          <Table
            caption="Orders"
            captionHidden
            head={['Order', 'Store', 'State', 'Total']}
            rows={[]}
            rowsContent={rows}
          />
        </div>
      </Section>
    </Example>
  );
}
