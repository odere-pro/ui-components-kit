import { StrictMode, type ComponentType, type Ref } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import * as core from '@odere-pro/ui-components-kit-core';
import Autocomplete from '../components/Autocomplete/Autocomplete.tsx';
import Dialog from '../components/Dialog/Dialog.tsx';
import Field from '../components/Field/Field.tsx';
import MultiSelect from '../components/MultiSelect/MultiSelect.tsx';
import Slider from '../components/Slider/Slider.tsx';

type Values = Record<string, unknown>;

const parts = {
  Autocomplete: [Autocomplete, core.autocomplete.fixtures.default],
  Dialog: [Dialog, core.dialog.fixtures.default],
  Field: [
    Field,
    { label: 'Name', name: 'name', invalidLabel: 'Invalid.', message: 'Write a name.' },
  ],
  MultiSelect: [MultiSelect, core.multiSelect.fixtures.default],
  Slider: [Slider, { label: 'Distance', name: 'distance', value: 10, valueLabel: '{value} km' }],
} as const;

export type PartName = keyof typeof parts;

let root: Root | undefined;
let shown: PartName = 'Field';
let given: Values = {};

const draw = (): void => {
  const [component, args] = parts[shown];
  const Part = component as unknown as ComponentType<Values>;
  flushSync(() =>
    root?.render(
      <StrictMode>
        <Part {...args} {...given} />
      </StrictMode>,
    ),
  );
};

export const show = (name: PartName, values: Values = {}): void => {
  root?.unmount();
  const place = document.createElement('div');
  document.body.replaceChildren(place);
  root = createRoot(place);
  shown = name;
  given = values;
  draw();
};

export const change = (values: Values): void => {
  given = { ...given, ...values };
  draw();
};

export const leave = (): void => {
  root?.unmount();
  root = undefined;
};

export const setMessage = (text: string): void => {
  const control = document.querySelector('[data-part="control"]');
  if (control) core.formMessages.setMessage(control, text);
};

export const openWithNewRef = (): string[] => {
  const seen: string[] = [];
  const refTo =
    (name: string): Ref<HTMLElement> =>
    (node) => {
      seen.push(`${name} ${node === null ? 'gone' : node.tagName}`);
    };
  show('Dialog', { ref: refTo('first') });
  const dialog = document.querySelector('dialog');
  if (dialog) core.dialogOpening.openDialog(dialog);
  seen.length = 0;
  change({ ref: refTo('second'), title: 'New title' });
  return [...seen, `open ${String(dialog?.open)}`, `bound ${String(dialog?.dataset.uiBound)}`];
};

export const refObject = (): string[] => {
  const ref: { current: HTMLElement | null } = { current: null };
  show('Dialog', { ref });
  const here = String(ref.current?.tagName);
  leave();
  return [here, String(ref.current)];
};
