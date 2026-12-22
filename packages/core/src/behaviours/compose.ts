import type { composerEvents } from '../contracts/components/Composer.ts';
import { bindEach, bindOnce } from './shared/bind.ts';
import { stopHeldKey } from './shared/held-key.ts';

type ComposerAction = (typeof composerEvents)[number];

const fieldOf = (root: HTMLElement): HTMLTextAreaElement | null => root.querySelector('textarea');

const composes = (event: KeyboardEvent): boolean => event.isComposing || event.keyCode === 229;

const showButtons = (root: HTMLElement): void => {
  const bound = root.dataset.uiBound !== undefined;
  const working = root.dataset.working !== undefined;
  for (const button of root.querySelectorAll<HTMLButtonElement>('button[data-value]'))
    button.hidden = !bound || (button.dataset.value === 'stop' && !working);
};

const fit = (field: HTMLTextAreaElement): void => {
  field.style.blockSize = 'auto';
  field.style.blockSize = `${field.scrollHeight}px`;
};

export function setWorking(root: HTMLElement, text: string | undefined): void {
  const words = root.querySelector<HTMLElement>('[data-ui-working] > span');
  if (words && words.textContent !== (text ?? '')) {
    const next = words.cloneNode(false);
    next.textContent = text ?? '';
    words.replaceWith(next);
  }
  if (text === undefined) delete root.dataset.working;
  else root.dataset.working = '';
  const stop = root.querySelector<HTMLElement>('button[data-value="stop"]');
  if (text === undefined && stop && stop === root.ownerDocument.activeElement)
    fieldOf(root)?.focus();
  showButtons(root);
}

const bindField = (root: HTMLElement, field: HTMLTextAreaElement): (() => void) => {
  const tell = (action: ComposerAction, detail?: { text: string }): boolean =>
    root.dispatchEvent(new CustomEvent(action, { bubbles: true, cancelable: true, detail }));
  const send = (): void => {
    const text = field.value;
    field.focus();
    if (text.trim() === '' || !tell('send', { text })) return;
    field.value = '';
    fit(field);
  };
  const onKey = (event: KeyboardEvent): void => {
    if (event.target !== field) return stopHeldKey(event);
    if (event.key !== 'Enter' || event.shiftKey || composes(event)) return;
    event.preventDefault();
    if (!event.repeat) send();
  };
  const onClick = (event: Event): void => {
    const action = (event.target as Element).closest<HTMLElement>('button[data-value]')?.dataset
      .value;
    if (action === 'send') send();
    if (action === 'stop' || action === 'attach') tell(action);
  };
  const onSubmit = (event: Event): void => event.preventDefault();
  const onInput = (): void => fit(field);
  let width = field.clientWidth;
  const resized = new ResizeObserver(() => {
    if (field.clientWidth === width) return;
    width = field.clientWidth;
    fit(field);
  });
  root.addEventListener('keydown', onKey);
  root.addEventListener('click', onClick);
  root.addEventListener('submit', onSubmit);
  field.addEventListener('input', onInput);
  resized.observe(field);
  if (field.value !== '') fit(field);
  return () => {
    resized.disconnect();
    root.removeEventListener('keydown', onKey);
    root.removeEventListener('click', onClick);
    root.removeEventListener('submit', onSubmit);
    field.removeEventListener('input', onInput);
  };
};

export function bindComposer(root: HTMLElement): () => void {
  const stop = bindOnce(root, () => {
    const field = fieldOf(root);
    return field ? bindField(root, field) : undefined;
  });
  showButtons(root);
  return () => {
    stop();
    showButtons(root);
  };
}

export const bindComposers = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-composer]', bindComposer);
