<script lang="ts">
  import { add16, folder20 } from '@odere-pro/ui-components-kit-icons';
  import EmptyState from '@odere-pro/ui-components-kit-svelte/EmptyState.svelte';
</script>

<h2>Runs</h2>
<EmptyState
  title="No runs yet"
  text="Start a run to see its steps here."
  buttonLabel="Start a run"
  seal
  onstart={() => console.log('Start the first run here')}
>
  {#snippet icon()}{@html folder20}{/snippet}
  {#snippet buttonIcon()}{@html add16}{/snippet}
</EmptyState>
