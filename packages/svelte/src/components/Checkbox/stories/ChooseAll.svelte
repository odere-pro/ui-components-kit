<script lang="ts">
  import Checkbox from '@odere-pro/ui-components-kit-svelte/Checkbox.svelte';
  import CheckboxGroup from '@odere-pro/ui-components-kit-svelte/CheckboxGroup.svelte';

  const stores = [
    { value: 'store-1', label: 'Store 1' },
    { value: 'store-2', label: 'Store 2' },
    { value: 'store-3', label: 'Store 3' },
  ];

  let values = $state(['store-1']);
</script>

<Checkbox
  label="All stores"
  name="all-stores"
  indeterminate={values.length > 0 && values.length < stores.length}
  bind:checked={
    () => values.length === stores.length,
    (isOn) => (values = isOn ? stores.map(({ value }) => value) : [])
  }
/>
<CheckboxGroup label="Stores in the report" name="store" options={stores} bind:values />
