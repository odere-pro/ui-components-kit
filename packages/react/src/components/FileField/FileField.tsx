import '@odere-pro/ui-components-kit-css/components/file-field.css';
import { useId, type ComponentProps } from 'react';
import {
  fileField,
  fileFieldProblems,
  formControlParts,
  givenProps,
  rootAttributes,
  type FileFieldProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import FormControl from '../../form/FormControl.tsx';

export type FileFieldProps = ContractProps &
  Omit<ComponentProps<'div'>, keyof ContractProps | 'children'>;

export default function FileField({ ref: page, ...props }: FileFieldProps) {
  const uid = useId();
  const {
    label,
    name,
    accept,
    multiple,
    help,
    message,
    invalidLabel,
    required,
    disabled,
    ...attributes
  } = givenProps(fileField.props, checked('FileField', props, fileFieldProblems));
  const parts = formControlParts('file-field', { help, message, invalidLabel }, uid);
  return (
    <FormControl
      root={rootAttributes({ className: 'ui-file-field', 'data-part': 'root' }, attributes)}
      ref={page ?? null}
      label={label}
      parts={parts}
    >
      <input
        data-part="control"
        id={parts.controlId}
        type="file"
        name={name}
        accept={accept}
        multiple={multiple === true}
        required={required === true}
        disabled={disabled === true}
        aria-invalid={parts.message === undefined ? undefined : 'true'}
        aria-describedby={parts.describedBy}
      />
    </FormControl>
  );
}
