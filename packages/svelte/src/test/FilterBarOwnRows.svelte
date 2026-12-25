<script lang="ts">
  import type { FilterBarProps } from '@odere-pro/ui-components-kit-core';
  import Badge from '../components/Badge/Badge.svelte';
  import Button from '../components/Button/Button.svelte';
  import FilterBar from '../components/FilterBar/FilterBar.svelte';
  import Table from '../components/Table/Table.svelte';

  const props: FilterBarProps = $props();
  const orders = [
    { order: '1042', state: 'waiting', label: 'Waiting', tone: 'warn' },
    { order: '1041', state: 'sent', label: 'Sent', tone: 'pass' },
    { order: '1040', state: 'waiting', label: 'Waiting', tone: 'warn' },
  ] as const;
</script>

<FilterBar {...props} />
<Table id={props.table} caption="Orders" head={['Order', 'State', 'Action']} rows={[]}>
  {#snippet rowsContent()}
    <thead>
      <tr>
        <th scope="col">Order</th>
        <th scope="col">State</th>
        <th scope="col">Action</th>
      </tr>
    </thead>
    <tbody>
      {#each orders as { order, state, label, tone } (order)}<tr data-values={state}>
          <th scope="row">{order}</th>
          <td><Badge {label} {tone} /></td>
          <td><Button label={`Open ${order}`} value={order} /></td>
        </tr>{/each}
    </tbody>
  {/snippet}
</Table>
