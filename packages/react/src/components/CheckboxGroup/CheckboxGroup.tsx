'use client';

import '@odere-pro/ui-components-kit-css/components/checkbox.css';
import '@odere-pro/ui-components-kit-css/components/checkbox-group.css';
import { useId, type ComponentProps } from 'react';
import {
  checkboxGroup,
  checkboxGroupProblems,
  formControlParts,
  givenProps,
  rootAttributes,
  type CheckboxGroupProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { listControl } from '../../form/controls.ts';
import FilledLine from '../../form/FilledLine.tsx';
import FormMessage from '../../form/FormMessage.tsx';
import { inOrder } from '../../form/in-order.ts';
import { useFilled } from '../../form/use-filled.ts';
import { useFormValue, type OnChange } from '../../form/use-form-value.ts';
import { useRoot } from '../../use-root.ts';
import Checkbox from '../Checkbox/Checkbox.tsx';

type Own = ContractProps & {
  defaultValues?: ContractProps['values'];
  onChange?: OnChange<string[]> | undefined;
};
export type CheckboxGroupProps = Own & Omit<ComponentProps<'fieldset'>, keyof Own | 'children'>;

const list = listControl();

export default function CheckboxGroup({
  values,
  defaultValues,
  onChange,
  filledLabel,
  ref: page,
  ...props
}: CheckboxGroupProps) {
  const uid = useId();
  const [filled, filler] = useFilled(filledLabel);
  const { root, ref } = useRoot<HTMLFieldSetElement>(page);
  checked(
    'CheckboxGroup',
    { ...props, filledLabel, values: values ?? defaultValues },
    checkboxGroupProblems,
  );
  const { label, name, options, help, message, invalidLabel, disabled, ...attributes } = givenProps(
    checkboxGroup.props,
    props,
  );
  const start = useFormValue(
    root,
    {
      value: inOrder(options, values),
      defaultValue: inOrder(options, defaultValues),
      onChange,
    },
    list,
  );
  const parts = formControlParts(
    'checkbox-group',
    { help, message, invalidLabel, filledLabel: filled },
    uid,
  );
  const shown = parts.message ?? parts.emptyMessage;
  return (
    <fieldset
      {...rootAttributes(
        {
          className: 'ui-checkbox-group',
          'data-part': 'root',
          'aria-describedby': parts.describedBy,
          disabled: disabled === true,
        },
        attributes,
      )}
      ref={ref}
    >
      <legend data-part="label">{label}</legend>
      {options.map((option) => (
        <Checkbox
          key={option.value}
          label={option.label}
          name={name}
          value={option.value}
          checked={start?.includes(option.value) === true}
          disabled={option.disabled === true}
        />
      ))}
      {shown !== undefined && <FormMessage {...shown} />}
      {parts.filled !== undefined && <FilledLine {...parts.filled} filler={filler} />}
      {parts.help !== undefined && (
        <p data-part="help" id={parts.help.id}>
          {parts.help.text}
        </p>
      )}
    </fieldset>
  );
}
