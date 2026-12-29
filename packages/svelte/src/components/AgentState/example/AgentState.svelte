<script lang="ts">
  import type { ComponentProps } from 'svelte';
  import AgentState from '@odere-pro/ui-components-kit-svelte/AgentState.svelte';
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';

  let storeList: ComponentProps<typeof AgentState> = $state.raw({
    state: 'waiting-for-input',
    label: 'Waiting for input',
  });
</script>

<ul>
  <li>Weekly report: <AgentState state="working" label="Working" step="Reads the order list" /></li>
  <li>Store list: <AgentState {...storeList} /></li>
  <li>Order export: <AgentState state="error" label="Error" /></li>
  <li>Order count: <AgentState state="done" label="Done" /></li>
</ul>
<Button
  label="Approve the store list"
  onclick={() => (storeList = { state: 'done', label: 'Done' })}
/>
