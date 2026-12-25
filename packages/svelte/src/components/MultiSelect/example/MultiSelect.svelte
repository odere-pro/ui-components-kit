<script lang="ts">
  import type { EventHandler } from 'svelte/elements';
  import MultiSelect from '@odere-pro/ui-components-kit-svelte/MultiSelect.svelte';

  const filter: EventHandler<Event, HTMLFormElement> = (event) =>
    console.log('Filter the report here', new FormData(event.currentTarget).getAll('store'));
</script>

<form onchange={filter}>
  <MultiSelect
    label="Stores"
    name="store"
    options={[
      { value: 'north', label: 'North' },
      { value: 'south', label: 'South' },
      { value: 'east', label: 'East' },
    ]}
    values={['north', 'south']}
    noneLabel="No store"
    countLabel={'{count} stores'}
  />
</form>
