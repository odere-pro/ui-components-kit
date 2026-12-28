import { errorLinks, formMessages } from '@odere-pro/ui-components-kit-core';
import { controlOf, find, type Control } from './find.ts';

export type Check = (value: string) => string | undefined;
export type Fault = { control: Control; name: string; text: string };

export const hasText =
  (message: string): Check =>
  (value) =>
    value.trim() === '' ? message : undefined;

export const isWebAddress: Check = (value) =>
  URL.canParse(value) && /^https?:$/.test(new URL(value).protocol)
    ? undefined
    : 'Write the full address, with https:// at the start.';

export const checkFields = (root: ParentNode, checks: Record<string, Check>): Fault[] =>
  Object.entries(checks).flatMap(([name, check]) => {
    const control = controlOf(root, name);
    const text = check(control.value);
    formMessages.setMessage(control, text);
    return text === undefined ? [] : [{ control, name, text }];
  });

export const clearMessages = (root: ParentNode, checks: Record<string, Check>): void => {
  for (const name of Object.keys(checks)) formMessages.setMessage(controlOf(root, name));
};

export const showSummary = (
  root: ParentNode,
  faults: readonly Pick<Fault, 'name' | 'text'>[],
  labels: Readonly<Record<string, string>>,
): void =>
  errorLinks.showErrors(find(root, '[data-ui-error-summary]'), {
    label: `Error: ${String(faults.length)} ${faults.length === 1 ? 'field needs' : 'fields need'} a change`,
    errors: faults.map(({ name, text }) => ({ name, text: `${labels[name] ?? name}: ${text}` })),
  });
