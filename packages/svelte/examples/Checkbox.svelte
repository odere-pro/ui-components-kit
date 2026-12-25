<script lang="ts">
  import type { EventHandler } from 'svelte/elements';
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
  import Checkbox from '@odere-pro/ui-components-kit-svelte/Checkbox.svelte';

  const send: EventHandler<SubmitEvent, HTMLFormElement> = (event) => {
    event.preventDefault();
    console.log('Send to the server here', new FormData(event.currentTarget).has('weekly'));
  };
</script>

<form onsubmit={send}>
  <Checkbox label="Send the report each week" name="weekly" value="yes" checked />
  <Checkbox label="Show each price with the tax" name="tax" value="yes" />
  <Button
    label="Save the report"
    seal
    onclick={(event) => event.currentTarget.form?.requestSubmit()}
  />
</form>
