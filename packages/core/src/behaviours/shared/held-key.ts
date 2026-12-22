export function stopHeldKey(event: KeyboardEvent): void {
  if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault();
}

export function giveFocus(target: HTMLElement): void {
  const page = target.ownerDocument;
  const stop = (): void => {
    page.removeEventListener('keydown', onKey, true);
    page.removeEventListener('keyup', stop, true);
  };
  const onKey = (event: KeyboardEvent): void => {
    if (event.repeat) stopHeldKey(event);
    else stop();
  };
  page.addEventListener('keydown', onKey, true);
  page.addEventListener('keyup', stop, true);
  target.focus();
}
