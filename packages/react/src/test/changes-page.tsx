import { StrictMode, type ComponentType, type Ref } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import * as core from '@odere-pro/ui-components-kit-core';
import Autocomplete from '../components/Autocomplete/Autocomplete.tsx';
import ChangePreview from '../components/ChangePreview/ChangePreview.tsx';
import Checkbox from '../components/Checkbox/Checkbox.tsx';
import Composer from '../components/Composer/Composer.tsx';
import Dialog from '../components/Dialog/Dialog.tsx';
import Field from '../components/Field/Field.tsx';
import Figure, { type FigureProps } from '../components/Figure/Figure.tsx';
import Frame from '../components/Frame/Frame.tsx';
import InlineDiff from '../components/InlineDiff/InlineDiff.tsx';
import Menu from '../components/Menu/Menu.tsx';
import MultiSelect from '../components/MultiSelect/MultiSelect.tsx';
import Popover, { type PopoverProps } from '../components/Popover/Popover.tsx';
import ReviewPanel from '../components/ReviewPanel/ReviewPanel.tsx';
import SearchDialog from '../components/SearchDialog/SearchDialog.tsx';
import Select from '../components/Select/Select.tsx';
import Slider from '../components/Slider/Slider.tsx';
import TagField from '../components/TagField/TagField.tsx';
import Toast from '../components/Toast/Toast.tsx';
import Tooltip, { type TooltipProps } from '../components/Tooltip/Tooltip.tsx';
import { agentParts } from './agent-changes.tsx';
import { auraParts } from './aura-changes.tsx';
import { cardParts } from './card-changes.tsx';
import { textParts } from './text-changes.tsx';

export { setAgentState } from './agent-changes.tsx';
export { copiedTexts, focusOutside, scrollToEnd, storeMode } from './text-changes.tsx';

type Values = Record<string, unknown>;

const hunk = (id: string, decision?: string): Values => ({
  id,
  lines: [{ change: 'added', text: `const ${id} = 1;` }],
  ...(decision === undefined ? {} : { decision }),
});
export const hunksWith = (...decisions: (string | undefined)[]): Values[] =>
  decisions.map((decision, i) => hunk(`h${String(i + 1)}`, decision));

type TooltipProbeProps = TooltipProps & { turn?: number; describedBy?: string };

function TooltipProbe({ turn = 1, describedBy, ...props }: TooltipProbeProps) {
  return (
    <Tooltip {...props}>
      <button key={turn} type="button" aria-describedby={describedBy}>
        Copy {turn}
      </button>
    </Tooltip>
  );
}

function FigureProbe({ turn = 1, ...props }: FigureProps & { turn?: number }) {
  return (
    <Figure {...props}>
      <svg role="img" aria-labelledby="steps-title" viewBox="0 0 160 99">
        <title id="steps-title">{`Step ${String(turn)}`}</title>
      </svg>
    </Figure>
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
  Autocomplete: [
    Autocomplete,
    { ...core.autocomplete.fixtures.default, onChange: () => undefined },
  ],
  ChangePreview: [ChangePreview, core.changePreview.fixtures.default],
  Checkbox: [Checkbox, core.checkbox.fixtures.default],
  Composer: [Composer, { ...core.composer.fixtures.working, working: undefined }],
  Dialog: [Dialog, core.dialog.fixtures.default],
  Field: [
    Field,
    { label: 'Name', name: 'name', invalidLabel: 'Invalid.', message: 'Write a name.' },
  ],
  Figure: [
    FigureProbe,
    { caption: 'Figure 3: the 3 steps.', openLabel: 'Open large', closeLabel: 'Close' },
  ],
  Frame: [Frame, { ...core.frame.fixtures.sideControls, left: 'Left', right: 'Right' }],
  InlineDiff: [
    InlineDiff,
    { ...core.inlineDiff.fixtures.default, hunks: hunksWith(undefined, undefined) },
  ],
  Menu: [Menu, menu],
  MultiSelect: [MultiSelect, core.multiSelect.fixtures.default],
  Popover: [PopoverProbe, core.popover.fixtures.default],
  ReviewPanel: [ReviewPanel, core.reviewPanel.fixtures.default],
  SearchDialog: [SearchDialog, core.searchDialog.fixtures.default],
  Select: [Select, core.select.fixtures.default],
  Slider: [Slider, { label: 'Distance', name: 'distance', value: 10, valueLabel: '{value} km' }],
  TagField: [TagField, core.tagField.fixtures.default],
  Toast: [Toast, core.toast.fixtures.default],
  Tooltip: [TooltipProbe, core.tooltip.fixtures.default],
  ...agentParts,
  ...auraParts,
  ...cardParts,
  ...textParts,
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

export const stopDefault = (event: string): void =>
  document.body.addEventListener(event, (sent) => sent.preventDefault(), { once: true });

let listening = { heard: 0, ref: { current: null as HTMLElement | null }, first: null as unknown };

export const showListened = (name: PartName, event: string, values: Values = {}): void => {
  const ref: { current: HTMLElement | null } = { current: null };
  const state = { heard: 0, ref, first: null as unknown };
  const prop = `on${event.charAt(0).toUpperCase()}${event.slice(1)}`;
  show(name, { ...values, ref, [prop]: () => (state.heard += 1) });
  state.first = ref.current;
  listening = state;
};

export const listened = (): { heard: number; holdsRoot: boolean; isNew: boolean } => ({
  heard: listening.heard,
  holdsRoot: listening.ref.current === document.body.firstElementChild?.firstElementChild,
  isNew: listening.ref.current !== listening.first,
});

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
