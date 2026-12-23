import { toastMessages } from '@odere-pro/core';
import { bindExample } from '../shared/bind-example.ts';
import { checkFields, clearMessages, hasText, isWebAddress } from '../shared/checks.ts';
import { controlOf } from '../shared/field-message.ts';
import { find } from '../shared/find.ts';

const checks = {
  street: hasText('Write the street and the number.'),
  hours: hasText('Write the hours, such as 10:00 to 19:00.'),
  web: isWebAddress,
};

export const bindEditInADialog = bindExample('edit-in-a-dialog', (root, signal) => {
  const dialog = find(root, 'dialog');
  const saved = new Map<string, string>();
  const names = Object.keys(checks);
  const keep = (): void => names.forEach((name) => saved.set(name, controlOf(root, name).value));
  keep();

  dialog.addEventListener(
    'confirm',
    (event) => {
      const [fault] = checkFields(root, checks);
      if (fault) {
        event.preventDefault();
        fault.control.focus();
        return;
      }
      keep();
      for (const [name, value] of saved) find(root, `[data-fact="${name}"]`).textContent = value;
      toastMessages.showToast(find(root, '[data-ui-toast]'), { message: 'The store is saved' });
    },
    { signal },
  );
  dialog.addEventListener(
    'dismiss',
    () => {
      clearMessages(root, checks);
      for (const [name, value] of saved) controlOf(root, name).value = value;
    },
    { signal },
  );
});
