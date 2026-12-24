import { toastMessages } from '@odere-pro/core';
import { bindExample, type Bind } from '../../compositions/shared/bind-example.ts';
import { controlOf } from '../../compositions/shared/field-message.ts';
import { find, giveTitleFocus } from '../../compositions/shared/find.ts';
import { hrefOf } from '../shared/app.ts';

const answers: Record<string, string> = {
  move: '12 boxes are on the way from Malmö',
  later: 'The agent asks again tomorrow',
};

export const overview = (answer: () => Promise<void>): Bind =>
  bindExample('overview', (root, signal) => {
    const toast = find(root, '[data-ui-toast]');
    const numbers = find(root, '[data-numbers]');
    const period = controlOf(root, 'period');
    const card = find(numbers, '.ui-card');

    const showPeriod = (): void => {
      for (const view of numbers.querySelectorAll<HTMLElement>('[data-period]'))
        view.hidden = view.dataset.period !== period.value;
    };

    const readAgain = async (note: HTMLElement): Promise<void> => {
      const retry = find<HTMLButtonElement>(note, 'button');
      retry.disabled = true;
      await answer();
      if (signal.aborted) return;
      note.hidden = true;
      numbers.hidden = false;
      find(root, '.ui-page-title .ui-lead').textContent =
        '3 orders are late. An agent found the reason.';
      giveTitleFocus(find(root, 'h1'));
    };

    showPeriod();
    period.addEventListener('change', showPeriod, { signal });
    root.addEventListener(
      'start',
      () => find(root, `a[href="${hrefOf('new-delivery')}"]`).click(),
      { signal },
    );
    root.addEventListener(
      'retry',
      (event) => void readAgain((event.target as HTMLElement).closest('.ui-error-note') ?? numbers),
      { signal },
    );
    card.addEventListener(
      'click',
      (event) => {
        const { value } =
          (event.target as HTMLElement).closest<HTMLElement>('button[data-value]')?.dataset ?? {};
        if (value === undefined) return;
        card.hidden = true;
        giveTitleFocus(find(root, '#late :is(h2, h3)'));
        toastMessages.showToast(toast, { message: answers[value] ?? '', actionLabel: 'Undo' });
      },
      { signal },
    );
    toast.addEventListener(
      'action',
      () => {
        card.hidden = false;
        find(card, 'button').focus();
      },
      { signal },
    );
  });
