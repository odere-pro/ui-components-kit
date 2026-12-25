import { toastMessages } from '@odere-pro/ui-components-kit-core';
import { bindExample, type Bind } from '../../compositions/shared/bind-example.ts';
import { find, giveTitleFocus } from '../../compositions/shared/find.ts';
import { isSending, showSending, submitOf } from '../../compositions/shared/submit.ts';
import { agentOf } from './agent.ts';
import { faultsOf, spaceIn, type Fault } from './checks.ts';
import { checked } from './data.ts';
import { giveFocus, packingListOf, placeOf, setFault, valuesOf } from './fields.ts';

type Answer = () => Promise<void>;

const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const dayText = (day: string): string =>
  day === '' ? '' : `${weekdays[new Date(`${day}T00:00Z`).getUTCDay()] ?? ''} ${day}`;

const showPlan = (root: HTMLElement): void => {
  const values = valuesOf(root);
  const [boxes = ''] = values.boxes;
  const texts: Record<string, string> = {
    from: values.from[0] ?? '',
    to: values.to[0] ?? '',
    day: dayText(values.day[0] ?? ''),
    boxes: boxes === '' ? '' : `${boxes} of ${String(spaceIn(values))} that fit`,
  };
  for (const [name, text] of Object.entries(texts)) {
    const cell = find(root, `[data-plan="${name}"]`);
    cell.textContent = text || 'Not set';
    cell.toggleAttribute('data-empty', text === '');
  }
};

const showFaults = (root: HTMLElement, faults: Fault[]): void => {
  for (const name of checked as Fault['name'][])
    setFault(root, name, faults.find((fault) => fault.name === name)?.text);
  const summary = find(root, '[data-summary]');
  summary.hidden = faults.length === 0;
  find(summary, ':scope > p > span').textContent =
    faults.length === 1
      ? '1 field needs a change'
      : `${String(faults.length)} fields need a change`;
  for (const item of summary.querySelectorAll<HTMLElement>('[data-fault]')) {
    const fault = faults.find(({ name }) => name === item.dataset.fault);
    item.hidden = fault === undefined;
    if (fault) find(item, 'a').textContent = fault.text;
  }
  if (faults.length > 0) summary.focus();
};

export const newDelivery = ({ agent: thinks, server }: { agent: Answer; server: Answer }): Bind =>
  bindExample('new-delivery', (root, signal) => {
    const submit = submitOf(root, signal);
    const { button, form } = submit;
    const parts = root.querySelectorAll<HTMLElement>('[data-agent], .new-delivery-fields');
    const listen = (target: HTMLElement, type: string, run: (event: Event) => void): void =>
      target.addEventListener(type, run, { signal });

    const agent = agentOf(root, signal, thinks, (works) => {
      if (works) button.setAttribute('aria-disabled', 'true');
      else button.removeAttribute('aria-disabled');
    });

    const send = async (): Promise<void> => {
      const { from, to, day, time } = valuesOf(root);
      button.focus();
      for (const part of parts) part.inert = true;
      showSending(submit, { sending: 'Planning', status: 'The app plans the delivery' });
      await server();
      if (signal.aborted) return;
      showSending(submit, undefined);
      for (const part of parts) part.inert = false;
      form.reset();
      agent.keep();
      showPlan(root);
      giveTitleFocus(find(root, 'h1'));
      toastMessages.showToast(find(root, '[data-ui-toast]'), {
        message: `The van leaves ${from[0] ?? ''} for ${to[0] ?? ''} on ${day[0] ?? ''} at ${time[0] ?? ''}`,
      });
    };

    listen(form, 'submit', (event) => {
      event.preventDefault();
      if (isSending(submit)) return;
      const faults = faultsOf(valuesOf(root), packingListOf(root));
      showFaults(root, faults);
      if (faults.length === 0) void send();
    });
    listen(placeOf(root, 'item'), 'keydown', (event) => {
      if (event.defaultPrevented) event.stopPropagation();
    });
    listen(form, 'input', ({ target }) => {
      const field = (target as HTMLElement).closest<HTMLElement>('[data-field]')?.dataset.field;
      if (field !== undefined) agent.keepOwn(field);
      showPlan(root);
    });
    listen(find(form, '[data-summary]'), 'click', (event) => {
      const item = (event.target as HTMLElement).closest<HTMLElement>('[data-fault]');
      if (item === null) return;
      event.preventDefault();
      giveFocus(root, item.dataset.fault ?? '');
    });
    listen(find(form, '[data-agent]'), 'click', ({ target }) => {
      const { value } =
        (target as HTMLElement).closest<HTMLElement>('button[data-value]')?.dataset ?? {};
      if (value === 'fill') {
        showFaults(root, []);
        void agent.start();
      }
      if (value === 'stop') agent.stop();
      if (value === 'put-back') agent.putBack();
    });
    showPlan(root);
  });
