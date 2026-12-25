<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/checkbox.css';
  import {
    checkbox,
    checkboxProblems,
    type CheckboxProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import { checkmark16 } from '@odere-pro/ui-components-kit-icons';
  import type { HTMLLabelAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';

  type Props = CheckboxProps & Omit<HTMLLabelAttributes, keyof CheckboxProps>;

  const props: Props = $props();
  const {
    label,
    name,
    value,
    checked: on,
    required,
    disabled,
    ...attributes
  } = $derived(givenProps(checkbox.props, checked('Checkbox', props, checkboxProblems)));
  const root = $derived(rootAttributes({ class: 'ui-checkbox', 'data-part': 'root' }, attributes));
</script>

<label {...root}>
  <input
    data-part="control"
    type="checkbox"
    {name}
    {value}
    defaultChecked={on === true}
    required={required === true}
    disabled={disabled === true}
  />{@html checkmark16}<span data-part="label">{label}</span>
</label>
