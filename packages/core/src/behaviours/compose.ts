import type { composerEvents } from '../contracts/components/Composer.ts';
import { setWorking as turnAura, writeWords } from './aura.ts';
import { bindEach, bindOnce } from './shared/bind.ts';
import { stopHeldKey } from './shared/held-key.ts';

type ComposerAction = (typeof composerEvents)[number];

const fieldOf = (root: HTMLElement): HTMLTextAreaElement | null => root.querySelector('textarea');

const composes = (event: KeyboardEvent): boolean => event.isComposing || event.keyCode === 229;

const ownButtons = (root: HTMLElement): HTMLButtonElement[] =>
  [...root.querySelectorAll<HTMLButtonElement>('button[data-value]')].filter(
    (button) => button.closest('[data-part="buttons"]') === null,
  );

const showButtons = (root: HTMLElement): void => {
  const bound = root.dataset.uiBound !== undefined;
  const working = root.dataset.working !== undefined;
  for (const button of ownButtons(root))
    button.hidden = !bound || (button.dataset.value === 'stop' && !working);
};

const fit = (field: HTMLTextAreaElement): void => {
  field.style.blockSize = 'auto';
  field.style.blockSize = `${field.scrollHeight}px`;
};

const goesOver = (field: HTMLTextAreaElement, event: InputEvent): boolean => {
  if (field.maxLength < 0 || event.isComposing || event.data === null) return false;
  const kept = field.value.length - (field.selectionEnd - field.selectionStart);
  return kept + event.data.length > field.maxLength;
};

const tellLimit = (root: HTMLElement, field: HTMLTextAreaElement, stopped = false): void => {
  const line = root.querySelector<HTMLElement>(':scope > [data-part="limit"]');
  if (!line) return;
  const text = stopped || field.value.length >= field.maxLength ? (line.dataset.text ?? '') : '';
  if (line.textContent !== text) line.textContent = text;
};

export function setWorking(root: HTMLElement, text: string | undefined): void {
  turnAura(root, text);
  if (text === undefined) writeWords(root, '');
  const stop = ownButtons(root).find((button) => button.dataset.value === 'stop');
  if (text === undefined && stop && stop === root.ownerDocument.activeElement)
    fieldOf(root)?.focus();
  showButtons(root);
}

const bindField = (root: HTMLElement, field: HTMLTextAreaElement): (() => void) => {
  const tell = (action: ComposerAction, detail?: { text: string }): boolean =>
    root.dispatchEvent(new CustomEvent(action, { bubbles: true, cancelable: true, detail }));
  let stopped = false;
  const send = (): void => {
    const text = field.value;
    field.focus();
    if (text.trim() === '' || !tell('send', { text })) return;
    field.value = '';
    stopped = false;
    onInput();
  };
  const onKey = (event: KeyboardEvent): void => {
    if (event.target !== field) return stopHeldKey(event);
    if (event.key !== 'Enter' || event.shiftKey || composes(event)) return;
    event.preventDefault();
    if (!event.repeat) send();
  };
  const onClick = (event: Event): void => {
    const action = ownButtons(root).find((button) => button.contains(event.target as Node))?.dataset
      .value;
    if (action === 'send') send();
    if (action === 'stop' || action === 'attach') tell(action);
  };
  const onSubmit = (event: Event): void => event.preventDefault();
  const onBeforeInput = (event: InputEvent): void => {
    stopped = goesOver(field, event);
    tellLimit(root, field, stopped);
  };
  const onInput = (): void => {
    fit(field);
    tellLimit(root, field, stopped);
    stopped = false;
  };
  let width = field.clientWidth;
  const resized = new ResizeObserver(() => {
    if (field.clientWidth === width) return;
    width = field.clientWidth;
    fit(field);
  });
  const { fonts } = root.ownerDocument as Partial<Pick<Document, 'fonts'>>;
  const onFonts = (): void => {
    if (field.value !== '') fit(field);
  };
  fonts?.addEventListener('loadingdone', onFonts);
  root.addEventListener('keydown', onKey);
  root.addEventListener('click', onClick);
  root.addEventListener('submit', onSubmit);
  field.addEventListener('beforeinput', onBeforeInput);
  field.addEventListener('input', onInput);
  resized.observe(field);
  onFonts();
  tellLimit(root, field);
  return () => {
    resized.disconnect();
    fonts?.removeEventListener('loadingdone', onFonts);
    root.removeEventListener('keydown', onKey);
    root.removeEventListener('click', onClick);
    root.removeEventListener('submit', onSubmit);
    field.removeEventListener('beforeinput', onBeforeInput);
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
