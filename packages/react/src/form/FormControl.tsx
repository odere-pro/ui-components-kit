import type { ReactNode, Ref } from 'react';
import type { FormControlParts } from '@odere-pro/ui-components-kit-core';
import FormMessage from './FormMessage.tsx';

type Props = {
  root: Record<string, unknown>;
  ref: Ref<HTMLDivElement>;
  label: string;
  parts: FormControlParts;
  children: ReactNode;
  value?: ReactNode;
  messages?: ReactNode;
};

export default function FormControl({ root, ref, label, parts, children, value, messages }: Props) {
  const { labelId, controlId, help } = parts;
  const message = parts.message ?? parts.emptyMessage;
  return (
    <div {...root} ref={ref}>
      <label data-part="label" id={labelId} htmlFor={controlId}>
        {label}
      </label>
      {value}
      <div data-part="box">{children}</div>
      {messages}
      {message !== undefined && <FormMessage {...message} />}
      {help !== undefined && (
        <p data-part="help" id={help.id}>
          {help.text}
        </p>
      )}
    </div>
  );
}
