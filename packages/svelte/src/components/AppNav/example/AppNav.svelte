<script lang="ts">
  import AppNav from '@odere-pro/ui-components-kit-svelte/AppNav.svelte';
  import Frame from '@odere-pro/ui-components-kit-svelte/Frame.svelte';
  import ModeSwitch from '@odere-pro/ui-components-kit-svelte/ModeSwitch.svelte';

  const pages = [
    { label: 'Orders', href: '/orders/', current: true },
    { label: 'Reports', href: '/reports/' },
    { label: 'Settings', href: '/settings/' },
  ];
</script>

<Frame leftLabel="Pages" skipLabel="Skip to the content">
  {#snippet top()}
    <AppNav
      label="Pages"
      appName="Store desk"
      menuLabel="List of pages"
      moreLabel="More"
      items={pages}
    >
      {#snippet end()}
        <ModeSwitch
          dark="Dark"
          light="Light"
          toDark="Switch to dark mode"
          toLight="Switch to light mode"
        />
      {/snippet}
    </AppNav>
  {/snippet}
  <h1>Orders</h1>
  <p>The orders of today.</p>
</Frame>
