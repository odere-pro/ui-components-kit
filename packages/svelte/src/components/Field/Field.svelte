<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/field.css';
  import {
    field,
    fieldProblems,
    formControlParts,
    passwordShow,
    type FieldProps,
  } from '@odere-pro/ui-components-kit-core';
  import { eye16 } from '@odere-pro/ui-components-kit-icons';
  import { givenProps } from '../../given-props.ts';
  import type { HTMLAttributes, HTMLInputAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import { textControl } from '../../form/controls.ts';
  import { filledBy } from '../../form/filled-by.ts';
  import { twoWay } from '../../two-way.svelte.ts';
  import { whileShown } from '../../while-shown.ts';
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
    showLabel,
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
  const bindShow = (element: HTMLElement) => passwordShow.bindPasswordShows(element);
</script>

<FormControl
  {root}
  {label}
  {labelHidden}
  {parts}
  follow={bound.follow}
  {filler}
  behaviour={whileShown(bindShow, [showLabel === undefined])}
>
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
    spellcheck={showLabel === undefined ? undefined : false}
    autocapitalize={showLabel === undefined ? undefined : 'none'}
    required={required === true}
    disabled={disabled === true}
    aria-invalid={parts.message === undefined ? undefined : 'true'}
    aria-describedby={parts.describedBy}
  />{#if showLabel !== undefined}<button
      class="ui-button"
      type="button"
      data-part="show"
      data-icon-alone=""
      data-ui-show-password=""
      aria-pressed="false"
      aria-controls={parts.controlId}
      hidden
      disabled={disabled === true}
    >
      {@html eye16}<span class="ui-visually-hidden">{showLabel}</span>
    </button>{/if}
</FormControl>
