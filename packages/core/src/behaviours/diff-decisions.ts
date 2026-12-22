export type InlineDiffAction = 'accept' | 'reject' | 'acceptAll' | 'undo';

type Decision = 'accepted' | 'rejected';

const words = (root: HTMLElement): Record<Decision, string> => ({
  accepted: root.dataset.accepted ?? '',
  rejected: root.dataset.rejected ?? '',
});

const hunksOf = (root: HTMLElement): HTMLElement[] =>
  [...root.querySelectorAll<HTMLElement>('[data-ui-hunk]')].filter(
    (hunk) => hunk.closest('[data-ui-inline-diff]') === root,
  );

const buttonOf = (scope: Element, action: InlineDiffAction): HTMLButtonElement | null =>
  scope.querySelector<HTMLButtonElement>(`button[data-ui-action="${action}"]`);

const show = (hunk: HTMLElement, decision: Decision | undefined, word: string): void => {
  if (decision === undefined) delete hunk.dataset.decision;
  else hunk.dataset.decision = decision;
  const pending = hunk.querySelector<HTMLElement>('[data-ui-pending]');
  const decided = hunk.querySelector<HTMLElement>('[data-ui-decided]');
  const label = hunk.querySelector<HTMLElement>('[data-ui-word]');
  if (pending) pending.hidden = decision !== undefined;
  if (decided) decided.hidden = decision !== 'accepted';
  if (label) {
    label.textContent = word;
    label.hidden = decision === undefined;
  }
};

const waiting = (hunk: HTMLElement): boolean => hunk.dataset.decision === undefined;

const undoOf = (hunk: HTMLElement): HTMLButtonElement | null =>
  hunk.dataset.decision === 'accepted' ? buttonOf(hunk, 'undo') : null;

const onKey = (event: KeyboardEvent): void => {
  if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault();
};

export function bindInlineDiff(root: HTMLElement): () => void {
  const status = root.querySelector<HTMLElement>('[data-ui-status]');
  const seal = buttonOf(root, 'acceptAll');
  let frame = 0;
  const say = (text: string | undefined): void => {
    if (!status) return;
    status.textContent = '';
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      status.textContent = text ?? '';
    });
  };
  const settle = (target: HTMLElement, message: string | undefined): void => {
    if (seal) seal.disabled = !hunksOf(root).some(waiting);
    target.focus();
    say(message);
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
      'button[data-ui-action]',
    );
    if (!button || button.closest('[data-ui-inline-diff]') !== root) return;
    const action = button.dataset.uiAction as InlineDiffAction;
    if (action === 'acceptAll') return acceptAll();
    const hunk = button.closest<HTMLElement>('[data-ui-hunk]');
    if (!hunk || !send(action, hunk.dataset.id)) return;
    if (action === 'undo') return undo(hunk);
    decide(hunk, action === 'accept' ? 'accepted' : 'rejected');
  };
  root.addEventListener('click', onClick);
  root.addEventListener('keydown', onKey);
  for (const actions of root.querySelectorAll<HTMLElement>('[data-ui-actions]')) {
    if (actions.closest('[data-ui-inline-diff]') === root) actions.hidden = false;
  }
  if (seal) seal.disabled = !hunksOf(root).some(waiting);
  return () => {
    cancelAnimationFrame(frame);
    root.removeEventListener('click', onClick);
    root.removeEventListener('keydown', onKey);
  };
}

export function bindInlineDiffs(scope: ParentNode): () => void {
  const stops = [...scope.querySelectorAll<HTMLElement>('[data-ui-inline-diff]')]
    .filter((root) => root.dataset.uiBound === undefined)
    .map((root) => {
      root.dataset.uiBound = '';
      const stop = bindInlineDiff(root);
      return () => {
        delete root.dataset.uiBound;
        stop();
      };
    });
  return () => stops.forEach((stop) => stop());
}
