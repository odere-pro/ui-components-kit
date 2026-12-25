<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/field.css';
  import {
    field,
    fieldProblems,
    formControlParts,
    type FieldProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { HTMLAttributes, HTMLInputAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import FormControl from '../../form/FormControl.svelte';

  type Props = FieldProps & Omit<HTMLAttributes<HTMLDivElement>, keyof FieldProps>;

  const isOnServer = typeof document === 'undefined';
  const uid = $props.id();
  const props: Props = $props();
  const {
    label,
    name,
    value,
    type = 'text',
    min,
    max,
    step,
    help,
    message,
    invalidLabel,
    autocomplete,
    required,
    disabled,
    ...attributes
  } = $derived(givenProps(field.props, checked('Field', props, fieldProblems)));
  const parts = $derived(formControlParts('field', { help, message, invalidLabel }, uid));
  const root = $derived(rootAttributes({ class: 'ui-field', 'data-part': 'root' }, attributes));
</script>

<FormControl {root} {label} {parts}>
  <input
    data-part="control"
    id={parts.controlId}
    {type}
    {name}
    defaultValue={value ?? (isOnServer ? undefined : '')}
    {min}
    {max}
    {step}
    autocomplete={autocomplete as HTMLInputAttributes['autocomplete']}
    required={required === true}
    disabled={disabled === true}
    aria-invalid={parts.message === undefined ? undefined : 'true'}
    aria-describedby={parts.describedBy}
  />
</FormControl>
