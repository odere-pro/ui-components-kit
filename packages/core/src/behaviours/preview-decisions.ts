import { bindEach, bindOnce } from './shared/bind.ts';
import { stopHeldKey } from './shared/held-key.ts';
import { dropMessage, say } from './shared/status.ts';

export type ChangePreviewAction = 'apply' | 'discard';

const decisionOf = { apply: 'accepted', discard: 'rejected' } as const;

const partOf = (root: HTMLElement, selector: string): HTMLElement | null =>
  root.querySelector<HTMLElement>(selector);

const agentIsDone = (root: HTMLElement): void => {
  const line = partOf(root, ':scope > [data-state]');
  const state = line && partOf(line, '[data-part="state"]');
  if (!line || !state) return;
  line.dataset.state = 'done';
  state.textContent = root.dataset.uiDone ?? '';
};

export function bindChangePreview(root: HTMLElement): () => void {
  return bindOnce(root, () => {
    const actions = partOf(root, '[data-ui-actions]');
    const word = partOf(root, '[data-ui-word]');
    const status = partOf(root, '[data-ui-status]');
    const decide = (action: ChangePreviewAction): void => {
      const decision = decisionOf[action];
      const text = root.dataset[decision === 'accepted' ? 'uiAccepted' : 'uiRejected'] ?? '';
      root.dataset.decision = decision;
      agentIsDone(root);
      if (actions) actions.hidden = true;
      if (word) {
        word.textContent = text;
        word.hidden = false;
      }
      partOf(root, 'h3')?.focus();
      say(status, text);
    };
    const onClick = (event: Event): void => {
      const button = (event.target as Element | null)?.closest<HTMLButtonElement>(
        'button[data-value]',
      );
      if (!button || button.closest('[data-ui-change-preview]') !== root) return;
      const action = button.dataset.value as ChangePreviewAction;
      const sent = root.dispatchEvent(new CustomEvent(action, { bubbles: true, cancelable: true }));
      if (sent) decide(action);
    };
    root.addEventListener('click', onClick);
    root.addEventListener('keydown', stopHeldKey);
    if (actions && root.dataset.decision === undefined) actions.hidden = false;
    return () => {
      dropMessage(status);
      root.removeEventListener('click', onClick);
      root.removeEventListener('keydown', stopHeldKey);
      if (actions) actions.hidden = true;
    };
  });
}

export const bindChangePreviews = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-change-preview]', bindChangePreview);
