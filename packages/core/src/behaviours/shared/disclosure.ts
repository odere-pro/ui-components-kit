import { stopHeldKey } from './held-key.ts';

export function bindDisclosure(box: HTMLElement, button: HTMLButtonElement): () => void {
  const isOpen = (): boolean => button.getAttribute('aria-expanded') === 'true';
  const setOpen = (open: boolean): void => button.setAttribute('aria-expanded', String(open));
  const onClick = (event: MouseEvent): void => {
    const target = event.target as Element;
    if (button.contains(target)) return setOpen(!isOpen());
    const entry = target.closest('a, [data-part="link"]');
    if (!entry || !isOpen() || event.metaKey || event.ctrlKey || event.shiftKey) return;
    setOpen(false);
    if (entry.localName === 'button') button.focus();
  };
  const onKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Escape' || !isOpen()) return;
    setOpen(false);
    button.focus();
  };
  const onFocusin = (event: Event): void => {
    const target = event.target as Node;
    if (!box.contains(target) && !target.contains(box)) setOpen(false);
  };
  const onPointerdown = (event: Event): void => {
    if (!box.contains(event.target as Node)) setOpen(false);
  };
  const page = box.ownerDocument;
  setOpen(false);
  button.addEventListener('keydown', stopHeldKey);
  box.addEventListener('click', onClick);
  page.addEventListener('keydown', onKeydown);
  page.addEventListener('focusin', onFocusin);
  page.addEventListener('pointerdown', onPointerdown);
  return () => {
    button.removeEventListener('keydown', stopHeldKey);
    box.removeEventListener('click', onClick);
    page.removeEventListener('keydown', onKeydown);
    page.removeEventListener('focusin', onFocusin);
    page.removeEventListener('pointerdown', onPointerdown);
  };
}
