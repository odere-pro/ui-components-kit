import { drawMessage, ownMessage, writeText } from './shared/control-message.ts';

const PARTS = [
  'field',
  'text-area',
  'file-field',
  'select',
  'multi-select',
  'autocomplete',
  'option-group',
  'checkbox-group',
]
  .map((name) => `.ui-${name}`)
  .join();

export function setMessage(control: Element, text?: string): void {
  const root = control.closest<HTMLElement>(PARTS);
  const message = root && ownMessage(root);
  const given = text?.trim() ?? '';
  if (!root || !message) {
    if (given === '') return;
    throw new Error(
      root
        ? 'setMessage: the form part has no place for a message. Give it the prop invalidLabel'
        : 'setMessage: the element is in no form part that shows a message',
    );
  }
  writeText(message, given);
  drawMessage(root);
}
