import { StrictMode, type ComponentType } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import * as core from '@odere-pro/ui-components-kit-core';
import AppNav from '../components/AppNav/AppNav.tsx';
import CardGrid from '../components/CardGrid/CardGrid.tsx';
import ChangePreview from '../components/ChangePreview/ChangePreview.tsx';
import Composer from '../components/Composer/Composer.tsx';
import Dialog from '../components/Dialog/Dialog.tsx';
import EmptyState from '../components/EmptyState/EmptyState.tsx';
import ErrorNote from '../components/ErrorNote/ErrorNote.tsx';
import FileField from '../components/FileField/FileField.tsx';
import Frame from '../components/Frame/Frame.tsx';
import InlineDiff from '../components/InlineDiff/InlineDiff.tsx';
import Menu from '../components/Menu/Menu.tsx';
import Pager from '../components/Pager/Pager.tsx';
import ProgressBar from '../components/ProgressBar/ProgressBar.tsx';
import ReviewPanel from '../components/ReviewPanel/ReviewPanel.tsx';
import SearchDialog from '../components/SearchDialog/SearchDialog.tsx';
import StatusBar from '../components/StatusBar/StatusBar.tsx';
import Table from '../components/Table/Table.tsx';
import Tabs from '../components/Tabs/Tabs.tsx';
import TagField from '../components/TagField/TagField.tsx';
import TaskCard from '../components/TaskCard/TaskCard.tsx';
import Toast from '../components/Toast/Toast.tsx';
import WorkSummary from '../components/WorkSummary/WorkSummary.tsx';
import type { ComponentEvents } from '../events.ts';

type Values = Record<string, unknown>;
type Part = readonly [component: ComponentType<never>, props: object];
export type Heard = { by: string; detail: unknown };

const parts: Partial<Record<keyof ComponentEvents, Part>> = {
  AppNav: [AppNav, { ...core.appNav.fixtures.buttonItem }],
  CardGrid: [CardGrid, { ...core.cardGrid.fixtures.arrange }],
  ChangePreview: [ChangePreview, core.changePreview.fixtures.default],
  Composer: [
    Composer,
    { ...core.composer.fixtures.default, stopLabel: 'Stop', working: 'agent-2 reads' },
  ],
  Dialog: [Dialog, core.dialog.fixtures.default],
  EmptyState: [EmptyState, core.emptyState.fixtures.default],
  ErrorNote: [ErrorNote, core.errorNote.fixtures.default],
  FileField: [FileField, core.fileField.fixtures.default],
  Frame: [Frame, { ...core.frame.fixtures.sideControls }],
  InlineDiff: [InlineDiff, core.inlineDiff.fixtures.default],
  Menu: [Menu, core.menu.fixtures.default],
  Pager: [Pager, core.pager.fixtures.default],
  ProgressBar: [ProgressBar, { ...core.progressBar.fixtures.stopLabel }],
  ReviewPanel: [ReviewPanel, core.reviewPanel.fixtures.default],
  SearchDialog: [SearchDialog, { ...core.searchDialog.fixtures.endKeys }],
  StatusBar: [StatusBar, core.statusBar.fixtures.default],
  Table: [Table, { ...core.table.fixtures.ascending, chooseRows: true }],
  Tabs: [Tabs, { ...core.tabs.fixtures.closable }],
  TagField: [TagField, core.tagField.fixtures.default],
  TaskCard: [TaskCard, core.taskCard.fixtures.default],
  Toast: [Toast, core.toast.fixtures.default],
  WorkSummary: [WorkSummary, core.workSummary.fixtures.default],
};

let heard: Heard[] = [];
let root: Root | undefined;

const listener = (by: string | undefined) =>
  by === undefined
    ? undefined
    : (event: CustomEvent<unknown>) => heard.push({ by, detail: event.detail });

export const show = (
  name: keyof ComponentEvents,
  event: string,
  [first, then]: readonly [first: string | undefined, then: string | undefined],
): void => {
  core.sideColumns.setSideOpen(document, 'left', true);
  root?.unmount();
  heard = [];
  const part = parts[name];
  if (part === undefined) throw new Error(`${name}: the page has no such part`);
  const [component, given] = part;
  const Shown = component as ComponentType<Values>;
  const place = document.createElement('div');
  document.body.replaceChildren(place);
  root = createRoot(place);
  const prop = `on${event.charAt(0).toUpperCase()}${event.slice(1)}`;
  for (const by of [first, then])
    flushSync(() =>
      root?.render(
        <StrictMode>
          <Shown {...given} {...{ [prop]: listener(by) }} />
        </StrictMode>,
      ),
    );
  const dialog = document.querySelector<HTMLDialogElement>('dialog[data-ui-dialog]');
  if (dialog) core.dialogOpening.openDialog(dialog);
};

export const heardEvents = (): Heard[] => heard;

export const showLateOpener = (open: boolean): void => {
  const dialog = document.querySelector<HTMLDialogElement>('dialog[data-ui-dialog]');
  if (!dialog) throw new Error('The page has no dialog');
  if (open !== dialog.open) dialog.querySelector<HTMLElement>('[data-value="dismiss"]')?.click();
  const opener = document.createElement('button');
  opener.dataset.uiDialogOpen = dialog.id;
  opener.hidden = true;
  opener.textContent = 'Late';
  document.body.append(opener);
};
