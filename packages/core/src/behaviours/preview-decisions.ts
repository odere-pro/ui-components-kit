export type ChangePreviewAction = 'apply' | 'discard';

const onKey = (event: KeyboardEvent): void => {
  if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault();
};

const decisionOf = { apply: 'accepted', discard: 'rejected' } as const;

const partOf = (root: HTMLElement, selector: string): HTMLElement | null =>
  root.querySelector<HTMLElement>(selector);

export function bindChangePreview(root: HTMLElement): () => void {
  const actions = partOf(root, '[data-ui-actions]');
  const word = partOf(root, '[data-ui-word]');
  const status = partOf(root, '[data-ui-status]');
  let frame = 0;
  const say = (text: string): void => {
    if (!status) return;
    status.textContent = '';
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      status.textContent = text;
    });
  };
  const decide = (action: ChangePreviewAction): void => {
    const decision = decisionOf[action];
    const text = root.dataset[decision === 'accepted' ? 'uiAccepted' : 'uiRejected'] ?? '';
    root.dataset.decision = decision;
    if (actions) actions.hidden = true;
    if (word) {
      word.textContent = text;
      word.hidden = false;
    }
    partOf(root, 'h3')?.focus();
    say(text);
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
  root.addEventListener('keydown', onKey);
  if (actions && root.dataset.decision === undefined) actions.hidden = false;
  return () => {
    cancelAnimationFrame(frame);
    root.removeEventListener('click', onClick);
    root.removeEventListener('keydown', onKey);
  };
}

export function bindChangePreviews(scope: ParentNode): () => void {
  const stops = [...scope.querySelectorAll<HTMLElement>('[data-ui-change-preview]')]
    .filter((root) => root.dataset.uiBound === undefined)
    .map((root) => {
      root.dataset.uiBound = '';
      const stop = bindChangePreview(root);
      return () => {
        delete root.dataset.uiBound;
        stop();
      };
    });
  return () => stops.forEach((stop) => stop());
}
