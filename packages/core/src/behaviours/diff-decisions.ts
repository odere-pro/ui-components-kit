import { bindEach, bindOnce } from './shared/bind.ts';
import { stopHeldKey } from './shared/held-key.ts';
import { dropMessage, say } from './shared/status.ts';

export type InlineDiffAction = 'accept' | 'reject' | 'acceptAll' | 'undo';

type Decision = 'accepted' | 'rejected';

const words = (root: HTMLElement): Record<Decision, string> => ({
  accepted: root.dataset.accepted ?? '',
  rejected: root.dataset.rejected ?? '',
});

const ownParts = (root: HTMLElement, selector: string): HTMLElement[] =>
  [...root.querySelectorAll<HTMLElement>(selector)].filter(
    (part) => part.closest('[data-ui-inline-diff]') === root,
  );

const hunksOf = (root: HTMLElement): HTMLElement[] => ownParts(root, '[data-ui-hunk]');

const buttonOf = (scope: Element, action: InlineDiffAction): HTMLButtonElement | null =>
  scope.querySelector<HTMLButtonElement>(`button[data-value="${action}"]`);

const show = (hunk: HTMLElement, decision: Decision | undefined, word: string): void => {
  if (decision === undefined) delete hunk.dataset.decision;
  else hunk.dataset.decision = decision;
  const pending = hunk.querySelector<HTMLElement>('[data-ui-pending]');
  const decided = hunk.querySelector<HTMLElement>('[data-ui-decided]');
  const label = hunk.querySelector<HTMLElement>('[data-ui-word]');
  if (pending) pending.hidden = decision !== undefined;
  if (decided) decided.hidden = decision === undefined;
  if (label) {
    label.textContent = word;
    label.hidden = decision === undefined;
  }
};

const waiting = (hunk: HTMLElement): boolean => hunk.dataset.decision === undefined;

const undoOf = (hunk: HTMLElement): HTMLButtonElement | null =>
  waiting(hunk) ? null : buttonOf(hunk, 'undo');

const showActions = (root: HTMLElement, shown: boolean): void => {
  for (const row of ownParts(root, '[data-ui-actions]')) row.hidden = !shown;
};

export const countText = (text: string, reviewed: number, total: number): string =>
  text.replaceAll('{reviewed}', String(reviewed)).replaceAll('{total}', String(total));

const countOf = (root: HTMLElement): string => {
  const hunks = hunksOf(root);
  const before = Number(root.dataset.reviewedBefore ?? 0);
  const reviewed = before + hunks.filter((hunk) => !waiting(hunk)).length;
  return countText(root.dataset.count ?? '', reviewed, before + hunks.length);
};

const update = (root: HTMLElement): void => {
  const text = countOf(root);
  for (const count of ownParts(root, '[data-ui-count]'))
    if (count.textContent !== text) count.textContent = text;
  const seal = buttonOf(root, 'acceptAll');
  if (seal) seal.disabled = !hunksOf(root).some(waiting);
};

export function bindInlineDiff(root: HTMLElement): () => void {
  return bindOnce(root, () => {
    const status = root.querySelector<HTMLElement>('[data-ui-status]');
    const settle = (target: HTMLElement, message: string | undefined): void => {
      update(root);
      target.focus();
      say(status, [message, countOf(root)].filter(Boolean).join('. '));
    };
    const send = (action: InlineDiffAction, id?: string): boolean =>
      root.dispatchEvent(
        new CustomEvent(action, {
          bubbles: true,
          cancelable: true,
          detail: id === undefined ? undefined : { id },
        }),
      );
    const acceptAll = (): void => {
      const open = hunksOf(root).filter(waiting);
      const first = open[0];
      if (first === undefined || !send('acceptAll')) return;
      open.forEach((hunk) => show(hunk, 'accepted', words(root).accepted));
      settle(undoOf(first) ?? first, root.dataset.allAccepted);
    };
    const undo = (hunk: HTMLElement): void => {
      show(hunk, undefined, '');
      settle(buttonOf(hunk, 'accept') ?? hunk, root.dataset.undone);
    };
    const decide = (hunk: HTMLElement, decision: Decision): void => {
      show(hunk, decision, words(root)[decision]);
      const all = hunksOf(root);
      const next = all.slice(all.indexOf(hunk) + 1).find(waiting) ?? all.find(waiting);
      const target = undoOf(hunk) ?? (next ? buttonOf(next, 'accept') : null) ?? hunk;
      settle(target, words(root)[decision]);
    };
    const onClick = (event: Event): void => {
      const button = (event.target as Element | null)?.closest<HTMLButtonElement>(
        'button[data-value]',
      );
      if (!button || button.closest('[data-ui-inline-diff]') !== root) return;
      const action = button.dataset.value as InlineDiffAction;
      if (action === 'acceptAll') return acceptAll();
      const hunk = button.closest<HTMLElement>('[data-ui-hunk]');
      if (!hunk || !send(action, hunk.dataset.id)) return;
      if (action === 'undo') return undo(hunk);
      decide(hunk, action === 'accept' ? 'accepted' : 'rejected');
    };
    const refresh = (): void => {
      showActions(root, true);
      update(root);
    };
    const added = new MutationObserver(refresh);
    root.addEventListener('click', onClick);
    root.addEventListener('keydown', stopHeldKey);
    added.observe(root, { childList: true, subtree: true });
    refresh();
    return () => {
      added.disconnect();
      dropMessage(status);
      root.removeEventListener('click', onClick);
      root.removeEventListener('keydown', stopHeldKey);
      showActions(root, false);
    };
  });
}

export const bindInlineDiffs = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-inline-diff]', bindInlineDiff);
