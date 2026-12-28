import { toastMessages } from '@odere-pro/ui-components-kit-core';
import { bindExample, type Bind } from '../shared/bind-example.ts';
import {
  checkFields,
  clearMessages,
  hasText,
  isWebAddress,
  showSummary,
} from '../shared/checks.ts';
import { find } from '../shared/find.ts';
import { isSending, showSending, submitOf } from '../shared/submit.ts';

const checks = {
  'store-name': hasText('Give the store a name.'),
  web: isWebAddress,
  'report-name': hasText('Give the report a name.'),
};

const labels = {
  'store-name': 'Name',
  web: 'Web address',
  'report-name': 'Name of the report',
};

const keeperOf = (control: Element): (() => void) => {
  if (control instanceof HTMLInputElement) {
    const { checked, defaultValue, type, value } = control;
    return () => {
      control.defaultValue = type === 'checkbox' ? defaultValue : value;
      control.defaultChecked = checked;
    };
  }
  if (!(control instanceof HTMLSelectElement)) return () => undefined;
  const { value } = control;
  return () => {
    for (const option of control.options) option.defaultSelected = option.value === value;
  };
};

export const settingsForm = (answer: () => Promise<void>): Bind =>
  bindExample('settings-form', (root, signal) => {
    const submit = submitOf(root, signal);
    const { form } = submit;

    const send = async (): Promise<void> => {
      const keepers = [...form.elements].map(keeperOf);
      showSending(submit, { sending: 'Saving', status: 'The app saves the settings' });
      await answer();
      if (signal.aborted) return;
      showSending(submit, undefined);
      keepers.forEach((keep) => keep());
      toastMessages.showToast(find(root, '[data-ui-toast]'), {
        message: 'The settings are saved',
      });
    };

    form.addEventListener(
      'submit',
      (event) => {
        event.preventDefault();
        if (isSending(submit)) return;
        const faults = checkFields(root, checks);
        showSummary(root, faults, labels);
        if (faults.length === 0) void send();
      },
      { signal },
    );
    find(form, 'button[data-value="reset"]').addEventListener(
      'click',
      () => {
        if (isSending(submit)) return;
        form.reset();
        clearMessages(root, checks);
        showSummary(root, [], labels);
      },
      { signal },
    );
  });
