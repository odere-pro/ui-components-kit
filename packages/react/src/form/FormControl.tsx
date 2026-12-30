import type { ReactNode, Ref } from 'react';
import type { FormControlParts } from '@odere-pro/ui-components-kit-core';
import FilledLine from './FilledLine.tsx';
import FormMessage from './FormMessage.tsx';
import type { Filler } from './use-filled.ts';

type Props = {
  root: Record<string, unknown>;
  ref: Ref<HTMLDivElement>;
  label: string;
  labelHidden?: boolean | undefined;
  parts: FormControlParts;
  children: ReactNode;
  value?: ReactNode;
  messages?: ReactNode;
  after?: ReactNode;
  filler?: Filler;
};

export default function FormControl({
  root,
  ref,
  label,
  labelHidden,
  parts,
  children,
  value,
  messages,
  after,
  filler,
}: Props) {
  const { labelId, controlId, filled, help } = parts;
  const message = parts.message ?? parts.emptyMessage;
  return (
    <div {...root} ref={ref}>
      <label
        className={labelHidden === true ? 'ui-visually-hidden' : undefined}
        data-part="label"
        id={labelId}
        htmlFor={controlId}
      >
        {label}
      </label>
      {value}
      <div data-part="box">{children}</div>
      {messages}
      {message !== undefined && <FormMessage {...message} />}
      {filled !== undefined && filler && <FilledLine {...filled} filler={filler} />}
      {help !== undefined && (
        <p data-part="help" id={help.id}>
          {help.text}
        </p>
      )}
      {after}
    </div>
  );
}
