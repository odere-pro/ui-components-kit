'use client';

import '@odere-pro/ui-components-kit-css/components/file-field.css';
import { useId, type ComponentProps } from 'react';
import {
  fileChoice,
  fileField,
  fileFieldEvents,
  fileFieldProblems,
  formControlParts,
  givenProps,
  rootAttributes,
  type FileFieldProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { takeEvents, useEvents, type EventProps } from '../../events.ts';
import { useRoot, useShown } from '../../use-root.ts';
import FormControl from '../../form/FormControl.tsx';

type Own = ContractProps & EventProps<'FileField'>;
export type FileFieldProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

export default function FileField({ ref: page, ...props }: FileFieldProps) {
  const uid = useId();
  const { root, ref } = useRoot(page);
  const { listeners, others } = takeEvents(fileFieldEvents, props);
  const {
    label,
    name,
    accept,
    multiple,
    dropLabel,
    help,
    message,
    invalidLabel,
    required,
    disabled,
    ...attributes
  } = givenProps(fileField.props, checked('FileField', others, fileFieldProblems));
  useEvents(root, listeners);
  useShown(root, fileChoice.bindFileChoice, String(dropLabel === undefined));
  const parts = formControlParts('file-field', { help, message, invalidLabel }, uid);
  return (
    <FormControl
      root={rootAttributes(
        { className: 'ui-file-field', 'data-part': 'root', 'data-ui-file-field': '' },
        attributes,
      )}
      ref={ref}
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
      {dropLabel !== undefined && (
        <p data-part="drop" hidden>
          {dropLabel}
        </p>
      )}
    </FormControl>
  );
}
