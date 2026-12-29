import { Activity } from 'react';
import * as core from '@odere-pro/ui-components-kit-core';
import CopyButton, { type CopyButtonProps } from '../components/CopyButton/CopyButton.tsx';
import Disclosure from '../components/Disclosure/Disclosure.tsx';
import EmptyState from '../components/EmptyState/EmptyState.tsx';
import ErrorNote from '../components/ErrorNote/ErrorNote.tsx';
import FilterBar, { type FilterBarProps } from '../components/FilterBar/FilterBar.tsx';
import InlineCommand from '../components/InlineCommand/InlineCommand.tsx';
import Kbd from '../components/Kbd/Kbd.tsx';
import ModeSwitch from '../components/ModeSwitch/ModeSwitch.tsx';
import ProgressBar, { type ProgressBarProps } from '../components/ProgressBar/ProgressBar.tsx';
import Table from '../components/Table/Table.tsx';
import StatusBar from '../components/StatusBar/StatusBar.tsx';
import Pager from '../components/Pager/Pager.tsx';
import Tabs from '../components/Tabs/Tabs.tsx';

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

type Order = { order: string; values: string };

type Code = { text: string | null; id?: string };

type CodeProps = CopyButtonProps & { code: Code; away?: boolean };

function CopyButtonWithCode({ code, away = false, ...props }: CodeProps) {
  return (
    <Activity mode={away ? 'hidden' : 'visible'}>
      <CopyButton {...props}>
        {code.text !== null && <pre key={code.id}>{code.text}</pre>}
      </CopyButton>
    </Activity>
  );
}

function FilterBarWithRows({ rows, ...props }: FilterBarProps & { rows: Order[] }) {
  return (
    <>
      <FilterBar {...props} />
      <Table
        id={props.table ?? ''}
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

export const textParts = {
  CopyButton: [
    CopyButtonWithCode,
    { ...core.copyButton.fixtures.default, code: { text: 'make check' } },
  ],
  Disclosure: [Disclosure, core.disclosure.fixtures.default],
  EmptyState: [EmptyState, core.emptyState.fixtures.default],
  ErrorNote: [ErrorNote, core.errorNote.fixtures.default],
  FilterBar: [FilterBarWithRows, { ...core.filterBar.fixtures.default, rows: orders }],
  InlineCommand: [InlineCommand, core.inlineCommand.fixtures.default],
  Kbd: [Kbd, core.kbd.fixtures.default],
  ModeSwitch: [ModeSwitch, core.modeSwitch.fixtures.default],
  Pager: [Pager, core.pager.fixtures.default],
  ProgressBar: [ProgressBarWithParts, core.progressBar.fixtures.default],
  StatusBar: [StatusBar, core.statusBar.fixtures.default],
  Tabs: [Tabs, { ...core.tabs.fixtures.closable }],
} as const;

export const storeMode = (value: core.mode.Mode): void =>
  void stored.set(core.mode.MODE_KEY, value);

export const scrollToEnd = (): void =>
  window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });

export const copiedTexts = (): string[] => copied;

export const focusOutside = (): void => {
  const outside = document.createElement('button');
  outside.textContent = 'Outside';
  document.body.append(outside);
  outside.focus();
};
