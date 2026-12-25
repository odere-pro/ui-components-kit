import { dialogOpening } from '@odere-pro/ui-components-kit-core';

export const bindWithOpeners = (root: HTMLDialogElement): (() => void) => {
  const page = root.ownerDocument;
  const stop = dialogOpening.bindDialog(root);
  const openers = () =>
    [...page.querySelectorAll<HTMLElement>('[data-ui-dialog-open]')].filter(
      (control) => control.dataset.uiDialogOpen === root.id,
    );
  const known = new WeakSet<HTMLElement>(openers());
  const late = new Set<HTMLElement>();
  const open = (event: Event): void =>
    dialogOpening.openDialog(root, event.currentTarget as HTMLElement);
  const observer = new MutationObserver(() => {
    for (const control of late) if (!control.isConnected) late.delete(control);
    for (const control of openers()) {
      if (known.has(control)) continue;
      known.add(control);
      late.add(control);
      control.addEventListener('click', open);
      control.hidden = false;
    }
  });
  observer.observe(page, {
    attributeFilter: ['data-ui-dialog-open'],
    childList: true,
    subtree: true,
  });
  return () => {
    observer.disconnect();
    for (const control of late) {
      control.removeEventListener('click', open);
      control.hidden = true;
    }
    stop();
  };
};
