'use client';

import '@odere-pro/ui-components-kit-css/components/field.css';
import { useId, type ComponentProps } from 'react';
import {
  field,
  fieldProblems,
  formControlParts,
  givenProps,
  rootAttributes,
  type FieldProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { textControl } from '../../form/controls.ts';
import FormControl from '../../form/FormControl.tsx';
import { useFilled } from '../../form/use-filled.ts';
import { useFormValue, type OnChange } from '../../form/use-form-value.ts';
import { useRoot } from '../../use-root.ts';

type Own = ContractProps & {
  defaultValue?: string | undefined;
  onChange?: OnChange<string> | undefined;
};
export type FieldProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

export default function Field({
  value,
  defaultValue,
  onChange,
  filledLabel,
  ref: page,
  ...props
}: FieldProps) {
  const uid = useId();
  const [filled, filler] = useFilled(filledLabel);
  const { root, ref } = useRoot(page);
  const start = useFormValue(root, { value, defaultValue, onChange }, textControl);
  checked('Field', { ...props, filledLabel, value: value ?? defaultValue }, fieldProblems);
  const {
    label,
    labelHidden,
    name,
    type = 'text',
    min,
    max,
    step,
    help,
    message,
    invalidLabel,
    autocomplete,
    required,
    disabled,
    ...attributes
  } = givenProps(field.props, props);
  const parts = formControlParts(
    'field',
    { help, message, invalidLabel, filledLabel: filled },
    uid,
  );
  return (
    <FormControl
      root={rootAttributes(
        {
          className: 'ui-field',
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
      <input
        data-part="control"
        id={parts.controlId}
        type={type}
        name={name}
        defaultValue={start}
        min={min}
        max={max}
        step={step}
        autoComplete={autocomplete}
        required={required === true}
        disabled={disabled === true}
        aria-invalid={parts.message === undefined ? undefined : 'true'}
        aria-describedby={parts.describedBy}
      />
    </FormControl>
  );
}
