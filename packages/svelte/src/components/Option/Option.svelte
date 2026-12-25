<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/option.css';
  import { option, optionProblems, type OptionProps } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { HTMLLabelAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';

  type Props = OptionProps & Omit<HTMLLabelAttributes, keyof OptionProps>;

  const props: Props = $props();
  const {
    label,
    name,
    value,
    checked: on,
    required,
    disabled,
    ...attributes
  } = $derived(givenProps(option.props, checked('Option', props, optionProblems)));
  const root = $derived(rootAttributes({ class: 'ui-option', 'data-part': 'root' }, attributes));
</script>

<label {...root}>
  <input
    data-part="control"
    type="radio"
    {name}
    {value}
    defaultChecked={on === true}
    required={required === true}
    disabled={disabled === true}
  /><span data-part="label">{label}</span>
</label>
