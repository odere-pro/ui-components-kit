import { StrictMode, type ComponentType } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import * as core from '@odere-pro/ui-components-kit-core';
import Dialog from '../components/Dialog/Dialog.tsx';
import EmptyState from '../components/EmptyState/EmptyState.tsx';
import ErrorNote from '../components/ErrorNote/ErrorNote.tsx';
import Menu from '../components/Menu/Menu.tsx';
import SearchDialog from '../components/SearchDialog/SearchDialog.tsx';
import Toast from '../components/Toast/Toast.tsx';
import type { ComponentEvents } from '../events.ts';

type Values = Record<string, unknown>;
type Part = readonly [component: ComponentType<never>, props: object];
export type Heard = { by: string; detail: unknown };

const parts: Partial<Record<keyof ComponentEvents, Part>> = {
  Dialog: [Dialog, core.dialog.fixtures.default],
  EmptyState: [EmptyState, core.emptyState.fixtures.default],
  ErrorNote: [ErrorNote, core.errorNote.fixtures.default],
  Menu: [Menu, core.menu.fixtures.default],
  SearchDialog: [SearchDialog, core.searchDialog.fixtures.default],
  Toast: [Toast, core.toast.fixtures.default],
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
