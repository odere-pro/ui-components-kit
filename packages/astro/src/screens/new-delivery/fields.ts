import { find } from '../../compositions/shared/find.ts';
import { names, type Fault, type PackingList, type Values } from './checks.ts';

export const placeOf = (root: ParentNode, name: string): HTMLElement =>
  find(root, `[data-field="${name}"]`);

const partOf = (place: HTMLElement): HTMLElement =>
  place.querySelector<HTMLElement>(':scope > [data-part="root"]') ?? place;

const choicesOf = (place: HTMLElement): HTMLInputElement[] => [
  ...place.querySelectorAll<HTMLInputElement>('input:is([type="checkbox"], [type="radio"])'),
];

const controlIn = (place: HTMLElement): HTMLInputElement =>
  find(place, '[data-part="box"] > [data-part="control"]');

export const read = (place: HTMLElement): string[] => {
  const choices = choicesOf(place);
  return choices.length === 0
    ? [controlIn(place).value]
    : choices.filter(({ checked }) => checked).map(({ value }) => value);
};

export const write = (place: HTMLElement, value: readonly string[]): void => {
  const choices = choicesOf(place);
  for (const choice of choices) choice.checked = value.includes(choice.value);
  const source = choices[0] ?? controlIn(place);
  if (choices.length === 0) source.value = value[0] ?? '';
  for (const type of ['input', 'change']) source.dispatchEvent(new Event(type, { bubbles: true }));
};

export const valuesOf = (root: ParentNode): Values =>
  Object.fromEntries(names.map((name) => [name, read(placeOf(root, name))])) as Values;

export const packingListOf = (root: ParentNode): PackingList | undefined =>
  controlIn(placeOf(root, 'list')).files?.[0];

export const giveFocus = (root: ParentNode, name: string): void => {
  const place = placeOf(root, name);
  const choices = choicesOf(place);
  (choices.find(({ checked }) => checked) ?? choices[0] ?? controlIn(place)).focus();
};

export const setHelp = (place: HTMLElement, text?: string): void => {
  const help = find(partOf(place), ':scope > [data-part="help"]');
  help.dataset.own ??= help.textContent ?? '';
  help.textContent = text ?? help.dataset.own;
};

export const setFault = (root: ParentNode, name: Fault['name'], text?: string): void => {
  const place = placeOf(root, name);
  const part = partOf(place);
  const target = part.matches('fieldset') ? part : controlIn(place);
  const help = find(part, ':scope > [data-part="help"]');
  part.querySelector(':scope > [data-part="message"]')?.remove();
  if (text === undefined) {
    target.removeAttribute('aria-invalid');
    target.setAttribute('aria-describedby', help.id);
    return;
  }
  const template = find<HTMLTemplateElement>(root, 'template[data-field-message]');
  const message = find(template.content, '[data-part="message"]').cloneNode(true) as HTMLElement;
  message.id = `${name}-message`;
  find(message, ':scope > span').lastChild?.replaceWith(` ${text}`);
  part.insertBefore(message, help);
  target.setAttribute('aria-invalid', 'true');
  target.setAttribute('aria-describedby', `${message.id} ${help.id}`);
};
