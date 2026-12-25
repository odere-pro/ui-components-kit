<script lang="ts">
  import { resolve } from '$app/paths';
  import Checkbox from '@odere-pro/ui-components-kit-svelte/Checkbox.svelte';
  import Field from '@odere-pro/ui-components-kit-svelte/Field.svelte';
  import MultiSelect from '@odere-pro/ui-components-kit-svelte/MultiSelect.svelte';
  import Select from '@odere-pro/ui-components-kit-svelte/Select.svelte';
  import Slider from '@odere-pro/ui-components-kit-svelte/Slider.svelte';
  import TextArea from '@odere-pro/ui-components-kit-svelte/TextArea.svelte';

  const days = [
    { value: 'monday', label: 'Monday' },
    { value: 'friday', label: 'Friday' },
  ];
  const stores = [
    { value: 'north', label: 'North' },
    { value: 'south', label: 'South' },
  ];
  let more = $state(false);
  let help = $state('The day of the report.');
  let sent = $state('');

  const send = (event: SubmitEvent) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget as HTMLFormElement);
    sent = [...data].map(([name, value]) => `${name}=${value}`).join('&');
  };
</script>

<svelte:head><title>The controls of a form</title></svelte:head>

<a data-next href={resolve('/none')}>Next page</a>
<button
  id="more"
  onclick={() => {
    more = true;
    help = 'Choose a day of the week.';
  }}
>
  More days
</button>
<form id="report" onsubmit={send}>
  <Select
    id="day"
    label="Day"
    name="day"
    value="friday"
    {help}
    options={more ? [...days, { value: 'sunday', label: 'Sunday' }] : days}
  />
  <Field id="title" label="Title" name="title" value="Orders" />
  <TextArea id="note" label="Note" name="note" value="None" />
  <Checkbox id="copy" label="Send a copy" name="copy" value="yes" checked />
  <MultiSelect
    id="stores"
    label="Stores"
    name="store"
    options={stores}
    noneLabel="No store"
    countLabel={'{count} stores'}
  />
  <Slider
    id="share"
    label="Share"
    name="share"
    value={50}
    step={5}
    valueLabel={'{value}% of the orders'}
  />
  <button id="send">Send</button>
  <button id="reset" type="reset">Start again</button>
</form>
<output id="sent">{sent}</output>
