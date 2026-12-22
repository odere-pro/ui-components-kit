import type { reviewPanelEvents } from '../contracts/agent/ReviewPanel.ts';
import { nextFrame } from './frame.ts';

export type ReviewPanelAction = (typeof reviewPanelEvents)[number];

const parts = {
  file: ':scope > ul > li > button[data-value]',
  fileText: ':scope > ul > li > [data-ui-file-text]',
  changes: ':scope > [data-ui-changes]',
  actions: ':scope > [data-ui-actions]',
  commit: ':scope > [data-ui-actions] > button[data-value="commit"]',
  status: ':scope > [data-ui-status]',
  heading: ':scope > h3',
} as const;

const allOf = (root: HTMLElement, part: keyof typeof parts): HTMLElement[] => [
  ...root.querySelectorAll<HTMLElement>(parts[part]),
];

const showAll = (root: HTMLElement, part: keyof typeof parts, shown: boolean): void => {
  for (const element of allOf(root, part)) element.hidden = !shown;
};

const send = (root: HTMLElement, action: ReviewPanelAction, detail?: object): boolean =>
  root.dispatchEvent(new CustomEvent(action, { bubbles: true, cancelable: true, detail }));

export function closeReviewPanel(root: HTMLElement): void {
  const hadFocus = root.contains(document.activeElement);
  root.dataset.closed = '';
  showAll(root, 'file', false);
  showAll(root, 'fileText', true);
  showAll(root, 'changes', false);
  showAll(root, 'actions', false);
  if (hadFocus) allOf(root, 'heading')[0]?.focus();
  const status = allOf(root, 'status')[0];
  if (!status) return;
  status.textContent = '';
  nextFrame(() => {
    status.textContent = root.dataset.uiClosedLabel ?? '';
  });
}

const ownButton = (
  root: HTMLElement,
  part: 'file' | 'commit',
  target: EventTarget | null,
): HTMLElement | undefined => {
  const button = (target as Element | null)?.closest('button');
  return allOf(root, part).find((own) => own === button);
};

const showFile = (root: HTMLElement, button: HTMLElement): void => {
  if (!send(root, 'showFile', { file: button.dataset.value })) return;
  for (const other of allOf(root, 'file')) other.removeAttribute('aria-current');
  button.setAttribute('aria-current', 'true');
};

export function bindReviewPanel(root: HTMLElement): () => void {
  const onKey = (event: KeyboardEvent): void => {
    if (!event.repeat || (event.key !== 'Enter' && event.key !== ' ')) return;
    const own = ownButton(root, 'file', event.target) ?? ownButton(root, 'commit', event.target);
    if (own) event.preventDefault();
  };
  const onClick = (event: Event): void => {
    const file = ownButton(root, 'file', event.target);
    if (file) return showFile(root, file);
    if (ownButton(root, 'commit', event.target) && send(root, 'commit')) closeReviewPanel(root);
  };
  root.addEventListener('click', onClick);
  root.addEventListener('keydown', onKey);
  if (root.dataset.closed === undefined) {
    showAll(root, 'file', true);
    showAll(root, 'fileText', false);
    showAll(root, 'actions', true);
  }
  return () => {
    root.removeEventListener('click', onClick);
    root.removeEventListener('keydown', onKey);
  };
}

export function bindReviewPanels(scope: ParentNode): () => void {
  const stops = [...scope.querySelectorAll<HTMLElement>('[data-ui-review-panel]')]
    .filter((root) => root.dataset.uiBound === undefined)
    .map((root) => {
      root.dataset.uiBound = '';
      const stop = bindReviewPanel(root);
      return () => {
        delete root.dataset.uiBound;
        stop();
      };
    });
  return () => stops.forEach((stop) => stop());
}
