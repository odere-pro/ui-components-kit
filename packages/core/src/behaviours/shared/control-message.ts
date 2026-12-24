const OWN = ':scope > [data-part="message"]:not([data-ui-unknown])';
const UNKNOWN = ':scope > [data-ui-unknown]';
const CONTROL = ':scope > [data-part="box"] > [data-part="control"]';
const PANEL = ':scope > [data-part="box"] > [data-part="panel"][role="group"]';

export const ownMessage = (root: HTMLElement): HTMLElement | null => root.querySelector(OWN);

const bodyOf = (message: HTMLElement): Element =>
  message.querySelector(':scope > span:not([data-part])') ?? message;

const wordOf = (message: HTMLElement): Element | null =>
  bodyOf(message).querySelector(':scope > [data-part="word"]');

const hasText = (message: HTMLElement): boolean => {
  const word = wordOf(message);
  return [...bodyOf(message).childNodes].some(
    (node) => node !== word && node.textContent?.trim() !== '',
  );
};

export const writeText = (message: HTMLElement, text: string): void => {
  const word = wordOf(message);
  bodyOf(message).replaceChildren(...(word ? [word, ' '] : []), text);
};

const markInvalid = (control: HTMLElement, on: boolean): void => {
  if (control.matches('button')) control.toggleAttribute('data-invalid', on);
  else if (!on) control.removeAttribute('aria-invalid');
  else if (control.matches('input, textarea, select, [role="radiogroup"]'))
    control.setAttribute('aria-invalid', 'true');
};

export function drawMessage(root: HTMLElement): void {
  const own = ownMessage(root);
  const unknown = root.querySelector<HTMLElement>(UNKNOWN);
  const isUnknown = unknown !== null && !unknown.hidden;
  const page = own !== null && hasText(own) ? own : undefined;
  const shown = isUnknown ? unknown : page;
  if (own) own.hidden = own !== shown;
  const control = root.querySelector<HTMLElement>(CONTROL) ?? root;
  markInvalid(control, shown !== undefined);
  for (const element of [control, root.querySelector(PANEL)]) {
    if (!element) continue;
    const others = (element.getAttribute('aria-describedby') ?? '')
      .split(/\s+/)
      .filter((id) => id !== '' && id !== own?.id && id !== unknown?.id);
    const ids = shown ? [shown.id, ...others] : others;
    if (ids.length === 0) element.removeAttribute('aria-describedby');
    else element.setAttribute('aria-describedby', ids.join(' '));
  }
}
