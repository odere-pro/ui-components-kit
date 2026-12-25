<script lang="ts">
  import AppNav from '@odere-pro/ui-components-kit-svelte/AppNav.svelte';
  import Frame from '@odere-pro/ui-components-kit-svelte/Frame.svelte';
  import PageTitle from '@odere-pro/ui-components-kit-svelte/PageTitle.svelte';
  import StatTiles from '@odere-pro/ui-components-kit-svelte/StatTiles.svelte';

  const pages = [
    { label: 'Orders', href: '/orders/', icon: 'folder', current: true },
    { label: 'Reports', href: '/reports/', icon: 'document' },
  ];
  const tiles = [
    { name: 'Open orders', value: '48' },
    { name: 'Late orders', value: '3' },
  ];
</script>

<Frame leftLabel="Pages" skipLabel="Skip to the content">
  {#snippet left()}
    <AppNav label="Pages" appName="Store desk" menuLabel="List of pages" items={pages} />
  {/snippet}
  {#snippet header()}
    <PageTitle title="Orders" lead="Each order that is not closed yet." />
  {/snippet}
  <StatTiles {tiles} />
</Frame>
