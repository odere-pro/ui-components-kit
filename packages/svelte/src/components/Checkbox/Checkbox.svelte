<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/checkbox.css';
  import {
    checkbox,
    checkboxProblems,
    checkboxState,
    type CheckboxProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import { checkmark16, subtract16 } from '@odere-pro/ui-components-kit-icons';
  import type { HTMLLabelAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import { someControl, tickControl } from '../../form/controls.ts';
  import { twoWay } from '../../two-way.svelte.ts';
  import { whileShown } from '../../while-shown.ts';

  type Props = CheckboxProps & Omit<HTMLLabelAttributes, keyof CheckboxProps>;

  let {
    checked: held = $bindable(),
    checked: given,
    indeterminate: someHeld = $bindable(),
    indeterminate: some,
    ...rest
  }: Props = $props();
  const bound = twoWay(
    { given: () => given, held: () => held, write: (next) => (held = next) },
    tickControl(),
  );
  const dash = twoWay(
    { given: () => some, held: () => someHeld, write: (next) => (someHeld = next) },
    someControl(() => some),
  );
  const others = $derived(
    checked(
      'Checkbox',
      { ...rest, checked: given, indeterminate: some } as Props,
      checkboxProblems,
    ) && rest,
  );
  const { label, labelHidden, name, value, required, disabled, ...attributes } = $derived(
    givenProps(checkbox.props, others),
  );
  const sendsOn = (box: HTMLInputElement): void => {
    if (value === undefined) box.removeAttribute('value');
  };
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-checkbox',
        'data-part': 'root',
        'data-label-hidden': labelHidden === true ? '' : undefined,
        'data-ui-indeterminate': dash.start === true ? '' : undefined,
      },
      attributes,
    ),
  );
</script>

<label
  {...root}
  {@attach whileShown(checkboxState.bindCheckbox, dash.start)}
  {@attach bound.follow}
  {@attach dash.follow}
>
  <input
    data-part="control"
    type="checkbox"
    {name}
    {value}
    defaultChecked={bound.start === true}
    required={required === true}
    disabled={disabled === true}
    {@attach sendsOn}
  />{@html checkmark16}{@html subtract16}<span
    class={labelHidden === true ? 'ui-visually-hidden' : undefined}
    data-part="label"
  >
    {label}
  </span>
</label>
