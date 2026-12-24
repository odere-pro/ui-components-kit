import { drawMessage } from './control-message.ts';

export type UnknownText = {
  show: (on: boolean) => void;
  text: () => string;
};

export function unknownText(root: HTMLElement): UnknownText {
  const unknown = root.querySelector<HTMLElement>(':scope > [data-ui-unknown]');

  const show = (on: boolean): void => {
    if (!unknown || on === !unknown.hidden) return;
    unknown.hidden = !on;
    drawMessage(root);
  };

  return { show, text: () => (unknown?.textContent ?? '').trim() };
}
