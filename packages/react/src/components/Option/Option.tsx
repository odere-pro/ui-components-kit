'use client';

import '@odere-pro/ui-components-kit-css/components/option.css';
import type { ComponentProps } from 'react';
import {
  givenProps,
  option,
  optionProblems,
  rootAttributes,
  type OptionProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { tickControl } from '../../form/controls.ts';
import { useFormValue, type OnChange } from '../../form/use-form-value.ts';
import { useRoot } from '../../use-root.ts';

type Own = ContractProps & {
  defaultChecked?: boolean | undefined;
  onChange?: OnChange<boolean> | undefined;
};
export type OptionProps = Own & Omit<ComponentProps<'label'>, keyof Own | 'children'>;

const tick = tickControl(true);

export default function Option({
  checked: isOn,
  defaultChecked,
  onChange,
  ref: page,
  ...props
}: OptionProps) {
  const { root, ref } = useRoot(page);
  const start = useFormValue(root, { value: isOn, defaultValue: defaultChecked, onChange }, tick);
  checked('Option', { ...props, checked: isOn ?? defaultChecked }, optionProblems);
  const { label, name, value, required, disabled, ...attributes } = givenProps(option.props, props);
  return (
    <label
      {...rootAttributes({ className: 'ui-option', 'data-part': 'root' }, attributes)}
      ref={ref}
    >
      <input
        data-part="control"
        type="radio"
        name={name}
        value={value}
        defaultChecked={start === true}
        required={required === true}
        disabled={disabled === true}
      />
      <span data-part="label">{label}</span>
    </label>
  );
}
