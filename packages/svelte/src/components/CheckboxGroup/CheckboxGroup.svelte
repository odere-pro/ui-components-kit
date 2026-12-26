<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/checkbox.css';
  import '@odere-pro/ui-components-kit-css/components/checkbox-group.css';
  import {
    checkboxGroup,
    checkboxGroupProblems,
    formControlParts,
    type CheckboxGroupProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { HTMLFieldsetAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import { listControl } from '../../form/controls.ts';
  import { twoWay } from '../../two-way.svelte.ts';
  import FormMessage from '../../form/FormMessage.svelte';
  import Checkbox from '../Checkbox/Checkbox.svelte';

  type Props = CheckboxGroupProps & Omit<HTMLFieldsetAttributes, keyof CheckboxGroupProps>;

  const uid = $props.id();
  let { values: held = $bindable(), values: given, ...rest }: Props = $props();
  const bound = twoWay(
    { given: () => given, held: () => held, write: (next) => (held = next) },
    listControl(),
  );
  const others = $derived(
    checked('CheckboxGroup', { ...rest, values: given } as Props, checkboxGroupProblems) && rest,
  );
  const { label, name, options, help, message, invalidLabel, disabled, ...attributes } = $derived(
    givenProps(checkboxGroup.props, others),
  );
  const parts = $derived(formControlParts('checkbox-group', { help, message, invalidLabel }, uid));
  const shown = $derived(parts.message ?? parts.emptyMessage);
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-checkbox-group',
        'data-part': 'root',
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
    <Checkbox
      label={option.label}
      {name}
      value={option.value}
      checked={bound.start?.includes(option.value) === true}
      disabled={option.disabled === true}
    />
  {/each}
  {#if shown !== undefined}<FormMessage {...shown} />{/if}
  {#if parts.help !== undefined}<p data-part="help" id={parts.help.id}>{parts.help.text}</p>{/if}
</fieldset>
