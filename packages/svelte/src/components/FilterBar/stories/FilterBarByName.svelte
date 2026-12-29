<script lang="ts">
  import type { FilterBarProps } from '@odere-pro/ui-components-kit-core';
  import Badge from '../../Badge/Badge.svelte';
  import Field from '../../Field/Field.svelte';
  import Table from '../../Table/Table.svelte';
  import FilterBar from '../FilterBar.svelte';

  const props: FilterBarProps = $props();
  const orders = [
    { customer: 'Zoë Nyström', order: '1042', state: 'waiting', label: 'Waiting', tone: 'warn' },
    { customer: 'Jon Nyström', order: '1041', state: 'sent', label: 'Sent', tone: 'pass' },
    { customer: 'Maria Costa', order: '1040', state: 'waiting', label: 'Waiting', tone: 'warn' },
  ] as const;
</script>

<div style="display: grid; gap: var(--ui-space-5)">
  <Field id={props.searchField} type="search" label="Find a customer" name="customer" />
  <FilterBar {...props} />
  <Table id={props.table ?? ''} caption="Orders" head={['Customer', 'Order', 'State']} rows={[]}>
    {#snippet rowsContent()}
      <thead>
        <tr>
          <th scope="col">Customer</th>
          <th scope="col">Order</th>
          <th scope="col">State</th>
        </tr>
      </thead>
      <tbody>
        {#each orders as { customer, order, state, label, tone } (order)}<tr data-values={state}>
            <th scope="row" data-short>{customer}</th>
            <td data-short>{order}</td>
            <td data-short><Badge {label} {tone} /></td>
          </tr>{/each}
      </tbody>
    {/snippet}
  </Table>
</div>
