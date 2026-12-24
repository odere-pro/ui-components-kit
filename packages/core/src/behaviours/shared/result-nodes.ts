import {
  searchGroup,
  type GivenGroup,
  type SearchGroup,
} from '../../contracts/components/SearchDialog.ts';
import { givenProps } from '../../contracts/given.ts';
import { listOf } from '../../contracts/schema.ts';

type GivenResult = GivenGroup['items'][number];
type IconOf = (name: string) => Node | undefined;

const SAFE = new Set(['http:', 'https:', 'mailto:', 'tel:']);

const isSafe = (href: string, base: string): boolean => {
  const from = URL.canParse(base) ? base : 'https://localhost';
  return URL.canParse(href, from) && SAFE.has(new URL(href, from).protocol);
};

const part = (page: Document, name: string, text: string): HTMLElement => {
  const element = page.createElement('span');
  element.dataset.part = name;
  element.textContent = text;
  return element;
};

function rowOf(page: Document, item: GivenResult): HTMLElement {
  if (item.href === undefined) {
    const button = page.createElement('button');
    button.type = 'button';
    button.dataset.value = item.value ?? item.label;
    return button;
  }
  const link = page.createElement('a');
  link.href = item.href;
  return link;
}

function resultOf(page: Document, item: GivenResult, iconOf: IconOf): HTMLElement {
  const row = rowOf(page, item);
  row.dataset.part = 'result';
  row.setAttribute('role', 'option');
  row.setAttribute('aria-selected', 'false');
  row.tabIndex = -1;
  if (item.filter !== undefined) row.dataset.filter = item.filter;
  const icon = item.icon === undefined ? undefined : iconOf(item.icon);
  const words = page.createElement('span');
  words.dataset.part = 'words';
  words.append(part(page, 'name', item.label));
  if (item.context !== undefined) {
    const divider = part(page, 'divider', '·');
    divider.setAttribute('aria-hidden', 'true');
    words.append(' ', divider, ' ', part(page, 'context', item.context));
  }
  row.append(...(icon ? [icon] : []), words);
  if (item.endText !== undefined) row.append(' ', part(page, 'end', item.endText));
  return row;
}

export const resultNodes = (
  page: Document,
  groups: readonly SearchGroup[],
  iconOf: IconOf,
): HTMLElement[] =>
  givenProps({ groups: listOf(searchGroup) }, { groups }).groups.map(({ label, items }) => {
    const group = page.createElement('div');
    group.dataset.part = 'group';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', label);
    const heading = part(page, 'group-label', label);
    heading.setAttribute('aria-hidden', 'true');
    const safe = items.filter(({ href }) => href === undefined || isSafe(href, page.baseURI));
    group.append(heading, ...safe.map((item) => resultOf(page, item, iconOf)));
    return group;
  });
