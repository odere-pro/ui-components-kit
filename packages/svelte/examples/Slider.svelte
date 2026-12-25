<script lang="ts">
  import type { EventHandler } from 'svelte/elements';
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
  import Slider from '@odere-pro/ui-components-kit-svelte/Slider.svelte';

  const send: EventHandler<SubmitEvent, HTMLFormElement> = (event) => {
    event.preventDefault();
    console.log('Send to the server here', Number(new FormData(event.currentTarget).get('share')));
  };
</script>

<form onsubmit={send}>
  <Slider
    label="Orders to check"
    name="share"
    value={25}
    step={5}
    valueLabel={'{value}%'}
    help="A larger share takes more time."
  />
  <Button
    label="Save the share"
    seal
    onclick={(event) => event.currentTarget.form?.requestSubmit()}
  />
</form>
