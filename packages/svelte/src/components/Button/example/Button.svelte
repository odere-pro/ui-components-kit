<script lang="ts">
  import { add16 } from '@odere-pro/ui-components-kit-icons';
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
  import Field from '@odere-pro/ui-components-kit-svelte/Field.svelte';

  let sending = $state(false);

  const save = (event: SubmitEvent) => {
    event.preventDefault();
    sending = true;
    console.log('Send the name to the server here');
    setTimeout(() => (sending = false), 2000);
  };
</script>

<Button label="Save the report" seal onclick={() => console.log('Save the report here')} />
<Button label="Add a store">{@html add16}</Button>
<Button label="Add a store" iconAlone>{@html add16}</Button>
<form onsubmit={save}>
  <Field label="Name of the store" name="store" required />
  <Button label="Save the name" sendingLabel="Saving the name" {sending} submit />
</form>
