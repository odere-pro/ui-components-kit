import { StrictMode, type ComponentType, type Ref } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import * as core from '@odere-pro/ui-components-kit-core';
import Autocomplete from '../components/Autocomplete/Autocomplete.tsx';
import Dialog from '../components/Dialog/Dialog.tsx';
import Field from '../components/Field/Field.tsx';
import Menu from '../components/Menu/Menu.tsx';
import MultiSelect from '../components/MultiSelect/MultiSelect.tsx';
import Popover, { type PopoverProps } from '../components/Popover/Popover.tsx';
import SearchDialog from '../components/SearchDialog/SearchDialog.tsx';
import Slider from '../components/Slider/Slider.tsx';
import Toast from '../components/Toast/Toast.tsx';
import Tooltip, { type TooltipProps } from '../components/Tooltip/Tooltip.tsx';

type Values = Record<string, unknown>;

function TooltipProbe({ turn = 1, ...props }: TooltipProps & { turn?: number }) {
  return (
    <Tooltip {...props}>
      <button key={turn} type="button">
        Copy {turn}
      </button>
    </Tooltip>
  );
}

function PopoverProbe({ turn = 1, ...props }: PopoverProps & { turn?: number }) {
  return (
    <Popover {...props}>
      <p>Step {turn}</p>
    </Popover>
  );
}

let chosen: string[] = [];

const menu = {
  ...core.menu.fixtures.default,
  onChoose: (event: CustomEvent<{ value: string }>) => chosen.push(event.detail.value),
};

const parts = {
  Autocomplete: [Autocomplete, core.autocomplete.fixtures.default],
  Dialog: [Dialog, core.dialog.fixtures.default],
  Field: [
    Field,
    { label: 'Name', name: 'name', invalidLabel: 'Invalid.', message: 'Write a name.' },
  ],
  Menu: [Menu, menu],
  MultiSelect: [MultiSelect, core.multiSelect.fixtures.default],
  Popover: [PopoverProbe, core.popover.fixtures.default],
  SearchDialog: [SearchDialog, core.searchDialog.fixtures.default],
  Slider: [Slider, { label: 'Distance', name: 'distance', value: 10, valueLabel: '{value} km' }],
  Toast: [Toast, core.toast.fixtures.default],
  Tooltip: [TooltipProbe, core.tooltip.fixtures.default],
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
  chosen = [];
  draw();
};

export const chosenValues = (): string[] => chosen;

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
