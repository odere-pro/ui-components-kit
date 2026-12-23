import { isShown, itemsOf } from './boxes.ts';

const CONTROLS = 'button, a, summary, label, input, select, textarea, .ui-badge';
const LONGEST_TEXT = 24;

const tags: Readonly<Record<string, string>> = {
  a: 'link',
  button: 'button',
  caption: 'caption',
  code: 'code',
  figcaption: 'caption',
  footer: 'footer',
  header: 'title and text',
  img: 'picture',
  input: 'input',
  label: 'label',
  li: 'list entry',
  ol: 'list',
  p: 'text',
  select: 'select',
  span: 'text',
  svg: 'icon',
  table: 'grid',
  tbody: 'rows',
  td: 'cell',
  textarea: 'input',
  th: 'header cell',
  thead: 'header row',
  tr: 'row',
  ul: 'list',
};

const spaced = (text: string): string => text.replaceAll('-', ' ');

const capital = (text: string): string => `${text.charAt(0).toUpperCase()}${text.slice(1)}`;

const componentOf = (element: Element): string | undefined =>
  [...element.classList].find((name) => /^ui-[a-z]/.test(name))?.slice(3);

export const isComponent = (element: Element): boolean => componentOf(element) !== undefined;

const holdsOnlyButtons = (element: Element): boolean =>
  element.children.length > 0 &&
  [...element.children].every((child) => child.matches('button, .ui-button'));

export const pieceName = (element: Element): string => {
  const own = componentOf(element);
  if (own !== undefined) return spaced(own);
  const piece = element.getAttribute('data-part');
  if (piece === 'actions') return 'buttons';
  if (piece !== null && !/^\d+$/.test(piece)) return spaced(piece);
  if (holdsOnlyButtons(element)) return 'buttons';
  if (element.matches('span') && element.childNodes.length === 0) return 'mark';
  if (/^H[1-6]$/.test(element.tagName)) return 'heading';
  return tags[element.tagName.toLowerCase()] ?? 'group';
};

export const shortText = (element: Element): string => {
  const text = (element.textContent ?? '').trim().replaceAll(/\s+/g, ' ');
  if (text === '' || !element.matches('button, a, .ui-badge')) return '';
  return ` "${text.length > LONGEST_TEXT ? `${text.slice(0, LONGEST_TEXT)}…` : text}"`;
};

export const nameOf = (element: Element, root: Element): string => {
  const name = `${pieceName(element)}${shortText(element)}`;
  if (isComponent(element)) return capital(name);
  const owner = element.parentElement?.closest('[class*="ui-"]') ?? null;
  if (owner === null || !root.contains(owner)) return capital(name);
  return `${capital(spaced(componentOf(owner) ?? 'component'))}: ${name}`;
};

const isSameBox = (first: Element, second: Element): boolean => {
  const [a, b] = [first.getBoundingClientRect(), second.getBoundingClientRect()];
  return (['left', 'top', 'right', 'bottom'] as const).every(
    (side) => Math.abs(a[side] - b[side]) < 0.6,
  );
};

export const standIn = (element: Element): Element | undefined => {
  if (isComponent(element)) return undefined;
  const parent = element.parentElement;
  if (parent !== null && isComponent(parent) && isSameBox(element, parent)) return parent;
  const [only, second] = itemsOf(element);
  return second === undefined && only?.element !== undefined && isSameBox(element, only.element)
    ? only.element
    : undefined;
};

export const pieceAt = (target: Element, root: Element): Element | undefined => {
  if (target === root || !root.contains(target)) return undefined;
  const icon = target.closest('svg');
  if (icon !== null && icon !== target) return pieceAt(icon, root);
  if (target.closest('.ui-visually-hidden') !== null || !isShown(target))
    return target.parentElement === null ? undefined : pieceAt(target.parentElement, root);
  if (icon !== null || target.matches('input, select, textarea')) return target;
  const control = target.closest(CONTROLS);
  if (control !== null && root.contains(control)) return control;
  const other = standIn(target);
  if (other !== undefined && getComputedStyle(target).backgroundColor === 'rgba(0, 0, 0, 0)')
    return pieceAt(other, root);
  const inline = getComputedStyle(target).display === 'inline';
  return inline && target.parentElement !== null && target.parentElement !== root
    ? pieceAt(target.parentElement, root)
    : target;
};

export type Piece = { element: Element; name: string };

export const piecesOf = (root: Element): Piece[] => {
  const pieces = [...root.querySelectorAll('*')]
    .filter((element) => pieceAt(element, root) === element)
    .map((element) => ({ element, name: nameOf(element, root) }));
  const counts = new Map<string, number>();
  return pieces.map(({ element, name }) => {
    if (pieces.filter((other) => other.name === name).length === 1) return { element, name };
    const count = (counts.get(name) ?? 0) + 1;
    counts.set(name, count);
    return { element, name: `${name} ${String(count)}` };
  });
};
