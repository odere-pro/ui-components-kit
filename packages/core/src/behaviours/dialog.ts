import { bindEach, bindOnce } from './shared/bind.ts';
import { firstField } from './shared/controls.ts';
import { giveFocus, stopHeldKey } from './shared/held-key.ts';

const NOT_ONE_LINE = new Set([
  'button',
  'checkbox',
  'color',
  'file',
  'image',
  'radio',
  'range',
  'reset',
  'submit',
]);

const openers = new WeakMap<HTMLDialogElement, HTMLElement>();
let shown: HTMLDialogElement | undefined;

const buttonOf = (root: HTMLElement, value: string): HTMLButtonElement | null =>
  root.querySelector(
    `:scope > [data-part="actions"] > button[data-value="${value}"], :scope > button[data-value="${value}"]`,
  );

const firstFocus = (root: HTMLDialogElement): HTMLElement | null => {
  if (root.dataset.destructive !== undefined) return buttonOf(root, 'dismiss');
  return firstField(root) ?? buttonOf(root, 'confirm') ?? buttonOf(root, 'dismiss');
};

export function openDialog(root: HTMLDialogElement, opener?: HTMLElement): void {
  if (shown?.open && shown.isConnected) return;
  const from = opener ?? root.ownerDocument.activeElement;
  if (from instanceof HTMLElement) openers.set(root, from);
  root.showModal();
  shown = root;
  root.scrollTop = 0;
  firstFocus(root)?.focus();
}

const returnFocus = (root: HTMLDialogElement): void => {
  const opener = openers.get(root);
  openers.delete(root);
  if (opener?.isConnected) giveFocus(opener);
};

export function closeDialog(root: HTMLDialogElement): void {
  if (!root.open) return;
  if (shown === root) shown = undefined;
  root.close();
  returnFocus(root);
}

export const setOpen = (root: HTMLDialogElement, isOpen: boolean): void => {
  if (isOpen) openDialog(root);
  else closeDialog(root);
};

const send = (root: HTMLDialogElement, type: 'confirm' | 'dismiss'): boolean =>
  root.dispatchEvent(new CustomEvent(type, { bubbles: true, cancelable: type === 'confirm' }));

const isOneLine = (target: EventTarget | null): boolean =>
  target instanceof HTMLInputElement && !NOT_ONE_LINE.has(target.type);

const isInPopover = (root: HTMLElement, target: EventTarget | null): boolean => {
  const layer = target instanceof Element ? target.closest('[popover]') : null;
  return layer !== null && root.contains(layer);
};

export function bindDialog(root: HTMLDialogElement): () => void {
  return bindOnce(root, () => {
    const main = buttonOf(root, 'confirm');
    const cancel = buttonOf(root, 'dismiss');
    if (!cancel) return undefined;
    const controls = [
      ...root.ownerDocument.querySelectorAll<HTMLElement>('[data-ui-dialog-open]'),
    ].filter((control) => control.dataset.uiDialogOpen === root.id);
    const confirm = (): void => {
      if (send(root, 'confirm')) closeDialog(root);
    };
    const dismiss = (): void => {
      send(root, 'dismiss');
      closeDialog(root);
    };
    const onOpen = (event: Event): void => openDialog(root, event.currentTarget as HTMLElement);
    const onCancel = (event: Event): void => {
      if (event.target !== root) return;
      event.preventDefault();
      dismiss();
    };
    const onClose = (event: Event): void => {
      if (event.target !== root || root.open || shown !== root) return;
      shown = undefined;
      send(root, 'dismiss');
      returnFocus(root);
    };
    const onKey = (event: KeyboardEvent): void => {
      if (event.target instanceof HTMLButtonElement) stopHeldKey(event);
      if (!main || event.key !== 'Enter' || event.defaultPrevented || event.isComposing) return;
      if (!isOneLine(event.target) || isInPopover(root, event.target)) return;
      event.preventDefault();
      if (!event.repeat) confirm();
    };
    main?.addEventListener('click', confirm);
    cancel.addEventListener('click', dismiss);
    root.addEventListener('cancel', onCancel);
    root.addEventListener('close', onClose);
    root.addEventListener('keydown', onKey);
    for (const control of controls) {
      control.addEventListener('click', onOpen);
      control.hidden = false;
    }
    if (root.dataset.uiOpen !== undefined) openDialog(root);
    return () => {
      main?.removeEventListener('click', confirm);
      cancel.removeEventListener('click', dismiss);
      root.removeEventListener('cancel', onCancel);
      root.removeEventListener('close', onClose);
      root.removeEventListener('keydown', onKey);
      for (const control of controls) {
        control.removeEventListener('click', onOpen);
        control.hidden = true;
      }
      if (shown === root) closeDialog(root);
    };
  });
}

export const bindDialogs = (scope: ParentNode): (() => void) =>
  bindEach<HTMLDialogElement>(scope, 'dialog[data-ui-dialog]', bindDialog);
