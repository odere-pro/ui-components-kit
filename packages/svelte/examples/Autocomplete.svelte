<script lang="ts">
  import type { EventHandler } from 'svelte/elements';
  import Autocomplete from '@odere-pro/ui-components-kit-svelte/Autocomplete.svelte';

  const send: EventHandler<SubmitEvent, HTMLFormElement> = (event) => {
    event.preventDefault();
    console.log('Send to the server here', new FormData(event.currentTarget).get('city'));
  };
</script>

<form onsubmit={send}>
  <Autocomplete
    label="City"
    name="city"
    options={['Göteborg', 'Malmö', 'Stockholm', 'Uppsala']}
    emptyLabel="No city of the list matches."
    countLabel={'Cities in the list: {count}'}
    optionsOnly
    invalidLabel="Invalid."
    unknownMessage="Choose a city of the list."
  />
</form>
