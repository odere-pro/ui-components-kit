<script lang="ts">
  import type { EventHandler } from 'svelte/elements';
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
  import FileField from '@odere-pro/ui-components-kit-svelte/FileField.svelte';

  const send: EventHandler<SubmitEvent, HTMLFormElement> = (event) => {
    event.preventDefault();
    console.log('Send to the server here', new FormData(event.currentTarget).getAll('orders'));
  };
</script>

<form method="post" enctype="multipart/form-data" onsubmit={send}>
  <FileField
    label="List of the orders (required)"
    name="orders"
    accept=".csv,text/csv"
    help="A CSV file of 5 MB or less"
    required
  />
  <Button
    label="Send the list"
    seal
    onclick={(event) => event.currentTarget.form?.requestSubmit()}
  />
</form>
