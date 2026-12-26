import { formMessages } from '@odere-pro/ui-components-kit-core';
import { controlOf, type Control } from './find.ts';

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
