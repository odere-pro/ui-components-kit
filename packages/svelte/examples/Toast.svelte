<script lang="ts">
  import { arrowUndo16 } from '@odere-pro/ui-components-kit-icons';
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
  import Toast from '@odere-pro/ui-components-kit-svelte/Toast.svelte';

  let message: string | undefined = $state();
</script>

<Button
  label="Close the order"
  onclick={() => {
    message = 'Order closed';
  }}
/>
<Toast
  {message}
  actionLabel={message === undefined ? undefined : 'Undo'}
  closeLabel="Close the message"
  onaction={() => {
    message = undefined;
    console.log('Open the order again on the server here');
  }}
  ondismiss={() => {
    message = undefined;
  }}
>
  {#snippet buttonIcon()}{@html arrowUndo16}{/snippet}
</Toast>
