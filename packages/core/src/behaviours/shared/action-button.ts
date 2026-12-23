import { bindOnce } from './bind.ts';
import { stopHeldKey } from './held-key.ts';

export function bindActionButton(root: HTMLElement, action: string, parent = ':scope'): () => void {
  return bindOnce(root, () => {
    const button = root.querySelector<HTMLButtonElement>(
      `${parent} > button[data-value="${action}"]`,
    );
    if (!button) return undefined;
    const onClick = (): void => {
      root.dispatchEvent(new CustomEvent(action, { bubbles: true }));
    };
    button.addEventListener('click', onClick);
    button.addEventListener('keydown', stopHeldKey);
    button.hidden = false;
    return () => {
      button.removeEventListener('click', onClick);
      button.removeEventListener('keydown', stopHeldKey);
      button.hidden = true;
    };
  });
}
