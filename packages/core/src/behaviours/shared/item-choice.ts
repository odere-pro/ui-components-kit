import { stopHeldKey } from './held-key.ts';

export type ItemChoice = { value: string };

export function bindItemChoice(root: HTMLElement, buttons: string): () => void {
  const buttonOf = ({ target }: Event): HTMLButtonElement | null => {
    const button = target instanceof Element ? target.closest<HTMLButtonElement>(buttons) : null;
    return root.contains(button) ? button : null;
  };
  const onClick = (event: Event): void => {
    const value = buttonOf(event)?.dataset.value;
    if (value === undefined) return;
    root.dispatchEvent(
      new CustomEvent<ItemChoice>('chooseItem', { bubbles: true, detail: { value } }),
    );
  };
  const onKey = (event: KeyboardEvent): void => {
    if (buttonOf(event)) stopHeldKey(event);
  };
  root.addEventListener('click', onClick);
  root.addEventListener('keydown', onKey);
  return () => {
    root.removeEventListener('click', onClick);
    root.removeEventListener('keydown', onKey);
  };
}
