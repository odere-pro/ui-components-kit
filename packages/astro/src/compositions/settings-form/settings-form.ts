import { toastMessages } from '@odere-pro/core';
import { bindExample, type Bind } from '../shared/bind-example.ts';
import { checkFields, clearMessages, hasText, isWebAddress, type Fault } from '../shared/checks.ts';
import { controlOf } from '../shared/field-message.ts';
import { find } from '../shared/find.ts';
import { isSending, showSending, submitOf } from '../shared/submit.ts';

const checks = {
  'store-name': hasText('Give the store a name.'),
  web: isWebAddress,
  'report-name': hasText('Give the report a name.'),
};

const names: Record<string, string> = {
  'store-name': 'Name',
  web: 'Web address',
  'report-name': 'Name of the report',
};

const showSummary = (root: HTMLElement, faults: Fault[]): void => {
  const summary = find(root, '[data-summary]');
  summary.hidden = faults.length === 0;
  find(summary, ':scope > p > span').textContent =
    faults.length === 1
      ? '1 field needs a change'
      : `${String(faults.length)} fields need a change`;
  for (const item of summary.querySelectorAll<HTMLElement>('[data-fault]')) {
    const fault = faults.find(({ name }) => name === item.dataset.fault);
    item.hidden = fault === undefined;
    if (fault) find(item, 'a').textContent = `${names[fault.name] ?? ''}: ${fault.text}`;
  }
  if (faults.length > 0) summary.focus();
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
        showSummary(root, faults);
        if (faults.length === 0) void send();
      },
      { signal },
    );
    find(form, '[data-summary]').addEventListener(
      'click',
      (event) => {
        const item = (event.target as HTMLElement).closest<HTMLElement>('[data-fault]');
        if (item === null) return;
        event.preventDefault();
        controlOf(root, item.dataset.fault ?? '').focus();
      },
      { signal },
    );
    find(form, 'button[data-value="reset"]').addEventListener(
      'click',
      () => {
        if (isSending(submit)) return;
        form.reset();
        clearMessages(root, checks);
        showSummary(root, []);
      },
      { signal },
    );
  });
