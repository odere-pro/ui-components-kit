<script lang="ts">
  import { filter16 } from '@odere-pro/ui-components-kit-icons';
  import Badge from '../../components/Badge/Badge.svelte';
  import Button from '../../components/Button/Button.svelte';
  import CheckboxGroup from '../../components/CheckboxGroup/CheckboxGroup.svelte';
  import Popover from '../../components/Popover/Popover.svelte';
  import Section from '../../components/Section/Section.svelte';
  import Select from '../../components/Select/Select.svelte';
  import Table from '../../components/Table/Table.svelte';
  import Example from '../shared/Example.svelte';
  import { orders, states, stores } from './data.ts';
  import { bindFilterInAPopover } from './filter-in-a-popover.ts';

  const stateOptions = states.map(({ value, label }) => ({ value, label }));
</script>

<Example name="filter-in-a-popover" bind={bindFilterInAPopover}>
  <Section id="orders" title="Orders">
    <div class="example-fields">
      <div class="example-actions">
        <Popover label="Filter">
          {#snippet icon()}{@html filter16}{/snippet}
          <Select name="store" label="Store" options={stores} value="" />
          <CheckboxGroup name="state" label="State" options={stateOptions} />
          <div class="example-actions">
            <Button label="Clear" value="clear" /><Button label="Show the orders" value="apply" />
          </div>
        </Popover>
        <p class="example-small" role="status" data-count>{orders.length} orders</p>
      </div>
      <Table caption="Orders" captionHidden head={['Order', 'Store', 'State', 'Total']} rows={[]}>
        {#snippet rowsContent()}
          <thead>
            <tr>
              <th scope="col">Order</th>
              <th scope="col" data-wide>Store</th>
              <th scope="col">State</th>
              <th scope="col" data-num>Total</th>
            </tr>
          </thead>
          <tbody>
            {#each orders as { number, store, state, total } (number)}
              <tr data-store={store} data-state={state}>
                <th scope="row" data-short>{number}</th>
                <td data-short data-wide>{store}</td>
                <td data-short>
                  {#each states.filter(({ value }) => value === state) as { value, label, tone } (value)}
                    <Badge {label} {tone} />
                  {/each}
                </td>
                <td data-short data-num>{total}</td>
              </tr>
            {/each}
          </tbody>
        {/snippet}
      </Table>
    </div>
  </Section>
</Example>
