export const bindPressedButtons = (root: HTMLElement): (() => void) => {
  const onClick = (event: Event): void => {
    const button = (event.target as Element).closest('button[aria-pressed]');
    button?.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
  };
  root.addEventListener('click', onClick);
  return () => root.removeEventListener('click', onClick);
};
