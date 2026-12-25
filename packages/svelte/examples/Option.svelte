<script lang="ts">
  import type { EventHandler } from 'svelte/elements';
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
  import Field from '@odere-pro/ui-components-kit-svelte/Field.svelte';
  import Option from '@odere-pro/ui-components-kit-svelte/Option.svelte';

  const send: EventHandler<SubmitEvent, HTMLFormElement> = (event) => {
    event.preventDefault();
    console.log('Send to the server here', new FormData(event.currentTarget).get('place'));
  };
</script>

<form onsubmit={send}>
  <fieldset>
    <legend>Where the order goes</legend>
    <Option label="To the store" name="place" value="store" checked />
    <Option label="To another address" name="place" value="address" />
    <Field label="Address" name="address" autocomplete="street-address" />
  </fieldset>
  <Button
    label="Save the place"
    seal
    onclick={(event) => event.currentTarget.form?.requestSubmit()}
  />
</form>
