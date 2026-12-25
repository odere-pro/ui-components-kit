<script lang="ts">
  import {
    autocomplete,
    checkboxGroup,
    field,
    fileField,
    multiSelect,
    optionGroup,
    select,
    textArea,
  } from '@odere-pro/ui-components-kit-core';
  import Autocomplete from '../components/Autocomplete/Autocomplete.svelte';
  import CheckboxGroup from '../components/CheckboxGroup/CheckboxGroup.svelte';
  import Field from '../components/Field/Field.svelte';
  import FileField from '../components/FileField/FileField.svelte';
  import MultiSelect from '../components/MultiSelect/MultiSelect.svelte';
  import OptionGroup from '../components/OptionGroup/OptionGroup.svelte';
  import Select from '../components/Select/Select.svelte';
  import TextArea from '../components/TextArea/TextArea.svelte';
  import { messageProps } from './message-props.ts';

  const sides = ['server', 'script'] as const;
</script>

{#each sides as from (from)}
  <div data-from={from}>
    <Field {...messageProps(from, field.fixtures.invalid)} />
    <TextArea {...messageProps(from, textArea.fixtures.invalid)} />
    <FileField {...messageProps(from, fileField.fixtures.invalid)} />
    <Select {...messageProps(from, select.fixtures.invalid)} />
    <MultiSelect {...messageProps(from, multiSelect.fixtures.invalid)} />
    <Autocomplete {...messageProps(from, autocomplete.fixtures.invalid)} />
    <OptionGroup {...messageProps(from, optionGroup.fixtures.invalid)} />
    <CheckboxGroup {...messageProps(from, checkboxGroup.fixtures.invalid)} />
  </div>
{/each}
