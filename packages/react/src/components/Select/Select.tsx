'use client';

import '@odere-pro/ui-components-kit-css/components/select.css';
import { useId, useLayoutEffect, type ComponentProps } from 'react';
import {
  formControlParts,
  givenProps,
  rootAttributes,
  select,
  selectProblems,
  type SelectProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { chevronDown16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import { textControl } from '../../form/controls.ts';
import FormControl from '../../form/FormControl.tsx';
import { useFilled } from '../../form/use-filled.ts';
import { useFormValue, type OnChange } from '../../form/use-form-value.ts';
import Icon from '../../Icon.tsx';
import { useRoot } from '../../use-root.ts';

type Own = ContractProps & {
  defaultValue?: string | undefined;
  onChange?: OnChange<string, HTMLSelectElement> | undefined;
};
export type SelectProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

const keepDefault = (control: HTMLSelectElement, start: string | undefined): void => {
  const shown = control.value;
  for (const option of control.options) {
    const isStart = option.value === start;
    if (option.defaultSelected !== isStart) option.defaultSelected = isStart;
  }
  if (control.value !== shown) control.value = shown;
};

export default function Select({
  value,
  defaultValue,
  onChange,
  filledLabel,
  ref: page,
  ...props
}: SelectProps) {
  const uid = useId();
  const [filled, filler] = useFilled(filledLabel);
  const { root, ref } = useRoot(page);
  const start = useFormValue(root, { value, defaultValue, onChange }, textControl);
  useLayoutEffect(() => {
    const control = root.current?.querySelector('select');
    if (control) keepDefault(control, start);
  });
  checked('Select', { ...props, filledLabel, value: value ?? defaultValue }, selectProblems);
  const {
    label,
    labelHidden,
    name,
    options,
    help,
    message,
    invalidLabel,
    autocomplete,
    required,
    disabled,
    ...attributes
  } = givenProps(select.props, props);
  const parts = formControlParts(
    'select',
    { help, message, invalidLabel, filledLabel: filled },
    uid,
  );
  return (
    <FormControl
      root={rootAttributes(
        {
          className: 'ui-select',
          'data-part': 'root',
          'data-label-hidden': labelHidden === true ? '' : undefined,
        },
        attributes,
      )}
      ref={ref}
      label={label}
      labelHidden={labelHidden}
      parts={parts}
      filler={filler}
    >
      <select
        data-part="control"
        id={parts.controlId}
        name={name}
        autoComplete={autocomplete}
        required={required === true}
        disabled={disabled === true}
        aria-invalid={parts.message === undefined ? undefined : 'true'}
        aria-describedby={parts.describedBy}
        defaultValue={start}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <span data-part="chevron">
        <Icon svg={chevronDown16} />
      </span>
    </FormControl>
  );
}
