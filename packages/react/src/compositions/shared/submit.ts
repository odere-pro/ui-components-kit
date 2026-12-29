import { buttonSending } from '@odere-pro/ui-components-kit-core';
import { find } from './find.ts';

export type Submit = { button: HTMLButtonElement; form: HTMLFormElement };

export const submitIn = (root: ParentNode): Submit => {
  const form = find<HTMLFormElement>(root, 'form');
  const button = find<HTMLButtonElement>(form, 'button[type="submit"]');
  button.hidden = false;
  return { button, form };
};

export const showSending = ({ button, form }: Submit, status?: string): void => {
  buttonSending.setSending(button, status !== undefined);
  find(form, '[data-sending-status]').textContent = status ?? '';
};

export const isSending = ({ button }: Submit): boolean =>
  button.getAttribute('aria-disabled') === 'true';
