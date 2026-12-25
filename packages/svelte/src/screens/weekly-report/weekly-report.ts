import { toastMessages } from '@odere-pro/ui-components-kit-core';
import { bindExample, type Bind } from '../../compositions/shared/bind-example.ts';
import { find, giveTitleFocus } from '../../compositions/shared/find.ts';

export const weeklyReport = (print: () => void): Bind =>
  bindExample('weekly-report', (root, signal) => {
    const toast = find(root, '[data-ui-toast]');
    const draft = root.querySelector<HTMLElement>('[data-draft]');
    const approval = find(root, '[data-approval]');
    const waits = approval.textContent ?? '';

    find(root, 'button[data-value="print"]').addEventListener('click', print, { signal });
    if (draft === null) return;
    const approve = find(draft, 'button[data-value="approve"]');

    const show = (isApproved: boolean): void => {
      draft.hidden = isApproved;
      approval.textContent = isApproved ? (approval.dataset.approval ?? '') : waits;
    };

    approve.addEventListener(
      'click',
      () => {
        show(true);
        giveTitleFocus(find(root, 'h1'));
        toastMessages.showToast(toast, {
          message: 'The stores get the report now',
          actionLabel: 'Undo',
        });
      },
      { signal },
    );
    toast.addEventListener(
      'action',
      () => {
        show(false);
        approve.focus();
      },
      { signal },
    );
  });
