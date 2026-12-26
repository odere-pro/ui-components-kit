import { find } from '../../compositions/shared/find.ts';
import { isSending, showSending, submitOf } from '../../compositions/shared/submit.ts';

export const bindNote = (
  root: HTMLElement,
  signal: AbortSignal,
  answer: () => Promise<void>,
): void => {
  const submit = submitOf(root, signal);
  const note = find<HTMLTextAreaElement>(submit.form, 'textarea');
  const status = find(submit.form, '[data-sending]');

  const save = async (): Promise<void> => {
    const text = note.value;
    showSending(submit, { sending: 'Saving', status: 'The app saves the note' });
    await answer();
    if (signal.aborted) return;
    showSending(submit, undefined);
    if (note.value !== text) status.textContent = 'Your last change is not saved yet';
    else status.textContent = text.trim() === '' ? 'The order has no note' : 'The note is saved';
  };

  note.addEventListener(
    'input',
    () => {
      if (!isSending(submit)) status.textContent = '';
    },
    { signal },
  );
  submit.form.addEventListener(
    'submit',
    (event) => {
      event.preventDefault();
      if (!isSending(submit)) void save();
    },
    { signal },
  );
};
