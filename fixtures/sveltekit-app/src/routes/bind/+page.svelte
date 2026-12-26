<script lang="ts">
  import { resolve } from '$app/paths';
  import Autocomplete from '@odere-pro/ui-components-kit-svelte/Autocomplete.svelte';
  import Checkbox from '@odere-pro/ui-components-kit-svelte/Checkbox.svelte';
  import CheckboxGroup from '@odere-pro/ui-components-kit-svelte/CheckboxGroup.svelte';
  import Field from '@odere-pro/ui-components-kit-svelte/Field.svelte';
  import MultiSelect from '@odere-pro/ui-components-kit-svelte/MultiSelect.svelte';
  import Option from '@odere-pro/ui-components-kit-svelte/Option.svelte';
  import OptionGroup from '@odere-pro/ui-components-kit-svelte/OptionGroup.svelte';
  import Select from '@odere-pro/ui-components-kit-svelte/Select.svelte';
  import Slider from '@odere-pro/ui-components-kit-svelte/Slider.svelte';
  import TextArea from '@odere-pro/ui-components-kit-svelte/TextArea.svelte';

  const days = ['Monday', 'Friday'].map((label) => ({ label, value: label.toLowerCase() }));
  const stores = ['North', 'South'].map((label) => ({ label, value: label.toLowerCase() }));
  const first = () => ({
    title: 'Orders',
    note: 'None',
    town: 'Oslo',
    day: 'friday',
    kind: 'short',
    share: 50,
    copy: true,
    paper: false,
    teams: ['north'],
    stores: ['north'],
  });
  let report = $state(first());
</script>

<svelte:head><title>The controls with bind</title></svelte:head>

<a data-next href={resolve('/none')}>Next page</a>
<button id="again" onclick={() => (report = { ...first(), title: 'Again', share: 10, stores: [] })}>
  Again
</button>
<form>
  <Field id="title" label="Title" name="title" bind:value={report.title} />
  <TextArea id="note" label="Note" name="note" bind:value={report.note} />
  <Autocomplete
    id="town"
    label="Town"
    name="town"
    options={['Malmö', 'Oslo']}
    emptyLabel="No town."
    countLabel={'Towns: {count}'}
    bind:value={report.town}
  />
  <Select id="day" label="Day" name="day" options={days} bind:value={report.day} />
  <OptionGroup
    id="kind"
    label="Kind"
    name="kind"
    options={[
      { value: 'short', label: 'Short' },
      { value: 'long', label: 'Long' },
    ]}
    bind:value={report.kind}
  />
  <Slider
    id="share"
    label="Share"
    name="share"
    step={5}
    valueLabel={'{value}% of the orders'}
    bind:value={report.share}
  />
  <Checkbox id="copy" label="Send a copy" name="copy" value="yes" bind:checked={report.copy} />
  <Option id="paper" label="On paper" name="paper" value="yes" bind:checked={report.paper} />
  <CheckboxGroup id="teams" label="Teams" name="team" options={stores} bind:values={report.teams} />
  <MultiSelect
    id="stores"
    label="Stores"
    name="store"
    options={stores}
    noneLabel="No store"
    countLabel={'{count} stores'}
    bind:values={report.stores}
  />
  <button id="reset" type="reset">Start again</button>
</form>
<output id="report">{JSON.stringify(report)}</output>
