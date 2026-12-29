<script lang="ts">
  import { isShortCell } from '@odere-pro/ui-components-kit-core';
  import Badge from '../Badge.svelte';
  import ProvenanceBadge from '../../ProvenanceBadge/ProvenanceBadge.svelte';
  import Table from '../../Table/Table.svelte';

  type Props = { label: string; agent: string };

  const { label, agent }: Props = $props();
</script>

<Table caption="Orders" head={['Order', 'State', 'Note', 'Reason']} rows={[]}>
  {#snippet rowsContent()}
    <thead>
      <tr>
        <th scope="col">Order</th>
        <th scope="col">State</th>
        <th scope="col">Note</th>
        <th scope="col">Reason</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row" data-short>1042</th>
        <td data-short={isShortCell(label) ? '' : undefined}>
          <div><Badge {label} tone="warn" /></div>
        </td>
        <td data-short={isShortCell(`Written by ${agent}`) ? '' : undefined}>
          <div><ProvenanceBadge label="Written by" {agent} /></div>
        </td>
        <td>The delivery comes 1 day later, because the road to the store is closed.</td>
      </tr>
    </tbody>
  {/snippet}
</Table>
