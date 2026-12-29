<script lang="ts">
  import type { FilterBarProps } from '@odere-pro/ui-components-kit-core';
  import Button from '../../Button/Button.svelte';
  import FilterBar from '../FilterBar.svelte';
  import Link from '../../Link/Link.svelte';
  import Table from '../../Table/Table.svelte';

  const props: FilterBarProps = $props();
  const orders = [
    { number: '1042', state: 'waiting', label: 'Waiting', note: 'The store waits for 1 blanket.' },
    { number: '1041', state: 'sent', label: 'Sent', note: 'The van left at 08:15.' },
    { number: '1040', state: 'waiting', label: 'Waiting', note: 'The buyer was not at home.' },
  ];
</script>

<p><Link href="#note-order-1041" label="Go to order 1041" /></p>
<FilterBar {...props} />
<Table id={props.table ?? ''} caption="Orders" head={['Order', 'State']} rows={[]}>
  {#snippet rowsContent()}
    <thead>
      <tr>
        <th scope="col">Order</th>
        <th scope="col">State</th>
      </tr>
    </thead>
    <tbody data-closed-label="Details closed" data-open-label="Details open">
      {#each orders as { number, state, label, note } (number)}
        <tr id={`note-order-${number}`} data-values={state}>
          <th scope="row" data-short>{number}</th>
          <td data-short>{label}</td>
        </tr>
        <tr data-part="detail-row">
          <td colspan="2">
            <p>{note}</p>
            <Button label="Close" data-value="dismiss" />
          </td>
        </tr>
      {/each}
    </tbody>
  {/snippet}
</Table>
