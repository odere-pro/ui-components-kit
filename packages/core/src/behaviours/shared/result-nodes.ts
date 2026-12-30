import {
  resultShortcuts,
  searchGroup,
  type GivenGroup,
  type SearchGroup,
} from '../../contracts/components/SearchDialog.ts';
import { givenProps } from '../../contracts/given.ts';
import { keySetsOf, type KeySet } from '../../contracts/key-shortcuts.ts';
import { listOf } from '../../contracts/schema.ts';
import type { IconOf } from './search-actions.ts';

type GivenResult = GivenGroup['items'][number];
export type ResultLook = { iconOf: IconOf; hasActions: boolean; hasEnter: boolean; mac: boolean };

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

const markOf = (page: Document, { mark }: GivenResult): HTMLElement[] => {
  if (mark === undefined) return [];
  const square = part(page, 'mark', '');
  square.dataset.tone = mark;
  square.setAttribute('aria-hidden', 'true');
  return [square];
};

const keysOf = (page: Document, { signs, mac }: KeySet, onMac: boolean): HTMLElement => {
  const keys = part(page, 'keys', '');
  keys.setAttribute('aria-hidden', 'true');
  if (mac !== undefined) {
    keys.dataset.uiMac = mac;
    keys.hidden = (mac === 'true') !== onMac;
  }
  for (const sign of signs) {
    const key = page.createElement('kbd');
    key.textContent = sign;
    keys.append(key);
  }
  return keys;
};

const enterOf = (page: Document): HTMLElement => {
  const sign = page.createElement('kbd');
  sign.dataset.part = 'enter';
  sign.setAttribute('aria-hidden', 'true');
  sign.textContent = '↵';
  return sign;
};

function moreOf(page: Document, iconOf: IconOf): HTMLElement {
  const more = page.createElement('button');
  more.type = 'button';
  more.dataset.part = 'more';
  more.setAttribute('aria-hidden', 'true');
  more.tabIndex = -1;
  const drawing = iconOf('more_horizontal');
  if (drawing) more.append(drawing);
  return more;
}

function withActions(page: Document, row: HTMLElement, item: GivenResult, iconOf: IconOf) {
  row.dataset.actions = JSON.stringify(item.actions);
  const place = page.createElement('div');
  place.append(row, moreOf(page, iconOf));
  return place;
}

function resultOf(page: Document, item: GivenResult, look: ResultLook): HTMLElement {
  const { iconOf, hasActions, hasEnter, mac } = look;
  const row = rowOf(page, item);
  row.dataset.part = 'result';
  row.setAttribute('role', 'option');
  row.setAttribute('aria-selected', 'false');
  row.tabIndex = -1;
  const shortcuts = resultShortcuts(item, hasActions);
  if (shortcuts !== undefined) row.setAttribute('aria-keyshortcuts', shortcuts);
  if (item.filter !== undefined) row.dataset.filter = item.filter;
  const icon = item.icon === undefined ? undefined : iconOf(item.icon);
  const words = page.createElement('span');
  words.dataset.part = 'words';
  words.append(part(page, 'name', item.label));
  if (item.mark !== undefined && item.markLabel !== undefined) {
    const hidden = page.createElement('span');
    hidden.className = 'ui-visually-hidden';
    hidden.textContent = item.markLabel;
    words.append(' ', hidden);
  }
  if (item.context !== undefined) {
    const divider = part(page, 'divider', '·');
    divider.setAttribute('aria-hidden', 'true');
    words.append(' ', divider, ' ', part(page, 'context', item.context));
  }
  row.append(...(icon ? [icon] : []), ...markOf(page, item), words);
  if (item.endText !== undefined) row.append(' ', part(page, 'end', item.endText));
  row.append(...keySetsOf(item).map((set) => keysOf(page, set, mac)));
  if (hasEnter) row.append(enterOf(page));
  return hasActions && item.actions ? withActions(page, row, item, iconOf) : row;
}

export const resultNodes = (
  page: Document,
  groups: readonly SearchGroup[],
  look: ResultLook,
): HTMLElement[] =>
  givenProps({ groups: listOf(searchGroup) }, { groups }).groups.map(({ label, items }) => {
    const group = page.createElement('div');
    group.dataset.part = 'group';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', label);
    const heading = part(page, 'group-label', label);
    heading.setAttribute('aria-hidden', 'true');
    const safe = items.filter(({ href }) => href === undefined || isSafe(href, page.baseURI));
    group.append(heading, ...safe.map((item) => resultOf(page, item, look)));
    return group;
  });
