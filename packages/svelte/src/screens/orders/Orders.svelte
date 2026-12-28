<script lang="ts">
  import '../../compositions/row-menu/row-menu.css';
  import './orders.css';
  import {
    arrowUndo16,
    checkmark16,
    dismiss16,
    filter16,
    moreHorizontal16,
  } from '@odere-pro/ui-components-kit-icons';
  import Badge from '../../components/Badge/Badge.svelte';
  import Button from '../../components/Button/Button.svelte';
  import ButtonGroup from '../../components/ButtonGroup/ButtonGroup.svelte';
  import Checkbox from '../../components/Checkbox/Checkbox.svelte';
  import CheckboxGroup from '../../components/CheckboxGroup/CheckboxGroup.svelte';
  import Dialog from '../../components/Dialog/Dialog.svelte';
  import EmptyState from '../../components/EmptyState/EmptyState.svelte';
  import Field from '../../components/Field/Field.svelte';
  import Link from '../../components/Link/Link.svelte';
  import Menu from '../../components/Menu/Menu.svelte';
  import Popover from '../../components/Popover/Popover.svelte';
  import Section from '../../components/Section/Section.svelte';
  import Select from '../../components/Select/Select.svelte';
  import Table from '../../components/Table/Table.svelte';
  import Toast from '../../components/Toast/Toast.svelte';
  import VisuallyHidden from '../../components/VisuallyHidden/VisuallyHidden.svelte';
  import StoreApp from '../shared/StoreApp.svelte';
  import { orderHref } from '../shared/app.ts';
  import { kronor, orders } from '../shared/orders.ts';
  import { entriesFor, lead, rowStates, stateOptions, storeOptions } from './data.ts';
  import { bindOrders } from './orders.ts';
</script>

<StoreApp name="orders" current="orders" title="Orders" {lead} bind={bindOrders}>
  <Section id="week" title="This week">
    <div class="orders">
      <div class="orders-tools">
        <Field name="query" type="search" label="Find an order or a store" autocomplete="off" />
        <div class="example-actions">
          <Popover label="Filter">
            {#snippet icon()}{@html filter16}{/snippet}
            <Select name="store" label="Store" options={storeOptions} value="" />
            <CheckboxGroup name="state" label="State" options={stateOptions} />
          </Popover>
          <Button label="Clear the filter" value="clear" hidden />
        </div>
      </div>
      <div class="orders-bar">
        <p class="example-text" role="status" data-count>{orders.length} orders</p>
        <ButtonGroup label="Actions of the chosen orders" data-actions hidden>
          <Button label="Mark as sent" value="sent">{@html checkmark16}</Button><Button
            label="Clear the choice"
            value="none"
            iconAlone
          >
            {@html dismiss16}
          </Button>
        </ButtonGroup>
      </div>
      <Table caption="Orders of this week" captionHidden head={['Order']} rows={[]}>
        {#snippet rowsContent()}
          <thead>
            <tr>
              <th scope="col" data-choose>
                <Checkbox name="all" label="Choose all shown orders" labelHidden />
              </th>
              <th scope="col">Order</th>
              <th scope="col">Store</th>
              <th scope="col" data-wide="detail">Day</th>
              <th scope="col">State</th>
              <th scope="col" data-wide="detail" data-num>Items</th>
              <th scope="col" data-wide data-num>Total</th>
              <th scope="col"><VisuallyHidden text="Actions" /></th>
            </tr>
          </thead>
          <tbody>
            {#each orders as { number, store, day, items, state, total } (number)}
              <tr
                data-order={number}
                data-store={store}
                data-state={state}
                data-total={kronor(total)}
              >
                <td data-short data-choose>
                  <Checkbox
                    name="order"
                    value={number}
                    label={`Choose order ${number}`}
                    labelHidden
                  />
                </td>
                <th scope="row" data-short><Link href={orderHref(number)} label={number} /></th>
                <td data-short>{store}</td>
                <td data-short data-wide="detail"><time datetime={day}>{day}</time></td>
                <td data-short>
                  {#each rowStates as { value, label, tone } (value)}
                    <Badge {label} {tone} data-value={value} hidden={value !== state} />
                  {/each}
                </td>
                <td data-short data-wide="detail" data-num>{items}</td>
                <td data-short data-wide data-num>{kronor(total)}</td>
                <td data-short data-row-menu="actions">
                  <Menu label={`Actions of order ${number}`} items={entriesFor(store)} iconAlone>
                    {#snippet icon()}{@html moreHorizontal16}{/snippet}
                  </Menu>
                </td>
              </tr>
            {/each}
          </tbody>
        {/snippet}
      </Table>
      <EmptyState
        title="No order fits"
        text="Change the words or the filter, or go back to all orders."
        buttonLabel="Show all orders"
        hidden
      />
    </div>
  </Section>
  {#snippet overlays()}
    <Dialog
      id="cancel-order"
      title="Cancel the order?"
      text="The store stops the work on it."
      confirmLabel="Cancel the order"
      cancelLabel="Keep the order"
    />
    <Toast closeLabel="Close">{#snippet buttonIcon()}{@html arrowUndo16}{/snippet}</Toast>
  {/snippet}
</StoreApp>
