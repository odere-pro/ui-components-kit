import { flushSync, mount, unmount, type Component } from 'svelte';
import * as core from '@odere-pro/ui-components-kit-core';
import AppNav from '../components/AppNav/AppNav.svelte';
import CardGrid from '../components/CardGrid/CardGrid.svelte';
import ChangePreview from '../components/ChangePreview/ChangePreview.svelte';
import Composer from '../components/Composer/Composer.svelte';
import Dialog from '../components/Dialog/Dialog.svelte';
import EmptyState from '../components/EmptyState/EmptyState.svelte';
import ErrorNote from '../components/ErrorNote/ErrorNote.svelte';
import FileField from '../components/FileField/FileField.svelte';
import Frame from '../components/Frame/Frame.svelte';
import InlineDiff from '../components/InlineDiff/InlineDiff.svelte';
import Menu from '../components/Menu/Menu.svelte';
import Pager from '../components/Pager/Pager.svelte';
import ProgressBar from '../components/ProgressBar/ProgressBar.svelte';
import ReviewPanel from '../components/ReviewPanel/ReviewPanel.svelte';
import SearchDialog from '../components/SearchDialog/SearchDialog.svelte';
import StatusBar from '../components/StatusBar/StatusBar.svelte';
import Table from '../components/Table/Table.svelte';
import Tabs from '../components/Tabs/Tabs.svelte';
import TagField from '../components/TagField/TagField.svelte';
import TaskCard from '../components/TaskCard/TaskCard.svelte';
import Toast from '../components/Toast/Toast.svelte';
import WorkSummary from '../components/WorkSummary/WorkSummary.svelte';
import type { ComponentEvents } from '../events.ts';
import EventsProbe from './EventsProbe.svelte';

type Values = Record<string, unknown>;
type Part = readonly [component: unknown, props: object];
export type Heard = { by: string; detail: unknown };

const parts: Record<keyof ComponentEvents, Part> = {
  AppNav: [AppNav, { ...core.appNav.fixtures.buttonItem }],
  CardGrid: [CardGrid, { ...core.cardGrid.fixtures.arrange }],
  ChangePreview: [ChangePreview, core.changePreview.fixtures.default],
  Composer: [
    Composer,
    { ...core.composer.fixtures.default, stopLabel: 'Stop', working: 'agent-2 reads' },
  ],
  Dialog: [Dialog, core.dialog.fixtures.default],
  EmptyState: [EmptyState, core.emptyState.fixtures.default],
  ErrorNote: [ErrorNote, { ...core.errorNote.fixtures.default, buttonLabel: 'Run again' }],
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
let shown: ReturnType<typeof EventsProbe> | undefined;

const listener = (by: string | undefined) =>
  by === undefined
    ? undefined
    : (event: CustomEvent<unknown>) => heard.push({ by, detail: event.detail });

export const show = async (
  name: keyof ComponentEvents,
  event: string,
  [first, then]: readonly [first: string | undefined, then: string | undefined],
): Promise<void> => {
  core.sideColumns.setSideOpen(document, 'left', true);
  if (shown) await unmount(shown);
  heard = [];
  const [component, given] = parts[name];
  const listeners = (by: string | undefined): Values => ({ [`on${event}`]: listener(by) });
  shown = mount(EventsProbe, {
    target: document.body,
    props: {
      component: component as Component<Values>,
      args: { ...given },
      first: listeners(first),
    },
  });
  flushSync();
  shown.listen(listeners(then));
  flushSync();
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
