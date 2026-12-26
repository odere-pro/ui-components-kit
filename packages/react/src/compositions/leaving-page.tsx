import { StrictMode, type ComponentType } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import AccountMenu from './account-menu/AccountMenu.tsx';
import ConfirmADelete from './confirm-a-delete/ConfirmADelete.tsx';
import EditInADialog from './edit-in-a-dialog/EditInADialog.tsx';
import FilterInAPopover from './filter-in-a-popover/FilterInAPopover.tsx';
import ReadingProgress from './reading-progress/ReadingProgress.tsx';
import RowMenu from './row-menu/RowMenu.tsx';
import SearchTheApp from './search-the-app/SearchTheApp.tsx';
import SettingsForm from './settings-form/SettingsForm.tsx';
import SignIn from './sign-in/SignIn.tsx';

const examples = {
  AccountMenu,
  ConfirmADelete,
  EditInADialog,
  FilterInAPopover,
  ReadingProgress,
  RowMenu,
  SearchTheApp,
  SettingsForm,
  SignIn,
};

export type ExampleName = keyof typeof examples;

const place = document.createElement('div');
document.body.replaceChildren(place);

let root: Root | undefined;
let draw = (): void => undefined;

export const show = (name: ExampleName, strict: boolean): void => {
  const Example: ComponentType = examples[name];
  const next = createRoot(place);
  root = next;
  draw = () =>
    flushSync(() =>
      next.render(
        strict ? (
          <StrictMode>
            <Example />
          </StrictMode>
        ) : (
          <Example />
        ),
      ),
    );
  draw();
};

export const drawAgain = (): boolean => {
  const before = place.innerHTML;
  draw();
  return place.innerHTML === before;
};

export const leave = (): number => {
  root?.unmount();
  root = undefined;
  return place.childNodes.length + document.body.childNodes.length - 1;
};
