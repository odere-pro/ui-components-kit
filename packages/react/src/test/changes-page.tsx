import { StrictMode, type ComponentType, type Ref } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import * as core from '@odere-pro/ui-components-kit-core';
import CopyButton from '../components/CopyButton/CopyButton.tsx';
import Dialog from '../components/Dialog/Dialog.tsx';
import EmptyState from '../components/EmptyState/EmptyState.tsx';
import ErrorNote from '../components/ErrorNote/ErrorNote.tsx';
import Field from '../components/Field/Field.tsx';
import FilterBar, { type FilterBarProps } from '../components/FilterBar/FilterBar.tsx';
import ModeSwitch from '../components/ModeSwitch/ModeSwitch.tsx';
import ProgressBar, { type ProgressBarProps } from '../components/ProgressBar/ProgressBar.tsx';
import Table from '../components/Table/Table.tsx';

type Values = Record<string, unknown>;

const copied: string[] = [];
Object.defineProperty(navigator, 'clipboard', {
  configurable: true,
  value: { writeText: async (text: string) => void copied.push(text) },
});

const stored = new Map<string, string>();
Object.defineProperty(window, 'localStorage', {
  configurable: true,
  value: {
    getItem: (key: string) => stored.get(key) ?? null,
    setItem: (key: string, value: string) => void stored.set(key, value),
  },
});

export type Order = { order: string; values: string };

function FilterBarWithRows({ rows, ...props }: FilterBarProps & { rows: Order[] }) {
  return (
    <>
      <FilterBar {...props} />
      <Table
        id={props.table}
        caption="Orders"
        head={['Order']}
        rows={[]}
        rowsContent={
          <tbody>
            {rows.map(({ order, values }) => (
              <tr key={order} data-values={values}>
                <th scope="row">{order}</th>
              </tr>
            ))}
          </tbody>
        }
      />
    </>
  );
}

function ProgressBarWithParts(props: ProgressBarProps) {
  return (
    <>
      <ProgressBar {...props} />
      <main>
        {['1', '2'].map((number) => (
          <section
            key={number}
            className="ui-part"
            data-part={number}
            style={{ minBlockSize: '150vh' }}
          />
        ))}
      </main>
    </>
  );
}

const orders: Order[] = [
  { order: '1', values: 'Pass' },
  { order: '2', values: 'Fail' },
];

const parts = {
  CopyButton: [
    CopyButton,
    { ...core.copyButton.fixtures.default, children: <pre>make check</pre> },
  ],
  Dialog: [Dialog, core.dialog.fixtures.default],
  EmptyState: [EmptyState, core.emptyState.fixtures.default],
  ErrorNote: [ErrorNote, core.errorNote.fixtures.default],
  Field: [
    Field,
    { label: 'Name', name: 'name', invalidLabel: 'Invalid.', message: 'Write a name.' },
  ],
  FilterBar: [FilterBarWithRows, { ...core.filterBar.fixtures.default, rows: orders }],
  ModeSwitch: [ModeSwitch, core.modeSwitch.fixtures.default],
  ProgressBar: [ProgressBarWithParts, core.progressBar.fixtures.default],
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

export const showCode = (code: string | undefined, key?: string): void =>
  change({ children: code === undefined ? undefined : <pre key={key}>{code}</pre> });

export const storeMode = (value: core.mode.Mode): void =>
  void stored.set(core.mode.MODE_KEY, value);

export const scrollToEnd = (): void =>
  window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });

export const copiedTexts = (): string[] => copied;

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
