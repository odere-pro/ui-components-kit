<script lang="ts">
  import StatusBar from '@odere-pro/ui-components-kit-svelte/StatusBar.svelte';

  let isLogOpen = $state(false);
</script>

<p hidden={!isLogOpen}>The last import has 120 files.</p>
<StatusBar
  label="State of the app"
  items={[
    { label: '3 imports run' },
    { label: 'Sync stopped', href: '/sync', tone: 'fail' },
    { label: 'Log', value: 'log', expanded: isLogOpen },
    { label: 'Version 2.4', end: true },
  ]}
  onchooseItem={() => (isLogOpen = !isLogOpen)}
/>
