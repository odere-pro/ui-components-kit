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
  import FormMessage from '../../form/FormMessage.svelte';
  import Option from '../Option/Option.svelte';

  type Props = OptionGroupProps & Omit<HTMLFieldsetAttributes, keyof OptionGroupProps>;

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
    required,
    disabled,
    ...attributes
  } = $derived(givenProps(optionGroup.props, checked('OptionGroup', props, optionGroupProblems)));
  const parts = $derived(formControlParts('option-group', { help, message, invalidLabel }, uid));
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

<fieldset {...root}>
  <legend data-part="label">{label}</legend>
  {#each options as option (option.value)}
    <Option
      label={option.label}
      {name}
      value={option.value}
      checked={option.value === value}
      required={required === true}
      disabled={option.disabled === true}
    />
  {/each}
  {#if shown !== undefined}<FormMessage {...shown} />{/if}
  {#if parts.help !== undefined}<p data-part="help" id={parts.help.id}>{parts.help.text}</p>{/if}
</fieldset>
