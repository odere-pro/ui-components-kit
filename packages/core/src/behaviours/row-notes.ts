import { bindEach, bindOnce } from './shared/bind.ts';
import { chevronIcon } from './shared/chevron-icon.ts';
import { say } from './shared/status.ts';
import { targetOf } from './shared/scroll-target.ts';

export const keyboard = [
  { key: 'Enter, Space', does: 'Opens the note of the focused row, or closes it when it is open' },
  { key: 'Escape', does: 'In a note: closes it and goes back to its row' },
];

type RowSigns = { chevron: SVGElement; state: HTMLElement };

const CONTROL =
  'a[href], button, input, select, textarea, label, summary, dialog, [popover], [tabindex]';

export const isNote = (row: Element | null): row is HTMLElement =>
  row instanceof HTMLElement && row.dataset.part === 'detail-row';

export const noteOf = (row: HTMLElement): HTMLElement | undefined => {
  const next = row.nextElementSibling;
  return !isNote(row) && isNote(next) ? next : undefined;
};

const wordsOf = ({ dataset }: HTMLElement) => ({
  closed: dataset.closedLabel?.trim() ?? '',
  open: dataset.openLabel?.trim() ?? '',
});

const bodiesOf = (table: HTMLElement): HTMLElement[] =>
  [...table.querySelectorAll<HTMLElement>(':scope > tbody')].filter((body) => {
    const { closed, open } = wordsOf(body);
    return closed !== '' && open !== '';
  });

const rowsOf = (table: HTMLElement): HTMLElement[] =>
  bodiesOf(table).flatMap((body) =>
    [...body.querySelectorAll<HTMLElement>(':scope > tr')].filter((row) => noteOf(row)),
  );

const newSigns = (page: Document): RowSigns => {
  const state = page.createElement('span');
  state.className = 'ui-visually-hidden';
  state.dataset.uiNoteState = '';
  return { chevron: chevronIcon(page), state };
};

const endsSelection = (row: HTMLElement): boolean => {
  const selection = row.ownerDocument.getSelection();
  return (
    selection !== null &&
    !selection.isCollapsed &&
    selection.toString() !== '' &&
    selection.containsNode(row, true)
  );
};

const isOnControl = (target: Element, row: HTMLElement): boolean => {
  const control = target.closest(CONTROL);
  return control !== null && control !== row && row.contains(control);
};

export function bindTableNotes(table: HTMLElement): () => void {
  return bindOnce(table, () => {
    if (bodiesOf(table).length === 0) return undefined;
    const page = table.ownerDocument;
    const win = page.defaultView;
    const signs = new Map<HTMLElement, RowSigns>();
    let waiting: HTMLElement | undefined;
    const status = page.createElement('span');
    status.className = 'ui-visually-hidden';
    status.setAttribute('role', 'status');
    table.after(status);

    const isOpen = (row: HTMLElement): boolean => noteOf(row)?.dataset.open !== undefined;

    const sayState = (row: HTMLElement, state: HTMLElement): void => {
      const body = row.parentElement;
      if (!body) return;
      const words = wordsOf(body);
      const text = isOpen(row) ? words.open : words.closed;
      if (state.textContent !== text) state.textContent = text;
    };

    const setOpen = (row: HTMLElement, open: boolean): void => {
      noteOf(row)?.toggleAttribute('data-open', open);
      const sign = signs.get(row);
      if (sign) sayState(row, sign.state);
    };

    const show = (row: HTMLElement): void => {
      waiting = undefined;
      for (const other of signs.keys()) setOpen(other, other === row);
    };

    const turn = (row: HTMLElement): void => {
      if (isOpen(row)) setOpen(row, false);
      else show(row);
      say(status, signs.get(row)?.state.textContent ?? '');
    };

    const goBack = (row: HTMLElement): void => {
      setOpen(row, false);
      row.focus();
    };

    const isAddressed = (row: HTMLElement): boolean =>
      row.id !== '' && targetOf(page, page.URL) === row;

    const mark = (row: HTMLElement): void => {
      const isNew = !signs.has(row);
      const sign = signs.get(row) ?? newSigns(page);
      signs.set(row, sign);
      row.tabIndex = 0;
      const cell = row.firstElementChild;
      if (cell?.firstChild !== sign.chevron) cell?.prepend(sign.chevron);
      if (cell && sign.state.parentElement !== cell) cell.append(sign.state);
      if (row.hidden) setOpen(row, false);
      else if ((isNew || row === waiting) && isAddressed(row)) show(row);
      sayState(row, sign.state);
    };

    const unmark = (row: HTMLElement): void => {
      setOpen(row, false);
      const sign = signs.get(row);
      sign?.chevron.remove();
      sign?.state.remove();
      signs.delete(row);
      row.removeAttribute('tabindex');
    };

    const read = (): void => {
      const rows = new Set(rowsOf(table));
      for (const row of [...signs.keys()]) if (!rows.has(row)) unmark(row);
      rows.forEach(mark);
    };

    const ownRow = (target: EventTarget | null): HTMLElement | undefined => {
      const row = target instanceof Element ? target.closest('tr') : null;
      return row instanceof HTMLElement && signs.has(row) ? row : undefined;
    };

    const rowOfNote = (target: EventTarget | null): HTMLElement | undefined =>
      target instanceof Node
        ? [...signs.keys()].find((row) => noteOf(row)?.contains(target))
        : undefined;

    const onClick = (event: MouseEvent): void => {
      const { target } = event;
      if (event.defaultPrevented || !(target instanceof Element)) return;
      const noted = rowOfNote(target);
      if (noted && target.closest('[data-value="dismiss"]')) return goBack(noted);
      const row = ownRow(target);
      if (!row || isOnControl(target, row) || endsSelection(row)) return;
      turn(row);
    };

    const onKey = (event: KeyboardEvent): void => {
      if (event.defaultPrevented || event.isComposing) return;
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      const { key, target } = event;
      if (key === 'Escape') {
        const noted = rowOfNote(target);
        if (!noted) return;
        event.preventDefault();
        return goBack(noted);
      }
      const row = ownRow(target);
      if (row !== target || !row || (key !== 'Enter' && key !== ' ')) return;
      event.preventDefault();
      if (!event.repeat) turn(row);
    };

    const onAddress = (): void => {
      const row = [...signs.keys()].find(isAddressed);
      waiting = row;
      if (row && !row.hidden) show(row);
    };

    const changes = new MutationObserver(() => {
      read();
      changes.takeRecords();
    });

    read();
    changes.observe(table, {
      attributeFilter: ['hidden', 'data-closed-label', 'data-open-label'],
      childList: true,
      subtree: true,
    });
    table.addEventListener('click', onClick);
    table.addEventListener('keydown', onKey);
    win?.addEventListener('hashchange', onAddress);
    return () => {
      changes.disconnect();
      table.removeEventListener('click', onClick);
      table.removeEventListener('keydown', onKey);
      win?.removeEventListener('hashchange', onAddress);
      [...signs.keys()].forEach(unmark);
      status.remove();
    };
  });
}

export const bindRowNotes = (scope: ParentNode): (() => void) =>
  bindEach(scope, '.ui-table > table', bindTableNotes);
