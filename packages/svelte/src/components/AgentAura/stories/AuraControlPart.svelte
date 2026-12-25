<script lang="ts">
  import {
    autocomplete,
    composer,
    fileField,
    menu,
    multiSelect,
    select,
    slider,
    textArea,
  } from '@odere-pro/ui-components-kit-core';
  import Autocomplete from '../../Autocomplete/Autocomplete.svelte';
  import Button from '../../Button/Button.svelte';
  import Checkbox from '../../Checkbox/Checkbox.svelte';
  import Composer from '../../Composer/Composer.svelte';
  import Field from '../../Field/Field.svelte';
  import FileField from '../../FileField/FileField.svelte';
  import Menu from '../../Menu/Menu.svelte';
  import MultiSelect from '../../MultiSelect/MultiSelect.svelte';
  import Option from '../../Option/Option.svelte';
  import Select from '../../Select/Select.svelte';
  import Slider from '../../Slider/Slider.svelte';
  import TextArea from '../../TextArea/TextArea.svelte';
  import type { AuraControlName } from './aura-controls.ts';

  type Props = { control: AuraControlName; disabled?: boolean };

  const { control, disabled = false }: Props = $props();
  const own = $derived({ disabled, name: `${control}-${disabled ? 'disabled' : 'enabled'}` });
</script>

{#if control === 'Button'}<Button
    label="Write a summary"
    {disabled}
  />{:else if control === 'SealButton'}<Button
    label="Apply the change"
    seal
    {disabled}
  />{:else if control === 'Field'}<Field
    label="Title"
    value="Open orders"
    {...own}
  />{:else if control === 'TextArea'}<TextArea
    {...textArea.fixtures.default}
    {...own}
  />{:else if control === 'FileField'}<FileField
    {...fileField.fixtures.default}
    {...own}
  />{:else if control === 'Slider'}<Slider
    {...slider.fixtures.default}
    {...own}
  />{:else if control === 'Select'}<Select
    {...select.fixtures.default}
    {...own}
  />{:else if control === 'MultiSelect'}<MultiSelect
    {...multiSelect.fixtures.default}
    {...own}
  />{:else if control === 'Autocomplete'}<Autocomplete
    {...autocomplete.fixtures.default}
    {...own}
  />{:else if control === 'Checkbox'}<Checkbox
    label="Run the tests first"
    checked
    {...own}
  />{:else if control === 'Option'}<Option
    label="Each week"
    value="week"
    checked
    {...own}
  />{:else if control === 'Menu'}<Menu {...menu.fixtures.default} />{:else}<Composer
    {...composer.fixtures.default}
  />{/if}
