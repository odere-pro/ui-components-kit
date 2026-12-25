<script lang="ts">
  import type { EventHandler } from 'svelte/elements';
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
  import Select from '@odere-pro/ui-components-kit-svelte/Select.svelte';

  const send: EventHandler<SubmitEvent, HTMLFormElement> = (event) => {
    event.preventDefault();
    console.log('Send to the server here', new FormData(event.currentTarget).get('store'));
  };
</script>

<form onsubmit={send}>
  <Select
    label="Store (required)"
    name="store"
    options={[
      { value: '', label: 'Choose a store' },
      { value: 'north', label: 'North' },
      { value: 'south', label: 'South' },
    ]}
    help="The report counts the orders of this store."
    required
  />
  <Button
    label="Save the store"
    seal
    onclick={(event) => event.currentTarget.form?.requestSubmit()}
  />
</form>
