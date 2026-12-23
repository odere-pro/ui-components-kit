import { bindEach, bindOnce } from './shared/bind.ts';
import { stopHeldKey } from './shared/held-key.ts';

export type SummaryToggle = { open: boolean };

export function bindSummary(button: HTMLButtonElement): () => void {
  return bindOnce(button, () => {
    const onClick = (): void => {
      const open = button.getAttribute('aria-expanded') !== 'true';
      button.dispatchEvent(
        new CustomEvent<SummaryToggle>('summaryToggle', { bubbles: true, detail: { open } }),
      );
    };
    button.addEventListener('click', onClick);
    button.addEventListener('keydown', stopHeldKey);
    return () => {
      button.removeEventListener('click', onClick);
      button.removeEventListener('keydown', stopHeldKey);
    };
  });
}

export const bindSummaries = (scope: ParentNode): (() => void) =>
  bindEach(scope, 'button[data-ui-summary]', bindSummary);
