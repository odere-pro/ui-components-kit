<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/select.css';
  import {
    formControlParts,
    select,
    selectProblems,
    type SelectProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import { chevronDown16 } from '@odere-pro/ui-components-kit-icons';
  import type { HTMLAttributes, HTMLSelectAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import FormControl from '../../form/FormControl.svelte';

  type Props = SelectProps & Omit<HTMLAttributes<HTMLDivElement>, keyof SelectProps>;

  const uid = $props.id();
  const props: Props = $props();
  const {
    label,
    name,
    options,
    value,
    help,
    message,
    invalidLabel,
    autocomplete,
    required,
    disabled,
    ...attributes
  } = $derived(givenProps(select.props, checked('Select', props, selectProblems)));
  const parts = $derived(formControlParts('select', { help, message, invalidLabel }, uid));
  const root = $derived(rootAttributes({ class: 'ui-select', 'data-part': 'root' }, attributes));
</script>

<FormControl {root} {label} {parts}>
  <select
    data-part="control"
    id={parts.controlId}
    {name}
    autocomplete={autocomplete as HTMLSelectAttributes['autocomplete']}
    required={required === true}
    disabled={disabled === true}
    aria-invalid={parts.message === undefined ? undefined : 'true'}
    aria-describedby={parts.describedBy}
  >
    {#each options as option (option.value)}
      <option value={option.value} selected={option.value === value}>{option.label}</option>
    {/each}
  </select><span data-part="chevron">{@html chevronDown16}</span>
</FormControl>
