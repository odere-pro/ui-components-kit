<script lang="ts">
  import AppNav from '@odere-pro/ui-components-kit-svelte/AppNav.svelte';
  import Frame from '@odere-pro/ui-components-kit-svelte/Frame.svelte';

  const pages = [
    { label: 'Orders', href: '/orders/', icon: 'folder', current: true },
    { label: 'Reports', href: '/reports/', icon: 'document' },
    { label: 'Settings', href: '/settings/', icon: 'settings' },
  ];
</script>

<Frame leftLabel="Pages" skipLabel="Skip to the content">
  {#snippet left()}
    <AppNav label="Pages" appName="Store desk" menuLabel="List of pages" items={pages} />
  {/snippet}
  <h1>Orders</h1>
  <p>The orders of today.</p>
</Frame>
