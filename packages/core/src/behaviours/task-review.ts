import { bindEach, bindOnce } from './shared/bind.ts';
import { stopHeldKey } from './shared/held-key.ts';

export function bindTaskCard(root: HTMLElement): () => void {
  return bindOnce(root, () => {
    const button = root.querySelector<HTMLButtonElement>(':scope > button[data-value="review"]');
    if (!button) return undefined;
    const onClick = (): void => {
      root.dispatchEvent(new CustomEvent('review', { bubbles: true }));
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

export const bindTaskCards = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-task-card]', bindTaskCard);
