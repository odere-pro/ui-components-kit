import { bindEach, bindOnce } from './shared/bind.ts';
import { bindPanel } from './shared/panel.ts';

export const keyboard = [
  { key: 'Enter, Space', does: 'Opens the panel, or closes it when it is open' },
  { key: 'Tab, Shift+Tab', does: 'Moves through the controls of the panel in their order' },
  { key: 'Escape', does: 'Closes the panel and goes back to the button' },
];

const closers = new WeakMap<HTMLElement, () => void>();

export function closePopover(root: HTMLElement): void {
  closers.get(root)?.();
}

export function bindPopover(root: HTMLElement): () => void {
  return bindOnce(root, () => {
    const trigger = root.querySelector<HTMLButtonElement>(':scope > button');
    const panel = root.querySelector<HTMLElement>(':scope > [data-part="panel"]');
    if (!trigger || !panel) return undefined;
    const { back, stop } = bindPanel({ root, trigger, panel });
    closers.set(root, back);
    trigger.hidden = false;
    return () => {
      stop();
      closers.delete(root);
      trigger.hidden = true;
    };
  });
}

export const bindPopovers = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-popover]', bindPopover);
