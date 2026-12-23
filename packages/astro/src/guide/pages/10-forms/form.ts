import { errorRetry } from '@odere-pro/core';
import { faultTexts, type FormState } from './form-data.ts';

export type Answer = () => Promise<void>;

type Name = keyof typeof faultTexts;

const names = Object.keys(faultTexts) as Name[];

const one = <T extends HTMLElement>(scope: ParentNode, selector: string): T => {
  const found = scope.querySelector<T>(selector);
  if (found === null) throw new Error(`GuideForm: no ${selector}`);
  return found;
};

const answerSoon: Answer = () =>
  new Promise((done) => {
    setTimeout(done, 1500);
  });

const isCorrect = (name: Name, value: string): boolean =>
  name === 'email' ? /^\S+@\S+\.\S+$/.test(value.trim()) : value.trim() !== '';

export const setMessage = (root: ParentNode, name: string, shown: boolean): void => {
  const control = one<HTMLInputElement>(root, `form [name="${name}"]`);
  const field = control.closest('.ui-field');
  const help = field?.querySelector('[data-part="help"]');
  if (!field || !help) return;
  field.querySelector('[data-part="message"]')?.remove();
  control.setAttribute('aria-describedby', help.id);
  control.removeAttribute('aria-invalid');
  if (!shown) return;
  const template = one<HTMLTemplateElement>(root, `template[data-message="${name}"]`);
  const message = one(template.content, '[data-part="message"]').cloneNode(true) as HTMLElement;
  help.before(message);
  control.setAttribute('aria-invalid', 'true');
  control.setAttribute('aria-describedby', `${message.id} ${help.id}`);
};

export const bindForm = (root: HTMLElement, answer: Answer = answerSoon): (() => void) => {
  const form = one<HTMLFormElement>(root, 'form');
  const button = one<HTMLButtonElement>(form, 'button[data-value="submit"]');
  const label = one(button, '[data-part="label"]');
  const test = one(root, '[data-form-test]');
  const refuse = one<HTMLInputElement>(test, 'input');
  const note = one(root, '[data-form-error]');
  const sent = one(root, '[data-form-sent]');
  const status = one(root, '[data-form-status]');
  const buttonText = label.textContent;
  let state: FormState = 'ready';
  let bound = true;

  const show = (next: FormState): void => {
    state = next;
    const sending = state === 'sending';
    for (const part of root.querySelectorAll<HTMLElement>('[data-form-state]'))
      part.hidden = part.dataset.formState !== state;
    form.hidden = state === 'sent';
    sent.hidden = state !== 'sent';
    note.hidden = state !== 'not-sent';
    label.textContent = sending ? 'Sending' : buttonText;
    status.textContent = sending ? 'This takes a moment.' : '';
    if (sending) button.setAttribute('aria-disabled', 'true');
    else button.removeAttribute('aria-disabled');
  };

  const check = (name: Name): boolean => {
    const correct = isCorrect(name, one<HTMLInputElement>(form, `[name="${name}"]`).value);
    setMessage(root, name, !correct);
    return correct;
  };

  const send = async (): Promise<void> => {
    if (state === 'sending') return;
    const faults = names.filter((name) => !check(name));
    if (faults.length > 0) {
      show('invalid');
      one(form, '[aria-invalid="true"]').focus();
      return;
    }
    show('sending');
    await answer();
    if (!bound) return;
    const refused = refuse.checked;
    const hadFocus = root.contains(root.ownerDocument.activeElement);
    show(refused ? 'not-sent' : 'sent');
    if (!refused && hadFocus) sent.focus();
  };

  const onSubmit = (event: Event): void => {
    event.preventDefault();
    void send();
  };
  const onKey = (event: KeyboardEvent): void => {
    const { target } = event;
    if (event.key !== 'Enter' || event.isComposing || !(target instanceof HTMLInputElement)) return;
    event.preventDefault();
    if (target.type !== 'checkbox' && !event.repeat) form.requestSubmit();
  };
  const onInput = (event: Event): void => {
    const control = event.target as HTMLInputElement;
    if (control.getAttribute('aria-invalid') !== 'true') return;
    if (!names.some((name) => name === control.name && check(name))) return;
    if (form.querySelector('[aria-invalid="true"]') === null && state === 'invalid') show('ready');
  };
  const onRetry = (): void => {
    button.focus();
    void send();
  };
  const onClick = (event: Event): void => {
    const pressed = (event.target as Element).closest<HTMLElement>('button[data-value]');
    if (pressed === button) form.requestSubmit();
    if (pressed?.dataset.value !== 'again') return;
    form.reset();
    show('ready');
    one(form, '[name="report"]').focus();
  };

  const events = [
    [form, 'submit', onSubmit],
    [form, 'keydown', onKey],
    [form, 'input', onInput],
    [root, 'retry', onRetry],
    [root, 'click', onClick],
  ] as const;
  events.forEach(([target, name, handle]) =>
    target.addEventListener(name, handle as EventListener),
  );
  const stopNotes = errorRetry.bindErrorNotes(root);
  button.hidden = false;
  test.hidden = false;
  show('ready');
  return () => {
    bound = false;
    stopNotes();
    events.forEach(([target, name, handle]) =>
      target.removeEventListener(name, handle as EventListener),
    );
  };
};
