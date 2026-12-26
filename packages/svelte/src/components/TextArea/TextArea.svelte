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
  import { textControl } from '../../form/controls.ts';
  import { twoWay } from '../../two-way.svelte.ts';
  import FormControl from '../../form/FormControl.svelte';

  type Props = TextAreaProps & Omit<HTMLAttributes<HTMLDivElement>, keyof TextAreaProps>;

  const isOnServer = typeof document === 'undefined';
  const uid = $props.id();
  let { value: held = $bindable(), value: given, ...rest }: Props = $props();
  const bound = twoWay(
    { given: () => given, held: () => held, write: (next) => (held = next) },
    textControl,
  );
  const others = $derived(
    checked('TextArea', { ...rest, value: given } as Props, textAreaProblems) && rest,
  );
  const {
    label,
    name,
    rows = 3,
    help,
    message,
    invalidLabel,
    autocomplete,
    required,
    disabled,
    ...attributes
  } = $derived(givenProps(textArea.props, others));
  const parts = $derived(formControlParts('text-area', { help, message, invalidLabel }, uid));
  const root = $derived(rootAttributes({ class: 'ui-text-area', 'data-part': 'root' }, attributes));
  const value = $derived(bound.start ?? '');
  const serverText = $derived(value.startsWith('\n') ? `\n${value}` : value);
</script>

<FormControl {root} {label} {parts} follow={bound.follow}>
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
