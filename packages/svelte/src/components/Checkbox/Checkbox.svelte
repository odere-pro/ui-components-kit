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
  import { tickControl } from '../../form/controls.ts';
  import { twoWay } from '../../two-way.svelte.ts';

  type Props = CheckboxProps & Omit<HTMLLabelAttributes, keyof CheckboxProps>;

  let { checked: held = $bindable(), checked: given, ...rest }: Props = $props();
  const bound = twoWay(
    { given: () => given, held: () => held, write: (next) => (held = next) },
    tickControl(),
  );
  const others = $derived(
    checked('Checkbox', { ...rest, checked: given } as Props, checkboxProblems) && rest,
  );
  const { label, name, value, required, disabled, ...attributes } = $derived(
    givenProps(checkbox.props, others),
  );
  const root = $derived(rootAttributes({ class: 'ui-checkbox', 'data-part': 'root' }, attributes));
</script>

<label {...root} {@attach bound.follow}>
  <input
    data-part="control"
    type="checkbox"
    {name}
    {value}
    defaultChecked={bound.start === true}
    required={required === true}
    disabled={disabled === true}
  />{@html checkmark16}<span data-part="label">{label}</span>
</label>
