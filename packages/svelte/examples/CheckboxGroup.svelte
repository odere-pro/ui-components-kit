<script lang="ts">
  import type { EventHandler } from 'svelte/elements';
  import { on } from 'svelte/events';
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
  import CheckboxGroup from '@odere-pro/ui-components-kit-svelte/CheckboxGroup.svelte';

  const stores = [
    { value: 'store-1', label: 'Store 1' },
    { value: 'store-2', label: 'Store 2' },
    { value: 'store-3', label: 'Store 3' },
  ];

  const needOne = (form: HTMLFormElement) => {
    const check = () => {
      const hasStore = new FormData(form).has('store');
      form.querySelector('input')?.setCustomValidity(hasStore ? '' : 'Choose 1 store or more.');
    };
    check();
    return on(form, 'change', check);
  };

  const send: EventHandler<SubmitEvent, HTMLFormElement> = (event) => {
    event.preventDefault();
    console.log('Send to the server here', new FormData(event.currentTarget).getAll('store'));
  };
</script>

<form onsubmit={send} {@attach needOne}>
  <CheckboxGroup
    label="Stores in the report (1 or more)"
    name="store"
    options={stores}
    values={['store-1']}
  />
  <Button
    label="Save the stores"
    seal
    onclick={(event) => event.currentTarget.form?.requestSubmit()}
  />
</form>
