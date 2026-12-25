<script lang="ts">
  import AgentState from '../../AgentState/AgentState.svelte';
  import Badge from '../../Badge/Badge.svelte';
  import Card from '../Card.svelte';
  import Dialog from '../../Dialog/Dialog.svelte';
  import ProvenanceBadge from '../../ProvenanceBadge/ProvenanceBadge.svelte';
</script>

<Card title="Move the docs">
  <Badge label="Pass" tone="pass" /><AgentState
    state="waiting-for-input"
    label="waiting for input"
  /><ProvenanceBadge label="Written by" agent="agent-2" />
</Card>
<Dialog id="own-widths" title="Move the docs?" confirmLabel="Move" cancelLabel="Cancel">
  <Badge label="Pass" tone="pass" /><AgentState
    state="waiting-for-input"
    label="waiting for input"
  /><ProvenanceBadge label="Written by" agent="agent-2" />
</Dialog>
