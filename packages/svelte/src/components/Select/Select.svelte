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
  import { textControl } from '../../form/controls.ts';
  import { twoWay } from '../../two-way.svelte.ts';
  import FormControl from '../../form/FormControl.svelte';

  type Props = SelectProps & Omit<HTMLAttributes<HTMLDivElement>, keyof SelectProps>;

  const uid = $props.id();
  let { value: held = $bindable(), value: given, ...rest }: Props = $props();
  const bound = twoWay(
    { given: () => given, held: () => held, write: (next) => (held = next) },
    textControl,
  );
  const others = $derived(
    checked('Select', { ...rest, value: given } as Props, selectProblems) && rest,
  );
  const {
    label,
    name,
    options,
    help,
    message,
    invalidLabel,
    autocomplete,
    required,
    disabled,
    ...attributes
  } = $derived(givenProps(select.props, others));
  const parts = $derived(formControlParts('select', { help, message, invalidLabel }, uid));
  const root = $derived(rootAttributes({ class: 'ui-select', 'data-part': 'root' }, attributes));
</script>

<FormControl {root} {label} {parts} follow={bound.follow}>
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
      <option value={option.value} selected={option.value === bound.start}>{option.label}</option>
    {/each}
  </select><span data-part="chevron">{@html chevronDown16}</span>
</FormControl>
