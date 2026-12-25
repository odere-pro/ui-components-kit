<script lang="ts">
  import Divider from '@odere-pro/ui-components-kit-svelte/Divider.svelte';
</script>

<div class="topics">
  <p>The store opens at 8:00.</p>
  <Divider />
  <p>The report starts at 18:00.</p>
</div>

<style>
  .topics {
    display: grid;
    gap: var(--ui-space-7);
  }
</style>
