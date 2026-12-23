import { bindExample, type Bind } from '../shared/bind-example.ts';
import { checkFields, hasText } from '../shared/checks.ts';
import { controlOf } from '../shared/field-message.ts';
import { find, giveTitleFocus } from '../shared/find.ts';
import { isSending, showSending, submitOf } from '../shared/submit.ts';

export const LEAST_LENGTH = 12;

const checks = {
  store: hasText('Write the number of the store.'),
  password: hasText('Write the password.'),
};

export const signIn = (answer: () => Promise<void>): Bind =>
  bindExample('sign-in', (root, signal) => {
    const submit = submitOf(root, signal);
    const { form } = submit;
    const error = find(root, '[data-error]');
    const password = controlOf(root, 'password');

    const show = (step: 'form' | 'done'): void => {
      for (const card of root.querySelectorAll<HTMLElement>('[data-step]'))
        card.hidden = card.dataset.step !== step;
      giveTitleFocus(find(root, `[data-step="${step}"] h2`));
    };

    const send = async (): Promise<void> => {
      showSending(submit, { sending: 'Signing in', status: 'The app checks the password' });
      await answer();
      if (signal.aborted) return;
      showSending(submit, undefined);
      const known = password.value.length >= LEAST_LENGTH;
      password.value = '';
      error.hidden = known;
      if (known) show('done');
      else password.focus();
    };

    form.addEventListener(
      'submit',
      (event) => {
        event.preventDefault();
        if (isSending(submit)) return;
        error.hidden = true;
        const [fault] = checkFields(root, checks);
        if (fault) fault.control.focus();
        else void send();
      },
      { signal },
    );
    find(root, 'button[data-value="sign-out"]').addEventListener(
      'click',
      () => {
        form.reset();
        show('form');
      },
      { signal },
    );
  });
