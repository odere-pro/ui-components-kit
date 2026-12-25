import { toastMessages } from '@odere-pro/ui-components-kit-core';
import { bindExample } from '../shared/bind-example.ts';
import { find } from '../shared/find.ts';

const words: Record<string, string> = {
  sent: 'is marked as sent',
  top: 'is at the top',
  cancelled: 'is cancelled',
};

const setStatus = (row: HTMLElement, status: string): void => {
  row.dataset.status = status;
  for (const badge of row.querySelectorAll<HTMLElement>('.ui-badge'))
    badge.hidden = badge.dataset.value !== status;
  for (const entry of row.querySelectorAll<HTMLElement>('[role="menuitem"]')) {
    const off =
      entry.dataset.value === status || (status === 'cancelled' && entry.dataset.value === 'sent');
    if (off) entry.setAttribute('aria-disabled', 'true');
    else entry.removeAttribute('aria-disabled');
  }
};

export const bindRowMenu = bindExample('row-menu', (root, signal) => {
  const toast = find(root, '[data-ui-toast]');
  const rows = [...root.querySelectorAll<HTMLElement>('tr[data-order]')];
  let undo = (): void => undefined;
  rows.forEach((row) => setStatus(row, row.dataset.status ?? ''));

  const giveFocus = (row: HTMLElement): void => find(row, '.ui-menu > button').focus();

  const apply = (row: HTMLElement, value: string): void => {
    if (value !== 'top') {
      const before = row.dataset.status ?? '';
      setStatus(row, value);
      undo = () => setStatus(row, before);
      return;
    }
    const next = row.nextElementSibling;
    const body = row.parentElement;
    body?.prepend(row);
    undo = () => body?.insertBefore(row, next);
  };

  root.addEventListener(
    'choose',
    (event) => {
      const row = (event.target as HTMLElement).closest<HTMLElement>('tr[data-order]');
      if (row === null) return;
      const { value } = (event as CustomEvent<{ value: string }>).detail;
      apply(row, value);
      giveFocus(row);
      const message = `Order ${row.dataset.order ?? ''} ${words[value] ?? ''}`;
      toastMessages.showToast(toast, { message, actionLabel: 'Undo' });
      toast.dataset.row = row.dataset.order ?? '';
    },
    { signal },
  );
  toast.addEventListener(
    'action',
    () => {
      undo();
      giveFocus(find(root, `tr[data-order="${toast.dataset.row ?? ''}"]`));
    },
    { signal },
  );
});
