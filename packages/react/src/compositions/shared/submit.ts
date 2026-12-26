import { find } from './find.ts';

export type Submit = { button: HTMLButtonElement; form: HTMLFormElement };

const isOneLine = (target: EventTarget | null): boolean =>
  target instanceof HTMLInputElement && target.type !== 'checkbox';

export const submitOf = (root: ParentNode, signal: AbortSignal): Submit => {
  const form = find<HTMLFormElement>(root, 'form');
  const button = find<HTMLButtonElement>(form, 'button[data-value="submit"]');
  button.hidden = false;
  button.addEventListener('click', () => form.requestSubmit(), { signal });
  form.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'Enter' || event.isComposing || !isOneLine(event.target)) return;
      event.preventDefault();
      if (!event.repeat) form.requestSubmit();
    },
    { signal },
  );
  return { button, form };
};

export const showSending = (
  { button, form }: Submit,
  words: { sending: string; status: string } | undefined,
): void => {
  const label = find(button, '[data-part="label"]');
  button.dataset.label ??= label.textContent ?? '';
  label.textContent = words?.sending ?? button.dataset.label;
  find(form, '[data-sending]').textContent = words?.status ?? '';
  if (words) button.setAttribute('aria-disabled', 'true');
  else button.removeAttribute('aria-disabled');
};

export const isSending = ({ button }: Submit): boolean =>
  button.getAttribute('aria-disabled') === 'true';
