'use client';

import '@odere-pro/ui-components-kit-css/components/option.css';
import '@odere-pro/ui-components-kit-css/components/option-group.css';
import { useId, type ComponentProps } from 'react';
import {
  formControlParts,
  givenProps,
  optionGroup,
  optionGroupProblems,
  rootAttributes,
  type OptionGroupProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { choiceControl } from '../../form/controls.ts';
import FilledLine from '../../form/FilledLine.tsx';
import FormMessage from '../../form/FormMessage.tsx';
import { useFilled } from '../../form/use-filled.ts';
import { useFormValue, type OnChange } from '../../form/use-form-value.ts';
import { useRoot } from '../../use-root.ts';
import Option from '../Option/Option.tsx';

type Own = ContractProps & {
  defaultValue?: string | undefined;
  onChange?: OnChange<string> | undefined;
};
export type OptionGroupProps = Own & Omit<ComponentProps<'fieldset'>, keyof Own | 'children'>;

export default function OptionGroup({
  value,
  defaultValue,
  onChange,
  filledLabel,
  ref: page,
  ...props
}: OptionGroupProps) {
  const uid = useId();
  const [filled, filler] = useFilled(filledLabel);
  const { root, ref } = useRoot<HTMLFieldSetElement>(page);
  const start = useFormValue(root, { value, defaultValue, onChange }, choiceControl);
  checked(
    'OptionGroup',
    { ...props, filledLabel, value: value ?? defaultValue },
    optionGroupProblems,
  );
  const { label, name, options, help, message, invalidLabel, required, disabled, ...attributes } =
    givenProps(optionGroup.props, props);
  const parts = formControlParts(
    'option-group',
    { help, message, invalidLabel, filledLabel: filled },
    uid,
  );
  const shown = parts.message ?? parts.emptyMessage;
  return (
    <fieldset
      {...rootAttributes(
        {
          className: 'ui-option-group',
          'data-part': 'root',
          role: 'radiogroup',
          'aria-required': required === true ? 'true' : undefined,
          'aria-invalid': message === undefined ? undefined : 'true',
          'aria-describedby': parts.describedBy,
          disabled: disabled === true,
        },
        attributes,
      )}
      ref={ref}
    >
      <legend data-part="label">{label}</legend>
      {options.map((option) => (
        <Option
          key={option.value}
          label={option.label}
          name={name}
          value={option.value}
          checked={option.value === start}
          required={required === true}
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
