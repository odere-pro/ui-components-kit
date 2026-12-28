<script lang="ts">
  import type { EventHandler } from 'svelte/elements';
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
  import ErrorSummary from '@odere-pro/ui-components-kit-svelte/ErrorSummary.svelte';
  import Field from '@odere-pro/ui-components-kit-svelte/Field.svelte';

  const checks = [
    { name: 'shop', field: 'Name', message: 'Give the store a name.' },
    { name: 'email', field: 'Email address', message: 'Write the full address, with an @.' },
  ];

  let invalid: typeof checks = $state([]);
  const messageOf = (name: string) => invalid.find((check) => check.name === name)?.message;
  const label = $derived(
    `Error: ${invalid.length} ${invalid.length === 1 ? 'field needs' : 'fields need'} a change`,
  );

  const send: EventHandler<SubmitEvent, HTMLFormElement> = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    invalid = checks.filter(({ name }) => {
      const control = form.querySelector<HTMLInputElement>(`[name="${name}"]`);
      return control?.validity.valid === false;
    });
    if (invalid.length === 0) console.log('Send to the server here', new FormData(form));
  };
</script>

<form style="display: grid; gap: var(--ui-space-5)" novalidate onsubmit={send}>
  <ErrorSummary
    {label}
    errors={invalid.map(({ name, field, message }) => ({ name, text: `${field}: ${message}` }))}
  />
  <Field
    label="Name (required)"
    name="shop"
    invalidLabel="Invalid."
    message={messageOf('shop')}
    required
  />
  <Field
    label="Email address (required)"
    name="email"
    type="email"
    autocomplete="email"
    help="The store gets each report here."
    invalidLabel="Invalid."
    message={messageOf('email')}
    required
  />
  <div>
    <Button
      label="Save the store"
      seal
      onclick={(event) => event.currentTarget.form?.requestSubmit()}
    />
  </div>
</form>
