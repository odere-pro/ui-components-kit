<script lang="ts">
  import AppNav from '@odere-pro/ui-components-kit-svelte/AppNav.svelte';
  import Frame from '@odere-pro/ui-components-kit-svelte/Frame.svelte';
  import PageTitle from '@odere-pro/ui-components-kit-svelte/PageTitle.svelte';

  const pages = [
    { label: 'Orders', href: '/orders', icon: 'document', current: true },
    { label: 'Reports', href: '/reports', icon: 'folder' },
  ];
</script>

<Frame leftLabel="App" skipLabel="Go to the content">
  {#snippet left()}
    <AppNav label="Pages" menuLabel="List of pages" items={pages} />
  {/snippet}
  {#snippet header()}
    <PageTitle title="Open orders" lead="See the orders that wait, and send each one to a store." />
  {/snippet}
  <p>12 orders wait for a store.</p>
</Frame>
