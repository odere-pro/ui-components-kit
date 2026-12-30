import { bindEach, bindOnce } from './shared/bind.ts';
import { stopHeldKey } from './shared/held-key.ts';

export const keyboard = [
  { key: 'Tab', does: 'Moves from the password to its button' },
  { key: 'Enter, Space', does: 'Shows the password, or hides it again' },
];

const BUTTON = 'button[data-ui-show-password]';

export function bindPasswordShow(button: HTMLButtonElement): () => void {
  return bindOnce(button, () => {
    const control = button.parentElement?.querySelector<HTMLInputElement>(
      ':scope > input[data-part="control"]',
    );
    if (!control) return undefined;
    const page = button.ownerDocument;

    const show = (isShown: boolean): void => {
      control.type = isShown ? 'text' : 'password';
      button.setAttribute('aria-pressed', String(isShown));
    };
    const onPress = (): void => show(control.type === 'password');
    const onForm = (event: Event): void => {
      if (event.target === control.form) show(false);
    };

    button.addEventListener('click', onPress);
    button.addEventListener('keydown', stopHeldKey);
    page.addEventListener('submit', onForm, true);
    page.addEventListener('reset', onForm, true);
    button.hidden = false;
    return () => {
      button.removeEventListener('click', onPress);
      button.removeEventListener('keydown', stopHeldKey);
      page.removeEventListener('submit', onForm, true);
      page.removeEventListener('reset', onForm, true);
      button.hidden = true;
      if (button.getAttribute('aria-pressed') === 'true' && control.type === 'text') show(false);
    };
  });
}

export const bindPasswordShows = (scope: ParentNode): (() => void) =>
  bindEach(scope, BUTTON, bindPasswordShow);
