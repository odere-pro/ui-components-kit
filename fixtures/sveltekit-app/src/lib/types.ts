import type { Component, ComponentProps } from 'svelte';
import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
import Dialog from '@odere-pro/ui-components-kit-svelte/Dialog.svelte';
import { parts } from './parts.ts';

type IsAny<T> = 0 extends 1 & T ? true : false;
type Loose = {
  [Name in keyof typeof parts]: true extends
    | IsAny<(typeof parts)[Name]>
    | IsAny<ComponentProps<(typeof parts)[Name]>>
    | (string extends keyof ComponentProps<(typeof parts)[Name]> ? true : false)
    ? Name
    : never;
}[keyof typeof parts];

type None<T extends never> = T;
export type EachPartHasTypes = None<Loose>;

export const button: ComponentProps<typeof Button> = { label: 'Save', type: 'submit' };
export const dialog: ComponentProps<typeof Dialog> = {
  id: 'ask',
  title: 'Ask',
  confirmLabel: 'Yes',
  cancelLabel: 'No',
};
// @ts-expect-error: the label is required
export const noLabel: ComponentProps<typeof Button> = { seal: true };
// @ts-expect-error: the label is a text
export const wrongType: ComponentProps<typeof Button> = { label: 7 };
export const anyPart = (name: string): Component<Record<string, unknown>> => {
  const part = parts[name as keyof typeof parts];
  if (part === undefined) throw new Error(`parts: no component ${name}`);
  return part as unknown as Component<Record<string, unknown>>;
};
