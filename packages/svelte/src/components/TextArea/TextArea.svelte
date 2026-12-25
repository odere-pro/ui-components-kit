<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/text-area.css';
  import {
    formControlParts,
    textArea,
    textAreaProblems,
    type TextAreaProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { HTMLAttributes, HTMLTextareaAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import FormControl from '../../form/FormControl.svelte';

  type Props = TextAreaProps & Omit<HTMLAttributes<HTMLDivElement>, keyof TextAreaProps>;

  const isOnServer = typeof document === 'undefined';
  const uid = $props.id();
  const props: Props = $props();
  const {
    label,
    name,
    value = '',
    rows = 3,
    help,
    message,
    invalidLabel,
    autocomplete,
    required,
    disabled,
    ...attributes
  } = $derived(givenProps(textArea.props, checked('TextArea', props, textAreaProblems)));
  const parts = $derived(formControlParts('text-area', { help, message, invalidLabel }, uid));
  const root = $derived(rootAttributes({ class: 'ui-text-area', 'data-part': 'root' }, attributes));
  const serverText = $derived(value.startsWith('\n') ? `\n${value}` : value);
</script>

<FormControl {root} {label} {parts}>
  <textarea
    data-part="control"
    id={parts.controlId}
    {name}
    {rows}
    autocomplete={autocomplete as HTMLTextareaAttributes['autocomplete']}
    required={required === true}
    disabled={disabled === true}
    aria-invalid={parts.message === undefined ? undefined : 'true'}
    aria-describedby={parts.describedBy}
    value={isOnServer ? serverText : undefined}
    defaultValue={value}></textarea>
</FormControl>
