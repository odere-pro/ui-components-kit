<script lang="ts">
  import AgentState from '@odere-pro/ui-components-kit-svelte/AgentState.svelte';
</script>

<ul>
  <li>Weekly report: <AgentState state="working" label="Working" step="Reads the order list" /></li>
  <li>Store list: <AgentState state="waiting-for-input" label="Waiting for input" /></li>
  <li>Order export: <AgentState state="error" label="Error" /></li>
  <li>Order count: <AgentState state="done" label="Done" /></li>
</ul>
