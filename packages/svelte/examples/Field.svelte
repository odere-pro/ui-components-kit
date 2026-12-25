<script lang="ts">
  import type { EventHandler } from 'svelte/elements';
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
  import Field from '@odere-pro/ui-components-kit-svelte/Field.svelte';

  let message: string | undefined = $state();

  const send: EventHandler<SubmitEvent, HTMLFormElement> = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const store = new FormData(form).get('store');
    const isCorrect = /^[\w-]+$/.test(String(store));
    message = isCorrect ? undefined : 'Write a store name with no spaces. Use a hyphen.';
    if (isCorrect) console.log('Send to the server here', store);
    else form.querySelector('input')?.focus();
  };
</script>

<form novalidate onsubmit={send}>
  <Field
    label="Store name (required)"
    name="store"
    value="store 1"
    help="Letters, numbers and hyphens"
    invalidLabel="Invalid."
    {message}
    required
  />
  <Button
    label="Save the store"
    seal
    onclick={(event) => event.currentTarget.form?.requestSubmit()}
  />
</form>
