<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/option.css';
  import '@odere-pro/ui-components-kit-css/components/option-group.css';
  import {
    formControlParts,
    optionGroup,
    optionGroupProblems,
    type OptionGroupProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { HTMLFieldsetAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import { choiceControl } from '../../form/controls.ts';
  import { filledBy } from '../../form/filled-by.ts';
  import { twoWay } from '../../two-way.svelte.ts';
  import FilledLine from '../../form/FilledLine.svelte';
  import FormMessage from '../../form/FormMessage.svelte';
  import Option from '../Option/Option.svelte';

  type Props = OptionGroupProps & Omit<HTMLFieldsetAttributes, keyof OptionGroupProps>;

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
    choiceControl,
  );
  const others = $derived(
    checked(
      'OptionGroup',
      { ...rest, value: given, filledLabel } as Props,
      optionGroupProblems,
    ) && {
      ...rest,
      filledLabel,
    },
  );
  const {
    label,
    name,
    options,
    help,
    message,
    invalidLabel,
    filledLabel: filled,
    required,
    disabled,
    ...attributes
  } = $derived(givenProps(optionGroup.props, others));
  const parts = $derived(
    formControlParts('option-group', { help, message, invalidLabel, filledLabel: filled }, uid),
  );
  const shown = $derived(parts.message ?? parts.emptyMessage);
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-option-group',
        'data-part': 'root',
        role: 'radiogroup',
        'aria-required': required === true ? 'true' : undefined,
        'aria-invalid': message === undefined ? undefined : 'true',
        'aria-describedby': parts.describedBy,
        disabled: disabled === true,
      },
      attributes,
    ),
  );
</script>

<fieldset {...root} {@attach bound.follow}>
  <legend data-part="label">{label}</legend>
  {#each options as option (option.value)}
    <Option
      label={option.label}
      {name}
      value={option.value}
      checked={option.value === bound.start}
      required={required === true}
      disabled={option.disabled === true}
    />
  {/each}
  {#if shown !== undefined}<FormMessage {...shown} />{/if}
  {#if parts.filled !== undefined}<FilledLine {...parts.filled} {filler} />{/if}
  {#if parts.help !== undefined}<p data-part="help" id={parts.help.id}>{parts.help.text}</p>{/if}
</fieldset>
