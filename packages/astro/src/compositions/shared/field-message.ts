import { find } from './find.ts';

export type Control = HTMLInputElement | HTMLSelectElement;

export const controlOf = (root: ParentNode, name: string): Control =>
  find<Control>(root, `:is(.ui-field, .ui-select) [name="${name}"]`);

const newMessage = (root: ParentNode, id: string, text: string): HTMLElement => {
  const template = find<HTMLTemplateElement>(root, 'template[data-field-message]');
  const message = find(template.content, '[data-part="message"]').cloneNode(true) as HTMLElement;
  message.id = id;
  find(message, ':scope > span').lastChild?.replaceWith(` ${text}`);
  return message;
};

export const setMessage = (root: ParentNode, control: Control, text?: string): void => {
  const field = control.closest<HTMLElement>('.ui-field, .ui-select');
  if (field === null) return;
  field.querySelector(':scope > [data-part="message"]')?.remove();
  const help = field.querySelector<HTMLElement>(':scope > [data-part="help"]');
  const describedBy = help === null ? [] : [help.id];
  if (text === undefined) control.removeAttribute('aria-invalid');
  else {
    const message = newMessage(root, `${control.id}-message`, text);
    field.insertBefore(message, help);
    control.setAttribute('aria-invalid', 'true');
    describedBy.unshift(message.id);
  }
  if (describedBy.length === 0) control.removeAttribute('aria-describedby');
  else control.setAttribute('aria-describedby', describedBy.join(' '));
};
