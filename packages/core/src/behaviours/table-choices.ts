import { stopHeldKey } from './shared/held-key.ts';
import { rootsOf } from './shared/bind.ts';
import { isNote } from './row-notes.ts';

export const keyboard = [
  { key: 'Tab', does: 'Moves to the next column name or the next row name' },
  { key: 'Enter, Space', does: 'Sorts by the focused column, or chooses the focused row' },
];

export type SortDirection = 'ascending' | 'descending';
export type TableSort = { readonly column: number; readonly direction: SortDirection };
export type RowChoice = { readonly row: number };

const SORT = 'button[data-ui-sort]';
const ROW = 'button[data-ui-choose-row]';
const CONTROL = 'a[href], button, input, select, textarea, label, summary, dialog, [popover]';

const bound = new WeakSet<HTMLElement>();

const tableOf = (root: HTMLElement): HTMLElement =>
  root.matches('table') ? root : (root.querySelector<HTMLElement>(':scope > table') ?? root);

const headsOf = (table: HTMLElement): HTMLTableCellElement[] => [
  ...table.querySelectorAll<HTMLTableCellElement>(':scope > thead > tr > *'),
];

const rowsOf = (table: HTMLElement): HTMLElement[] =>
  [...table.querySelectorAll<HTMLElement>(':scope > tbody > tr')].filter((row) => !isNote(row));

const buttonsOf = (table: HTMLElement): HTMLButtonElement[] => [
  ...table.querySelectorAll<HTMLButtonElement>(
    `:scope > thead > tr > * > ${SORT}, :scope > tbody > tr > * > ${ROW}`,
  ),
];

const hasSelection = (row: HTMLElement): boolean => {
  const selection = row.ownerDocument.getSelection();
  return selection !== null && !selection.isCollapsed && selection.containsNode(row, true);
};

export function bindTableChoice(root: HTMLElement): () => void {
  const table = tableOf(root);
  if (bound.has(table)) return () => undefined;
  bound.add(table);
  const started = new Set<HTMLButtonElement>();

  const start = (): void => {
    for (const button of buttonsOf(table)) {
      if (started.has(button)) continue;
      started.add(button);
      button.disabled = false;
    }
  };

  const send = (type: string, detail: TableSort | RowChoice): void => {
    table.dispatchEvent(new CustomEvent(type, { bubbles: true, detail }));
  };

  const sortBy = (button: Element): void => {
    if (button.getAttribute('aria-disabled') === 'true') return;
    const heads = headsOf(table);
    const column = heads.findIndex((head) => head.contains(button));
    const isUp = heads[column]?.getAttribute('aria-sort') === 'ascending';
    send('changeSort', { column, direction: isUp ? 'descending' : 'ascending' });
  };

  const choose = (target: Element, event: MouseEvent): void => {
    const row = rowsOf(table).find((item) => item.contains(target));
    if (!row?.querySelector(`:scope > * > ${ROW}`)) return;
    const control = target.closest(CONTROL);
    const isOther = control !== null && row.contains(control) && !control.matches(ROW);
    if (isOther || (event.detail > 0 && hasSelection(row))) return;
    send('chooseRow', { row: rowsOf(table).indexOf(row) });
  };

  const onClick = (event: MouseEvent): void => {
    const { target } = event;
    if (event.defaultPrevented || !(target instanceof Element)) return;
    const button = target.closest(SORT);
    if (button && table.contains(button)) sortBy(button);
    else choose(target, event);
  };

  const onKey = (event: KeyboardEvent): void => {
    if (event.target instanceof Element && event.target.matches(`${SORT}, ${ROW}`))
      stopHeldKey(event);
  };

  const changes = new MutationObserver(start);
  start();
  changes.observe(table, { childList: true, subtree: true });
  table.addEventListener('click', onClick);
  table.addEventListener('keydown', onKey);
  let isBound = true;
  return () => {
    if (!isBound) return;
    isBound = false;
    changes.disconnect();
    table.removeEventListener('click', onClick);
    table.removeEventListener('keydown', onKey);
    for (const button of started) button.disabled = true;
    bound.delete(table);
  };
}

export const bindTableChoices = (scope: ParentNode): (() => void) => {
  const stops = rootsOf(scope, '.ui-table > table').map(bindTableChoice);
  return () => stops.forEach((stop) => stop());
};

export function showSort(root: HTMLElement, { column, direction }: TableSort): void {
  headsOf(tableOf(root)).forEach((head, index) => {
    if (index === column) head.setAttribute('aria-sort', direction);
    else head.removeAttribute('aria-sort');
  });
}

export function showCurrentRow(root: HTMLElement, current?: number): void {
  rowsOf(tableOf(root)).forEach((row, index) => {
    for (const part of [row, row.querySelector(`:scope > * > ${ROW}`)])
      if (index === current) part?.setAttribute('aria-current', 'true');
      else part?.removeAttribute('aria-current');
  });
}

export function setLoading(root: HTMLElement, loading: boolean): void {
  const box = root.closest<HTMLElement>('.ui-table') ?? root;
  const table = tableOf(box);
  if (loading) table.setAttribute('aria-busy', 'true');
  else table.removeAttribute('aria-busy');
  for (const button of table.querySelectorAll(SORT))
    if (loading) button.setAttribute('aria-disabled', 'true');
    else button.removeAttribute('aria-disabled');
  const status = box.querySelector<HTMLElement>(':scope > [data-part="status"]');
  if (status) status.textContent = loading ? (status.dataset.text ?? '') : '';
}
