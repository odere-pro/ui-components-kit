import { bindEach, bindOnce } from './shared/bind.ts';
import { stopHeldKey } from './shared/held-key.ts';

export function bindAppNav(root: HTMLElement): () => void {
  return bindOnce(root, () => {
    const button = root.querySelector<HTMLButtonElement>('button[aria-expanded]');
    if (!button) return undefined;
    const isOpen = (): boolean => button.getAttribute('aria-expanded') === 'true';
    const setOpen = (open: boolean): void => button.setAttribute('aria-expanded', String(open));
    const onClick = (event: MouseEvent): void => {
      const target = event.target as Element;
      if (button.contains(target)) setOpen(!isOpen());
      else if (target.closest('a') && !(event.metaKey || event.ctrlKey || event.shiftKey))
        setOpen(false);
    };
    const onKeydown = (event: KeyboardEvent): void => {
      if (event.key !== 'Escape' || !isOpen()) return;
      setOpen(false);
      button.focus();
    };
    const onFocusin = (event: Event): void => {
      const target = event.target as Node;
      if (!root.contains(target) && !target.contains(root)) setOpen(false);
    };
    const onPointerdown = (event: Event): void => {
      if (!root.contains(event.target as Node)) setOpen(false);
    };
    const page = root.ownerDocument;
    setOpen(false);
    button.hidden = false;
    button.addEventListener('keydown', stopHeldKey);
    root.addEventListener('click', onClick);
    page.addEventListener('keydown', onKeydown);
    page.addEventListener('focusin', onFocusin);
    page.addEventListener('pointerdown', onPointerdown);
    return () => {
      button.hidden = true;
      button.removeEventListener('keydown', stopHeldKey);
      root.removeEventListener('click', onClick);
      page.removeEventListener('keydown', onKeydown);
      page.removeEventListener('focusin', onFocusin);
      page.removeEventListener('pointerdown', onPointerdown);
    };
  });
}

export const bindAppNavs = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-app-nav]', bindAppNav);
