import { boolean, optional, string, type InferGiven } from './schema.ts';
import { emptyText } from './problems.ts';
import { partId } from './ids.ts';

export const formControlProps = {
  label: string(),
  name: string(),
  help: optional(string()),
  message: optional(string()),
  invalidLabel: optional(string()),
  required: optional(boolean()),
  disabled: optional(boolean()),
};

export type FormControlProps = InferGiven<typeof formControlProps>;

export type FormControlTexts = {
  readonly help?: string | undefined;
  readonly message?: string | undefined;
  readonly invalidLabel?: string | undefined;
};

export type FormControlParts = {
  readonly labelId: string;
  readonly controlId: string;
  readonly message?: { readonly id: string; readonly text: string; readonly word?: string };
  readonly emptyMessage?: { readonly id: string; readonly word: string };
  readonly help?: { readonly id: string; readonly text: string };
  readonly describedBy?: string;
};

export type ControlOption = { readonly value: string; readonly label: string };

export const formControlProblems = (props: FormControlProps): string[] =>
  emptyText(props, ['label', 'name']);

export const formControlParts = (
  component: string,
  { help, message, invalidLabel: word }: FormControlTexts,
  key?: string,
): FormControlParts => {
  const idOf = (part: string): string => partId(component, part, key);
  const parts = {
    labelId: idOf('label'),
    controlId: idOf('control'),
    ...(message !== undefined && {
      message: { id: idOf('message'), text: message, ...(word !== undefined && { word }) },
    }),
    ...(message === undefined &&
      word !== undefined && { emptyMessage: { id: idOf('message'), word } }),
    ...(help !== undefined && { help: { id: idOf('help'), text: help } }),
  };
  const ids = [parts.message?.id, parts.help?.id].filter((id) => id !== undefined);
  return ids.length === 0 ? parts : { ...parts, describedBy: ids.join(' ') };
};
