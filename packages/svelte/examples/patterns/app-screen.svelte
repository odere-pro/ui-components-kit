<script lang="ts">
  import '@odere-pro/ui-components-kit-css/theme.css';
  import { add16 } from '@odere-pro/ui-components-kit-icons';
  import AppNav from '@odere-pro/ui-components-kit-svelte/AppNav.svelte';
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
  import DataTable from '@odere-pro/ui-components-kit-svelte/DataTable.svelte';
  import EmptyState from '@odere-pro/ui-components-kit-svelte/EmptyState.svelte';
  import FilterBar from '@odere-pro/ui-components-kit-svelte/FilterBar.svelte';
  import Frame from '@odere-pro/ui-components-kit-svelte/Frame.svelte';
  import PageTitle from '@odere-pro/ui-components-kit-svelte/PageTitle.svelte';
  import StatTiles from '@odere-pro/ui-components-kit-svelte/StatTiles.svelte';

  const orders = [
    { order: 'order-1', result: 'Pass', minutes: 12 },
    { order: 'order-2', result: 'Fail', minutes: 31 },
    { order: 'order-3', result: 'Pass', minutes: 9 },
  ];
  const csv = [
    'order,result,minutes',
    ...orders.map(({ order, result, minutes }) => `${order},${result},${minutes}`),
  ].join('\n');
  const withError = orders.filter(({ result }) => result === 'Fail').length;
  const pages = [
    { label: 'Orders', href: '/orders/', icon: 'folder', current: true },
    { label: 'Reports', href: '/reports/', icon: 'folder' },
  ];
</script>

<svelte:head><title>Open orders</title></svelte:head>

<Frame leftLabel="Pages" skipLabel="Skip to the content">
  {#snippet left()}
    <AppNav label="Pages" appName="Store desk" menuLabel="List of pages" items={pages} />
  {/snippet}
  {#snippet header()}
    <PageTitle title="Open orders" lead="Each order that is not closed yet." />
  {/snippet}
  <div class="blocks">
    <div>
      <Button label="Add an order" seal>{@html add16}</Button>
    </div>
    {#if orders.length === 0}
      <EmptyState
        level={2}
        title="No open orders"
        text="Add an order to see it here."
        buttonLabel="Add an order"
      />
    {:else}
      <StatTiles
        tiles={[
          { name: 'Open orders', value: String(orders.length) },
          { name: 'With an error', value: String(withError) },
        ]}
      />
      <FilterBar
        table="orders"
        label="Filter by result"
        count={'{shown} of {total} rows in {caption}'}
        filters={[
          { value: '', label: 'All' },
          { value: 'Pass', label: 'Pass' },
          { value: 'Fail', label: 'Fail' },
        ]}
      />
      <DataTable
        id="orders"
        caption="Open orders"
        captionHidden
        {csv}
        badges={{ Pass: 'pass', Fail: 'fail' }}
        columns={{ minutes: 'number' }}
        filterColumns={['result']}
      />
    {/if}
  </div>
</Frame>

<style>
  .blocks {
    display: grid;
    gap: var(--ui-space-7);
  }
</style>
