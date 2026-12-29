import { nextFrame } from './frame.ts';
import { isNote, noteOf } from './row-notes.ts';
import { bindEach, bindOnce } from './shared/bind.ts';
import { matchesText } from './shared/option-list.ts';
import { targetOf } from './shared/scroll-target.ts';

export const keyboard = [
  { key: 'Enter, Space', does: 'Presses the focused chip and shows its rows' },
];

export const shows = (values: string, filter: string): boolean =>
  filter === '' || values.split(/\s+/).includes(filter);

export const filterValues = (cells: readonly string[]): string =>
  cells
    .flatMap((cell) => cell.split(/\s+/))
    .filter((part) => part !== '')
    .join(' ');

export const countText = (template: string, shown: number, total: number, caption = ''): string =>
  template
    .replace('{shown}', () => String(shown))
    .replace('{total}', () => String(total))
    .replace('{caption}', () => caption);

type Rows = readonly HTMLElement[] | (() => readonly HTMLElement[]);
type SearchInput = () => HTMLInputElement | null;

const NAME = 'th, h1, h2, h3, h4, h5, h6';
const NOT_AN_ITEM = 'script, style, template';

const textOf = (element: Element): string => {
  const state = element.querySelector('[data-ui-note-state]')?.textContent ?? '';
  const text = element.textContent ?? '';
  return state === '' ? text : text.replace(state, '');
};

const nameOf = (item: HTMLElement): string =>
  item.dataset.name ?? textOf(item.querySelector(NAME) ?? item);

const setHidden = (item: HTMLElement, hidden: boolean): void => {
  item.hidden = hidden;
  const note = noteOf(item);
  if (note) note.hidden = hidden;
};

const isPlainClick = (event: MouseEvent): boolean =>
  !event.defaultPrevented &&
  event.button === 0 &&
  !(event.ctrlKey || event.metaKey || event.shiftKey || event.altKey);

const pageOf = (address: string): string => address.replace(/#.*$/, '');

export function bindFilters(
  bar: HTMLElement,
  rowsOf: Rows,
  captionOf = (): string => '',
  searchInput: SearchInput = () => null,
): () => void {
  const page = bar.ownerDocument;
  const buttons = [...bar.querySelectorAll<HTMLElement>('[data-value]')];
  const count = bar.querySelector('[role="status"]');
  let current = buttons[0];
  const read = (): readonly HTMLElement[] => (typeof rowsOf === 'function' ? rowsOf() : rowsOf);
  const apply = (): void => {
    const rows = read();
    const filter = current?.dataset.value ?? '';
    const text = searchInput()?.value ?? '';
    let shown = 0;
    for (const row of rows) {
      setHidden(
        row,
        !shows(row.dataset.values ?? '', filter) ||
          (text.trim() !== '' && !matchesText(nameOf(row), text)),
      );
      shown += row.hidden ? 0 : 1;
    }
    if (count)
      count.textContent = countText(bar.dataset.count ?? '', shown, rows.length, captionOf());
  };
  const press = (pressed: HTMLElement): void => {
    current = pressed;
    buttons.forEach((button) => button.setAttribute('aria-pressed', String(button === pressed)));
    apply();
  };
  const listeners = buttons.map((button) => {
    const onClick = (): void => press(button);
    button.addEventListener('click', onClick);
    return () => button.removeEventListener('click', onClick);
  });
  const onInput = ({ target }: Event): void => {
    if (target !== null && target === searchInput()) apply();
  };
  const onReset = ({ target }: Event): void => {
    if (target !== null && target === searchInput()?.form) nextFrame(apply);
  };
  const showTarget = (address: string): HTMLElement | undefined => {
    const target = targetOf(page, address);
    if (!target || !buttons[0]) return undefined;
    const row = read().find((item) => item.contains(target) || noteOf(item)?.contains(target));
    if (!row || shows(row.dataset.values ?? '', current?.dataset.value ?? '')) return undefined;
    press(buttons[0]);
    return target;
  };
  const onAddress = (): void => showTarget(page.URL)?.scrollIntoView();
  const onLink = (event: MouseEvent): void => {
    const link = event.target instanceof Element ? event.target.closest('a') : null;
    if (!(link instanceof HTMLAnchorElement) || link.target !== '' || !isPlainClick(event)) return;
    if (pageOf(link.href) === pageOf(page.URL)) showTarget(link.href);
  };
  const win = page.defaultView;
  win?.addEventListener('hashchange', onAddress, true);
  page.addEventListener('click', onLink);
  page.addEventListener('input', onInput);
  page.addEventListener('reset', onReset);
  if (current) press(current);
  return () => {
    listeners.forEach((remove) => remove());
    win?.removeEventListener('hashchange', onAddress, true);
    page.removeEventListener('click', onLink);
    page.removeEventListener('input', onInput);
    page.removeEventListener('reset', onReset);
  };
}

const elementOf = (root: HTMLElement, id: string | undefined): HTMLElement | null =>
  id === undefined || id === '' ? null : root.ownerDocument.getElementById(id);

export const filteredPart = (root: HTMLElement): HTMLElement | null =>
  elementOf(root, root.dataset.table ?? root.dataset.list);

const itemsOf = (part: HTMLElement, isList: boolean): HTMLElement[] =>
  isList
    ? [...part.querySelectorAll<HTMLElement>(`:scope > :not(${NOT_AN_ITEM})`)]
    : [...part.querySelectorAll<HTMLElement>('tbody tr')].filter(
        (row) => !isNote(row.closest('[data-part="detail-row"]')),
      );

const searchInputOf = (root: HTMLElement): HTMLInputElement | null => {
  const field = elementOf(root, root.dataset.searchField);
  return field instanceof HTMLInputElement ? field : (field?.querySelector('input') ?? null);
};

const isPartOfTable = (target: Node): boolean =>
  target instanceof Element && target.matches('table, tbody');

export const changesItems = (
  root: HTMLElement,
  { type, target }: MutationRecord,
  part: Element | null,
): boolean =>
  part?.contains(target) === true &&
  (type === 'attributes' ||
    target === part ||
    isPartOfTable(target) ||
    (searchInputOf(root)?.value ?? '').trim() !== '');

const labelledText = (part: HTMLElement): string =>
  (part.getAttribute('aria-labelledby') ?? '')
    .split(/\s+/)
    .map((id) => elementOf(part, id)?.textContent?.trim() ?? '')
    .filter((text) => text !== '')
    .join(' ');

const captionOf = (part: HTMLElement): string =>
  part.querySelector(':scope > caption')?.textContent?.trim() ||
  part.getAttribute('aria-label')?.trim() ||
  labelledText(part) ||
  part.id;

export function bindFilterBar(root: HTMLElement): () => void {
  return bindOnce(root, () => {
    const part = filteredPart(root);
    if (!part) return undefined;
    const isList = root.dataset.table === undefined;
    const items = (): HTMLElement[] => itemsOf(part, isList);
    const first = items();
    if (first.length > 0 && first.every(({ dataset }) => dataset.values === undefined))
      return undefined;
    const stop = bindFilters(
      root,
      items,
      () => captionOf(part),
      () => searchInputOf(root),
    );
    root.hidden = false;
    return () => {
      stop();
      items().forEach((item) => {
        setHidden(item, false);
      });
      root
        .querySelectorAll('[data-value]')
        .forEach((chip, i) => chip.setAttribute('aria-pressed', String(i === 0)));
      const count = root.querySelector('[role="status"]');
      if (count) count.textContent = '';
      root.hidden = true;
    };
  });
}

export const bindFilterBars = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-filter-bar]', bindFilterBar);
