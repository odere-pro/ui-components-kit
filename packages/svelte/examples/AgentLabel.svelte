<script lang="ts">
  import AgentLabel from '@odere-pro/ui-components-kit-svelte/AgentLabel.svelte';
  import AgentState from '@odere-pro/ui-components-kit-svelte/AgentState.svelte';
</script>

<header>
  <AgentLabel agent="agent-2" label="Agent" />
  <AgentState state="working" label="Working" step="Reads the order list" />
</header>
