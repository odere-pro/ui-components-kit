<script lang="ts">
  import AgentState from '../components/AgentState/AgentState.svelte';
  import Badge from '../components/Badge/Badge.svelte';
  import Card from '../components/Card/Card.svelte';
  import Dialog from '../components/Dialog/Dialog.svelte';
  import ProvenanceBadge from '../components/ProvenanceBadge/ProvenanceBadge.svelte';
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
