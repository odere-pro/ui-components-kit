'use client';

import '@odere-pro/ui-components-kit-css/components/checkbox.css';
import type { ComponentProps } from 'react';
import {
  checkbox,
  checkboxProblems,
  givenProps,
  rootAttributes,
  type CheckboxProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checkmark16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import { tickControl } from '../../form/controls.ts';
import { useFormValue, type OnChange } from '../../form/use-form-value.ts';
import Icon from '../../Icon.tsx';
import { useRoot } from '../../use-root.ts';

type Own = ContractProps & {
  defaultChecked?: boolean | undefined;
  onChange?: OnChange<boolean> | undefined;
};
export type CheckboxProps = Own & Omit<ComponentProps<'label'>, keyof Own | 'children'>;

const tick = tickControl();

export default function Checkbox({
  checked: isOn,
  defaultChecked,
  onChange,
  ref: page,
  ...props
}: CheckboxProps) {
  const { root, ref } = useRoot(page);
  const start = useFormValue(root, { value: isOn, defaultValue: defaultChecked, onChange }, tick);
  checked('Checkbox', { ...props, checked: isOn ?? defaultChecked }, checkboxProblems);
  const { label, name, value, required, disabled, ...attributes } = givenProps(
    checkbox.props,
    props,
  );
  return (
    <label
      {...rootAttributes({ className: 'ui-checkbox', 'data-part': 'root' }, attributes)}
      ref={ref}
    >
      <input
        data-part="control"
        type="checkbox"
        name={name}
        value={value}
        defaultChecked={start === true}
        required={required === true}
        disabled={disabled === true}
      />
      <Icon svg={checkmark16} />
      <span data-part="label">{label}</span>
    </label>
  );
}
