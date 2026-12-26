<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/option.css';
  import { option, optionProblems, type OptionProps } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { HTMLLabelAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import { tickControl } from '../../form/controls.ts';
  import { twoWay } from '../../two-way.svelte.ts';

  type Props = OptionProps & Omit<HTMLLabelAttributes, keyof OptionProps>;

  let { checked: held = $bindable(), checked: given, ...rest }: Props = $props();
  const bound = twoWay(
    { given: () => given, held: () => held, write: (next) => (held = next) },
    tickControl(true),
  );
  const others = $derived(
    checked('Option', { ...rest, checked: given } as Props, optionProblems) && rest,
  );
  const { label, name, value, required, disabled, ...attributes } = $derived(
    givenProps(option.props, others),
  );
  const root = $derived(rootAttributes({ class: 'ui-option', 'data-part': 'root' }, attributes));
</script>

<label {...root} {@attach bound.follow}>
  <input
    data-part="control"
    type="radio"
    {name}
    {value}
    defaultChecked={bound.start === true}
    required={required === true}
    disabled={disabled === true}
  /><span data-part="label">{label}</span>
</label>
