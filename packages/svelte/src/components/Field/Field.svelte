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
  import { textControl } from '../../form/controls.ts';
  import { filledBy } from '../../form/filled-by.ts';
  import { twoWay } from '../../two-way.svelte.ts';
  import FormControl from '../../form/FormControl.svelte';

  type Props = FieldProps & Omit<HTMLAttributes<HTMLDivElement>, keyof FieldProps>;

  const isOnServer = typeof document === 'undefined';
  const uid = $props.id();
  let {
    value: held = $bindable(),
    value: given,
    filledLabel = $bindable(),
    ...rest
  }: Props = $props();
  const filler = filledBy(
    () => filledLabel,
    (next) => (filledLabel = next),
  );
  const bound = twoWay(
    { given: () => given, held: () => held, write: (next) => (held = next) },
    textControl,
  );
  const others = $derived(
    checked('Field', { ...rest, value: given, filledLabel } as Props, fieldProblems) && {
      ...rest,
      filledLabel,
    },
  );
  const {
    label,
    labelHidden,
    name,
    type = 'text',
    min,
    max,
    step,
    help,
    message,
    invalidLabel,
    filledLabel: filled,
    autocomplete,
    required,
    disabled,
    ...attributes
  } = $derived(givenProps(field.props, others));
  const parts = $derived(
    formControlParts('field', { help, message, invalidLabel, filledLabel: filled }, uid),
  );
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-field',
        'data-part': 'root',
        'data-label-hidden': labelHidden === true ? '' : undefined,
      },
      attributes,
    ),
  );
</script>

<FormControl {root} {label} {labelHidden} {parts} follow={bound.follow} {filler}>
  <input
    data-part="control"
    id={parts.controlId}
    {type}
    {name}
    defaultValue={bound.start ?? (isOnServer ? undefined : '')}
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
