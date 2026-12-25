<script lang="ts">
  import ProvenanceBadge from '@odere-pro/ui-components-kit-svelte/ProvenanceBadge.svelte';
</script>

<div>
  <ProvenanceBadge id="summary-writer" label="Written by" agent="agent-2" />
  <p aria-describedby="summary-writer">The north store has 14 more open orders than last week.</p>
</div>

<style>
  p {
    color: var(--ui-color-muted);
  }
</style>
