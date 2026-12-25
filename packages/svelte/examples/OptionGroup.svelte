<script lang="ts">
  import type { EventHandler } from 'svelte/elements';
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
  import OptionGroup from '@odere-pro/ui-components-kit-svelte/OptionGroup.svelte';

  const rhythms = [
    { value: 'day', label: 'Each day' },
    { value: 'week', label: 'Each week' },
    { value: 'month', label: 'Each month', disabled: true },
  ];

  const send: EventHandler<SubmitEvent, HTMLFormElement> = (event) => {
    event.preventDefault();
    console.log('Send to the server here', new FormData(event.currentTarget).get('rhythm'));
  };
</script>

<form onsubmit={send}>
  <OptionGroup
    label="Send the report (required)"
    name="rhythm"
    options={rhythms}
    help="The report comes at 08:00."
    required
  />
  <Button
    label="Save the report"
    seal
    onclick={(event) => event.currentTarget.form?.requestSubmit()}
  />
</form>
