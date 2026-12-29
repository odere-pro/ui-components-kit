<script lang="ts">
  import Card from '@odere-pro/ui-components-kit-svelte/Card.svelte';
  import CardGrid from '@odere-pro/ui-components-kit-svelte/CardGrid.svelte';
  import Table from '@odere-pro/ui-components-kit-svelte/Table.svelte';

  const texts: Record<string, string> = {
    orders: '18 orders wait for a driver.',
    stores: '9 of 12 stores are open.',
  };
</script>

<h2>Overview</h2>
<CardGrid
  label="Overview"
  items={[
    { value: 'orders', label: 'Open orders' },
    { value: 'stores', label: 'Stores' },
    { value: 'stock', label: 'Low stock', wide: true },
  ]}
  arrange
  earlierLabel={'Move {card} earlier'}
  laterLabel={'Move {card} later'}
  removeLabel={'Remove {card}'}
  movedText={'{card} is now {place} of {total}'}
  removedText={'{card} is removed'}
>
  {#snippet card(item)}
    {#if item.value === 'stock'}
      <Table
        caption="Products with less than 10 pieces"
        head={['Product', 'Pieces']}
        rows={[
          ['Desk lamp', '4'],
          ['Shelf', '7'],
        ]}
      />
    {:else}
      <Card title={item.label} text={texts[item.value] ?? ''} />
    {/if}
  {/snippet}
</CardGrid>
