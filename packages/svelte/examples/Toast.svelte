<script lang="ts">
  import { arrowUndo16 } from '@odere-pro/icons';
  import Button from '@odere-pro/svelte/Button.svelte';
  import Toast from '@odere-pro/svelte/Toast.svelte';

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
