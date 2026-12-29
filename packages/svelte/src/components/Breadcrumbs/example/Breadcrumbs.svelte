<script lang="ts">
  import AppNav from '@odere-pro/ui-components-kit-svelte/AppNav.svelte';
  import Breadcrumbs from '@odere-pro/ui-components-kit-svelte/Breadcrumbs.svelte';
  import Frame from '@odere-pro/ui-components-kit-svelte/Frame.svelte';
  import PageTitle from '@odere-pro/ui-components-kit-svelte/PageTitle.svelte';

  const pages = [
    { label: 'Stores', href: '/stores', icon: 'folder', current: true },
    { label: 'Orders', href: '/orders', icon: 'document' },
  ];
  const items = [
    { label: 'Stores', href: '/stores' },
    { label: 'Malmö', href: '/stores/malmo' },
    { label: 'Opening hours' },
  ];
</script>

<Frame leftLabel="App" skipLabel="Go to the content">
  {#snippet left()}
    <AppNav label="Pages" menuLabel="List of pages" items={pages} />
  {/snippet}
  {#snippet header()}
    <PageTitle title="Opening hours" />
  {/snippet}
  <Breadcrumbs label="Path" {items} />
  <p>The store is open from 10 to 19 on each day of the week.</p>
</Frame>
