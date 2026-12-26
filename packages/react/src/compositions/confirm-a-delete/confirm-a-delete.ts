import { toastMessages } from '@odere-pro/ui-components-kit-core';
import { bindExample } from '../shared/bind-example.ts';
import { find, giveTitleFocus } from '../shared/find.ts';

export const bindConfirmADelete = bindExample('confirm-a-delete', (root, signal) => {
  const toast = find(root, '[data-ui-toast]');
  const title = find(root, '#saved-reports > h2');
  const empty = find(root, '[data-empty]');
  let last: HTMLElement | undefined;

  const show = (card: HTMLElement, on: boolean): void => {
    card.hidden = !on;
    empty.hidden = root.querySelector('.ui-card:not([hidden])') !== null;
  };

  const remove = (dialog: HTMLElement): void => {
    last = find(root, `#${dialog.dataset.card ?? ''}`);
    show(last, false);
    giveTitleFocus(title);
    toastMessages.showToast(toast, {
      message: dialog.dataset.message ?? '',
      actionLabel: 'Undo',
    });
  };

  root.addEventListener(
    'confirm',
    ({ target }) => {
      const dialog = target as HTMLDialogElement;
      dialog.addEventListener('close', () => remove(dialog), { once: true, signal });
    },
    { signal },
  );
  toast.addEventListener(
    'action',
    () => {
      if (!last) return;
      show(last, true);
      find(last, 'button').focus();
      last = undefined;
    },
    { signal },
  );
});
