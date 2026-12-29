<script lang="ts">
  import DocLayout from '@odere-pro/ui-components-kit-svelte/DocLayout.svelte';
  import PageFoot from '@odere-pro/ui-components-kit-svelte/PageFoot.svelte';
  import PartNav from '@odere-pro/ui-components-kit-svelte/PartNav.svelte';

  const parts = [
    { id: 'send', number: '1', label: 'Send an order' },
    { id: 'return', number: '2', label: 'Take a return' },
  ];

  const version = {
    text: 'Built from commit {version} of {date}',
    label: 'a1b2c3d',
    href: 'https://example.com/orders-guide/commit/a1b2c3d',
    date: '2026-12-28',
  };
</script>

<DocLayout title="Orders guide" leftLabel="Parts">
  {#snippet left()}
    <PartNav label="Parts" {parts} />
  {/snippet}
  <p>Send each order on the day that the customer pays for it.</p>
  <PageFoot name="Orders guide" {version} topLabel="Back to top" topHref="#main" />
</DocLayout>
