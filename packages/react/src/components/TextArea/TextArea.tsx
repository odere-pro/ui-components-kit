'use client';

import '@odere-pro/ui-components-kit-css/components/text-area.css';
import { useId, type ComponentProps } from 'react';
import {
  formControlParts,
  givenProps,
  rootAttributes,
  textArea,
  textAreaProblems,
  type TextAreaProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { textControl } from '../../form/controls.ts';
import FormControl from '../../form/FormControl.tsx';
import { useFilled } from '../../form/use-filled.ts';
import { useFormValue, type OnChange } from '../../form/use-form-value.ts';
import { useRoot } from '../../use-root.ts';

type Own = ContractProps & {
  defaultValue?: string | undefined;
  onChange?: OnChange<string, HTMLTextAreaElement> | undefined;
};
export type TextAreaProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

export default function TextArea({
  value,
  defaultValue,
  onChange,
  filledLabel,
  ref: page,
  ...props
}: TextAreaProps) {
  const uid = useId();
  const [filled, filler] = useFilled(filledLabel);
  const { root, ref } = useRoot(page);
  const start = useFormValue(root, { value, defaultValue, onChange }, textControl);
  checked('TextArea', { ...props, filledLabel, value: value ?? defaultValue }, textAreaProblems);
  const {
    label,
    name,
    rows = 3,
    help,
    message,
    invalidLabel,
    autocomplete,
    required,
    disabled,
    ...attributes
  } = givenProps(textArea.props, props);
  const parts = formControlParts(
    'text-area',
    { help, message, invalidLabel, filledLabel: filled },
    uid,
  );
  return (
    <FormControl
      root={rootAttributes({ className: 'ui-text-area', 'data-part': 'root' }, attributes)}
      ref={ref}
      label={label}
      parts={parts}
      filler={filler}
    >
      <textarea
        data-part="control"
        id={parts.controlId}
        name={name}
        rows={rows}
        autoComplete={autocomplete}
        required={required === true}
        disabled={disabled === true}
        aria-invalid={parts.message === undefined ? undefined : 'true'}
        aria-describedby={parts.describedBy}
        defaultValue={start}
      />
    </FormControl>
  );
}
