<script lang="ts">
  import type { ComponentProps } from 'svelte';
  import Dialog from '../components/Dialog/Dialog.svelte';

  type Props = ComponentProps<typeof Dialog>;

  const props: Props = $props();
  let isShown = $state(false);
</script>

<button type="button" onclick={() => (isShown = true)}>Show</button>
<output>{isShown ? 'open' : 'closed'}</output>
<Dialog {...props} bind:open={isShown} />
