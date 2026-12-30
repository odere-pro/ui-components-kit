import { isShortcut, isSlash } from './shortcut.ts';

type OpeningSetup = {
  root: HTMLElement;
  layer: HTMLDialogElement;
  shortcut: string | undefined;
  usesSlash: () => boolean;
  mac: boolean;
  signal: AbortSignal;
  open: (opener?: HTMLElement) => void;
  close: () => void;
};

const OPENER = '[data-ui-search-open]';

const isModal = (dialog: HTMLDialogElement): boolean => dialog.matches(':modal');

const writesText = (event: Event): boolean => {
  const [target] = event.composedPath();
  if (!(target instanceof Element)) return false;
  if (target.matches('input, textarea, select')) return true;
  const editable = target.closest('[contenteditable]')?.getAttribute('contenteditable');
  return editable !== undefined && editable !== null && editable !== 'false';
};

export function bindOpening(setup: OpeningSetup): void {
  const { root, layer, shortcut, usesSlash, mac, signal, open, close } = setup;
  const page = root.ownerDocument;
  let isSlashHeld = false;

  const canOpen = (): boolean =>
    !layer.open &&
    ![...page.querySelectorAll<HTMLDialogElement>('dialog[open]')].some(isModal) &&
    root.checkVisibility();

  const onShortcut = (event: KeyboardEvent): void => {
    if (shortcut === undefined || !root.isConnected || !isShortcut(event, shortcut, mac)) return;
    if (!layer.open && !canOpen()) return;
    event.preventDefault();
    if (event.repeat) return;
    if (layer.open) close();
    else open();
  };

  const onSlash = (event: KeyboardEvent): void => {
    if (!event.repeat) isSlashHeld = false;
    if (isSlashHeld) return event.preventDefault();
    if (event.repeat || !usesSlash() || !isSlash(event) || writesText(event)) return;
    if (!root.isConnected || !canOpen()) return;
    event.preventDefault();
    isSlashHeld = true;
    open();
  };

  const onOpener = ({ target }: MouseEvent): void => {
    const opener = target instanceof Element ? target.closest<HTMLElement>(OPENER) : null;
    if (opener && root.id !== '' && opener.dataset.uiSearchOpen === root.id) open(opener);
  };

  page.addEventListener('keydown', onShortcut, { signal });
  page.addEventListener('keydown', onSlash, { signal });
  page.addEventListener('click', onOpener, { signal });
}

export function bindLeaving({
  layer,
  signal,
  close,
}: Pick<OpeningSetup, 'layer' | 'signal' | 'close'>): void {
  let outside = false;
  const onCancel = (event: Event): void => {
    if (event.target !== layer) return;
    event.preventDefault();
    close();
  };
  const onPress = ({ target }: Event): void => void (outside = target === layer);
  const onClick = ({ target }: Event): void => {
    if (outside && target === layer) close();
  };
  layer.addEventListener('cancel', onCancel, { signal });
  layer.addEventListener('pointerdown', onPress, { signal });
  layer.addEventListener('click', onClick, { signal });
}
