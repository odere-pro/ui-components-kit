<script lang="ts">
  import Checkbox from '@odere-pro/ui-components-kit-svelte/Checkbox.svelte';
  import Table from '@odere-pro/ui-components-kit-svelte/Table.svelte';

  type Props = { compact?: boolean };

  const { compact = false }: Props = $props();
  const orders = [
    { id: '2184', store: 'Store 1' },
    { id: '2185', store: 'Store 2' },
    { id: '2186', store: 'Store 3' },
  ];
</script>

<Table caption="Orders to send" head={['Choose', 'Order', 'Store']} rows={[]} {compact}>
  {#snippet rowsContent()}
    <thead>
      <tr>
        <th scope="col">Choose</th>
        <th scope="col">Order</th>
        <th scope="col">Store</th>
      </tr>
    </thead>
    <tbody>
      {#each orders as { id, store } (id)}<tr>
          <td data-short>
            <Checkbox label={`Choose order ${id}`} labelHidden name="order" value={id} />
          </td>
          <th scope="row" data-short>{id}</th>
          <td data-short>{store}</td>
        </tr>{/each}
    </tbody>
  {/snippet}
</Table>
