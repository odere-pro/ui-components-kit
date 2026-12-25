<script lang="ts">
  import type { EventHandler } from 'svelte/elements';
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
  import TextArea from '@odere-pro/ui-components-kit-svelte/TextArea.svelte';

  const send: EventHandler<SubmitEvent, HTMLFormElement> = (event) => {
    event.preventDefault();
    console.log('Send to the server here', new FormData(event.currentTarget).get('reason'));
  };
</script>

<form onsubmit={send}>
  <TextArea
    label="Reason (required)"
    name="reason"
    help="The team reads it with the change."
    required
  />
  <Button
    label="Send the reason"
    seal
    onclick={(event) => event.currentTarget.form?.requestSubmit()}
  />
</form>
