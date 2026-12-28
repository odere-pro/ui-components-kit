'use client';

import '@odere-pro/ui-components-kit-css/components/checkbox.css';
import { useLayoutEffect, type ComponentProps } from 'react';
import {
  checkbox,
  checkboxProblems,
  checkboxState,
  givenProps,
  rootAttributes,
  type CheckboxProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checkmark16, subtract16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import { someControl, tickControl } from '../../form/controls.ts';
import { useFormValue, type OnChange } from '../../form/use-form-value.ts';
import Icon from '../../Icon.tsx';
import { useRoot, useShown } from '../../use-root.ts';

type Own = ContractProps & {
  defaultChecked?: boolean | undefined;
  onChange?: OnChange<boolean> | undefined;
};
export type CheckboxProps = Own & Omit<ComponentProps<'label'>, keyof Own | 'children'>;

const tick = tickControl();
const pageKeeps = (): void => undefined;

export default function Checkbox({
  checked: isOn,
  defaultChecked,
  indeterminate,
  onChange,
  ref: page,
  ...props
}: CheckboxProps) {
  const { root, ref } = useRoot(page);
  const start = useFormValue(root, { value: isOn, defaultValue: defaultChecked, onChange }, tick);
  const isSome = useFormValue(
    root,
    {
      value: indeterminate,
      defaultValue: undefined,
      onChange: onChange && indeterminate !== undefined ? pageKeeps : undefined,
    },
    someControl,
  );
  useShown(root, checkboxState.bindCheckbox, String(isSome === true));
  checked(
    'Checkbox',
    { ...props, indeterminate, checked: isOn ?? defaultChecked },
    checkboxProblems,
  );
  const { label, labelHidden, name, value, required, disabled, ...attributes } = givenProps(
    checkbox.props,
    props,
  );
  useLayoutEffect(() => {
    if (value === undefined) root.current?.querySelector('input')?.removeAttribute('value');
  }, [root, value]);
  return (
    <label
      {...rootAttributes(
        {
          className: 'ui-checkbox',
          'data-part': 'root',
          'data-label-hidden': labelHidden === true ? '' : undefined,
          'data-ui-indeterminate': isSome === true ? '' : undefined,
        },
        attributes,
      )}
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
      <Icon svg={subtract16} />
      <span className={labelHidden === true ? 'ui-visually-hidden' : undefined} data-part="label">
        {label}
      </span>
    </label>
  );
}
