import type { ComponentProps, ComponentType } from 'react';
import type Button from '@odere-pro/ui-components-kit-react/Button';
import type Dialog from '@odere-pro/ui-components-kit-react/Dialog';
import type Icon from '@odere-pro/ui-components-kit-react/Icon';
import type Slider from '@odere-pro/ui-components-kit-react/Slider';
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
  onConfirm: (event) => event.preventDefault(),
};
export const slider: ComponentProps<typeof Slider> = {
  label: 'Share',
  name: 'share',
  onChange: (event, value) => event.target.setAttribute('data-share', value.toFixed(1)),
};
// @ts-expect-error: the label is required
export const noLabel: ComponentProps<typeof Button> = { seal: true };
// @ts-expect-error: the label is a text
export const wrongType: ComponentProps<typeof Button> = { label: 7 };
// @ts-expect-error: the Dialog has no event with this name
export const wrongEvent: ComponentProps<typeof Dialog> = { ...dialog, onAgree: () => undefined };
// @ts-expect-error: the icon is required
export const noIcon: ComponentProps<typeof Icon> = {};

export const anyPart = (name: string): ComponentType<Record<string, unknown>> => {
  const part = parts[name as keyof typeof parts];
  if (part === undefined) throw new Error(`parts: no component ${name}`);
  return part as unknown as ComponentType<Record<string, unknown>>;
};
