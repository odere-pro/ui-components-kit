import { bindEach, bindOnce } from './shared/bind.ts';
import { bindKbds } from './key-signs.ts';
import { stopHeldKey } from './shared/held-key.ts';

export type ItemChoice = { value: string };

const buttonOf = (root: HTMLElement, { target }: Event): HTMLButtonElement | null => {
  const button =
    target instanceof Element ? target.closest<HTMLButtonElement>('button[data-value]') : null;
  return root.contains(button) ? button : null;
};

export function bindStatusBar(root: HTMLElement): () => void {
  return bindOnce(root, () => {
    const onClick = (event: Event): void => {
      const value = buttonOf(root, event)?.dataset.value;
      if (value === undefined) return;
      root.dispatchEvent(
        new CustomEvent<ItemChoice>('chooseItem', { bubbles: true, detail: { value } }),
      );
    };
    const onKey = (event: KeyboardEvent): void => {
      if (buttonOf(root, event)) stopHeldKey(event);
    };
    const stopKeys = bindKbds(root);
    root.addEventListener('click', onClick);
    root.addEventListener('keydown', onKey);
    return () => {
      stopKeys();
      root.removeEventListener('click', onClick);
      root.removeEventListener('keydown', onKey);
    };
  });
}

export const bindStatusBars = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-status-bar]', bindStatusBar);
