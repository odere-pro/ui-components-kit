'use client';

import '../../compositions/row-menu/row-menu.css';
import './orders.css';
import { arrowUndo16, checkmark16, dismiss16, filter16 } from '@odere-pro/ui-components-kit-icons';
import Button from '../../components/Button/Button.tsx';
import ButtonGroup from '../../components/ButtonGroup/ButtonGroup.tsx';
import CheckboxGroup from '../../components/CheckboxGroup/CheckboxGroup.tsx';
import Dialog from '../../components/Dialog/Dialog.tsx';
import EmptyState from '../../components/EmptyState/EmptyState.tsx';
import Field from '../../components/Field/Field.tsx';
import Popover from '../../components/Popover/Popover.tsx';
import Section from '../../components/Section/Section.tsx';
import Select from '../../components/Select/Select.tsx';
import Table from '../../components/Table/Table.tsx';
import Toast from '../../components/Toast/Toast.tsx';
import Icon from '../../Icon.tsx';
import StoreApp from '../shared/StoreApp.tsx';
import { orders } from '../shared/orders.ts';
import { lead, stateOptions, storeOptions } from './data.ts';
import OrderRows from './OrderRows.tsx';
import { bindOrders } from './orders-script.ts';

const overlays = (
  <>
    <Dialog
      id="cancel-order"
      title="Cancel the order?"
      text="The store stops the work on it."
      confirmLabel="Cancel the order"
      cancelLabel="Keep the order"
    />
    <Toast closeLabel="Close" buttonIcon={<Icon svg={arrowUndo16} />} />
  </>
);

export default function Orders() {
  return (
    <StoreApp
      name="orders"
      current="orders"
      title="Orders"
      lead={lead}
      bind={bindOrders}
      overlays={overlays}
    >
      <Section id="week" title="This week">
        <div className="orders">
          <div className="orders-tools">
            <Field name="query" type="search" label="Find an order or a store" autocomplete="off" />
            <div className="example-actions">
              <Popover label="Filter" icon={<Icon svg={filter16} />}>
                <Select name="store" label="Store" options={storeOptions} defaultValue="" />
                <CheckboxGroup name="state" label="State" options={stateOptions} />
              </Popover>
              <Button label="Clear the filter" value="clear" hidden />
            </div>
          </div>
          <div className="orders-bar">
            <p className="example-text" role="status" data-count="">
              {`${String(orders.length)} orders`}
            </p>
            <ButtonGroup label="Actions of the chosen orders" data-actions hidden>
              <Button label="Mark as sent" value="sent">
                <Icon svg={checkmark16} />
              </Button>
              <Button label="Clear the choice" value="none" iconAlone>
                <Icon svg={dismiss16} />
              </Button>
            </ButtonGroup>
          </div>
          <Table
            caption="Orders of this week"
            captionHidden
            head={['Order']}
            rows={[]}
            rowsContent={<OrderRows />}
          />
          <EmptyState
            title="No order fits"
            text="Change the words or the filter, or go back to all orders."
            buttonLabel="Show all orders"
            hidden
          />
        </div>
      </Section>
    </StoreApp>
  );
}
