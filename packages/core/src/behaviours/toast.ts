import { bindEach, bindOnce } from './shared/bind.ts';
import { giveFocus, stopHeldKey } from './shared/held-key.ts';
import { dropMessage, say } from './shared/status.ts';

export type ToastMessage = { message: string; actionLabel?: string };

type Parts = { text: HTMLElement; action: HTMLButtonElement; close: HTMLButtonElement };

const partsOf = (root: HTMLElement): Parts | undefined => {
  const text = root.querySelector<HTMLElement>(':scope > [role="status"]');
  const action = root.querySelector<HTMLButtonElement>('button[data-value="action"]');
  const close = root.querySelector<HTMLButtonElement>('button[data-value="dismiss"]');
  return text && action && close ? { text, action, close } : undefined;
};

const before = new WeakMap<HTMLElement, HTMLElement>();
const kept = new WeakMap<HTMLElement, { scroll: string; body: string }>();

const releaseSpace = (root: HTMLElement): void => {
  const own = kept.get(root);
  if (!own) return;
  kept.delete(root);
  const page = root.ownerDocument;
  page.documentElement.style.scrollPaddingBottom = own.scroll;
  page.body.style.paddingBottom = own.body;
};

const keepSpace = (root: HTMLElement): void => {
  releaseSpace(root);
  const { documentElement: top, body } = root.ownerDocument;
  if (getComputedStyle(root).position !== 'fixed') return;
  kept.set(root, { scroll: top.style.scrollPaddingBottom, body: body.style.paddingBottom });
  const edge = Number.parseFloat(getComputedStyle(root).bottom) || 0;
  const space = root.offsetHeight + edge * 2;
  const own = Number.parseFloat(getComputedStyle(body).paddingBottom) || 0;
  top.style.scrollPaddingBottom = `${String(space)}px`;
  body.style.paddingBottom = `${String(own + space)}px`;
};

const uncoverFocus = (root: HTMLElement): void => {
  const focused = root.ownerDocument.activeElement;
  if (!focused || focused === root.ownerDocument.body || root.contains(focused)) return;
  const card = root.getBoundingClientRect();
  const box = focused.getBoundingClientRect();
  const apart =
    box.bottom <= card.top ||
    box.top >= card.bottom ||
    box.right <= card.left ||
    box.left >= card.right;
  if (!apart) focused.scrollIntoView({ block: 'nearest' });
};

export function showToast(root: HTMLElement, { message, actionLabel }: ToastMessage): void {
  const parts = partsOf(root);
  if (!parts || message.trim() === '') return;
  const { text, action, close } = parts;
  const label = action.querySelector<HTMLElement>('[data-ui-toast-label]');
  if (label) label.textContent = actionLabel ?? '';
  const onAction = root.ownerDocument.activeElement === action;
  close.hidden = false;
  action.hidden = actionLabel === undefined || actionLabel.trim() === '';
  if (onAction && action.hidden) close.focus();
  root.dataset.open = '';
  text.textContent = message;
  keepSpace(root);
  uncoverFocus(root);
  say(text, message);
}

export function closeToast(root: HTMLElement): void {
  const parts = partsOf(root);
  if (!parts) return;
  const { text, action, close } = parts;
  const inside = root.contains(root.ownerDocument.activeElement);
  dropMessage(text);
  text.textContent = '';
  action.hidden = true;
  close.hidden = true;
  delete root.dataset.open;
  releaseSpace(root);
  const last = before.get(root);
  before.delete(root);
  if (inside && last?.isConnected) giveFocus(last);
}

export function bindToast(root: HTMLElement): () => void {
  return bindOnce(root, () => {
    const parts = partsOf(root);
    if (!parts) return undefined;
    const { text, action, close } = parts;
    const view = root.ownerDocument.defaultView;
    const onFocus = ({ relatedTarget }: FocusEvent): void => {
      if (relatedTarget instanceof HTMLElement && !root.contains(relatedTarget))
        before.set(root, relatedTarget);
    };
    const finish = (type: 'action' | 'dismiss'): void => {
      closeToast(root);
      root.dispatchEvent(new CustomEvent(type, { bubbles: true }));
    };
    const onAction = (): void => finish('action');
    const onClose = (): void => finish('dismiss');
    const onResize = (): void => {
      if (root.dataset.open !== undefined) keepSpace(root);
    };
    const onPrint = (): void => releaseSpace(root);
    root.addEventListener('focusin', onFocus);
    root.addEventListener('keydown', stopHeldKey);
    action.addEventListener('click', onAction);
    close.addEventListener('click', onClose);
    view?.addEventListener('resize', onResize);
    view?.addEventListener('beforeprint', onPrint);
    view?.addEventListener('afterprint', onResize);
    const message = text.textContent?.trim() ?? '';
    if (message !== '') {
      const actionLabel = action.textContent?.trim();
      showToast(root, actionLabel ? { message, actionLabel } : { message });
    }
    return () => {
      closeToast(root);
      root.removeEventListener('focusin', onFocus);
      root.removeEventListener('keydown', stopHeldKey);
      action.removeEventListener('click', onAction);
      close.removeEventListener('click', onClose);
      view?.removeEventListener('resize', onResize);
      view?.removeEventListener('beforeprint', onPrint);
      view?.removeEventListener('afterprint', onResize);
    };
  });
}

export const bindToasts = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-toast]', bindToast);
