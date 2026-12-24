<script lang="ts">
  import Badge from '../components/Badge/Badge.svelte';
  import ProvenanceBadge from '../components/ProvenanceBadge/ProvenanceBadge.svelte';
  import Table from '../components/Table/Table.svelte';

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
        <th scope="row">1042</th>
        <td>
          <div><Badge {label} tone="warn" /></div>
        </td>
        <td>
          <div><ProvenanceBadge label="Written by" {agent} /></div>
        </td>
        <td>The delivery comes 1 day later, because the road to the store is closed.</td>
      </tr>
    </tbody>
  {/snippet}
</Table>
