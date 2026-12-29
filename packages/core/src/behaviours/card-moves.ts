import { cardText } from '../contracts/components/CardGrid.ts';
import { movedItems } from '../contracts/moved-items.ts';
import { bindEach, bindOnce } from './shared/bind.ts';
import { cardDrag } from './shared/card-drag.ts';
import { giveFocus, stopHeldKey } from './shared/held-key.ts';
import { dropMessage, say } from './shared/status.ts';

export type CardMove = { value: string; from: number; to: number };
export type CardRemove = { value: string };

export type ShowOrder = (values: string[]) => void;

export const keyboard = [
  { key: 'Enter, Space on "earlier" or "later"', does: 'Moves the card by 1 place' },
  { key: 'Enter, Space on "remove"', does: 'Removes the card and goes to the next one' },
  { key: 'Escape', does: 'Ends a drag, and the card stays at its old place' },
];

const cellsOf = (grid: HTMLElement): HTMLElement[] => [
  ...grid.querySelectorAll<HTMLElement>(':scope > [data-part="cell"]'),
];

const valuesOf = (cells: readonly HTMLElement[]): string[] =>
  cells.map(({ dataset }) => dataset.value ?? '');

const nameOf = (cell: HTMLElement): string =>
  cell.querySelector(':scope > [data-part="tools"] > span')?.textContent.trim() ?? '';

const buttonOf = (cell: HTMLElement | undefined, part: string): HTMLElement | null | undefined =>
  cell?.querySelector<HTMLElement>(`:scope > [data-part="tools"] > [data-part="${part}"]`);

function setEnd(button: HTMLElement | null | undefined, isEnd: boolean): void {
  if (isEnd) button?.setAttribute('aria-disabled', 'true');
  else button?.removeAttribute('aria-disabled');
}

const orderCells =
  (grid: HTMLElement): ShowOrder =>
  (values) => {
    const cells = cellsOf(grid);
    for (const cell of cells) if (!values.includes(cell.dataset.value ?? '')) cell.remove();
    values.forEach((value, i) => {
      const cell = cells.find(({ dataset }) => dataset.value === value);
      const now = cellsOf(grid)[i];
      if (cell && now !== cell) grid.insertBefore(cell, now ?? null);
      setEnd(buttonOf(cell, 'earlier'), i === 0);
      setEnd(buttonOf(cell, 'later'), i === values.length - 1);
    });
  };

export function bindCardGrid(root: HTMLElement, showOrder?: ShowOrder): () => void {
  return bindOnce(root, () => {
    const grid = root.querySelector<HTMLElement>(':scope > [data-part="grid"]');
    const place = root.querySelector<HTMLElement>(':scope > [data-part="place"]');
    if (!grid || !place) return undefined;
    const status = root.querySelector<HTMLElement>(':scope > [data-part="status"]');
    const show = showOrder ?? orderCells(grid);
    const cells = (): HTMLElement[] => cellsOf(grid);

    const send = (type: string, detail: CardMove | CardRemove): boolean =>
      root.dispatchEvent(new CustomEvent(type, { bubbles: true, cancelable: true, detail }));

    const move = (cell: HTMLElement, to: number, held: Element | null): void => {
      const all = cells();
      const from = all.indexOf(cell);
      if (from < 0 || !(to in all) || to === from) return;
      const name = nameOf(cell);
      if (!send('moveCard', { value: cell.dataset.value ?? '', from, to })) return;
      show(movedItems(valuesOf(all), from, to));
      if (held instanceof HTMLElement && root.contains(held)) giveFocus(held);
      const text = cardText(root.dataset.moved, name)
        .replaceAll('{place}', String(to + 1))
        .replaceAll('{total}', String(all.length));
      say(status, text);
    };

    const remove = (cell: HTMLElement): void => {
      const all = cells();
      const at = all.indexOf(cell);
      const next = all[at + 1] ?? all[at - 1];
      const name = nameOf(cell);
      if (!send('removeCard', { value: cell.dataset.value ?? '' })) return;
      show(valuesOf(all.filter((other) => other !== cell)));
      const button = buttonOf(next, 'remove');
      if (button) giveFocus(button);
      say(status, cardText(root.dataset.removed, name));
    };

    const drag = cardDrag({
      root,
      grid,
      place,
      cells,
      drop: (cell, to) => move(cell, to, root.ownerDocument.activeElement),
    });

    const partAt = (event: Event, selector: string) => {
      const part = event.target instanceof Element ? event.target.closest(selector) : null;
      const cell = part?.closest<HTMLElement>('[data-part="cell"]');
      return part && cell?.parentElement === grid ? { part, cell } : undefined;
    };

    const onClick = (event: MouseEvent): void => {
      const found = partAt(event, '[data-part="tools"] > button');
      if (!found || drag.endsWith(event)) return;
      const { part, cell } = found;
      if (part.getAttribute('aria-disabled') === 'true') return;
      if (part.matches('[data-part="remove"]')) return remove(cell);
      const step = part.matches('[data-part="earlier"]') ? -1 : 1;
      move(cell, cells().indexOf(cell) + step, part);
    };
    const onKey = (event: KeyboardEvent): void => {
      if (partAt(event, '[data-part="tools"] > button')) stopHeldKey(event);
    };
    const onDown = (event: PointerEvent): void => {
      const found = partAt(event, '[data-part="tools"]');
      if (found) drag.start(event, found.cell);
    };

    const life = new AbortController();
    const { signal } = life;
    root.addEventListener('click', onClick, { signal });
    root.addEventListener('keydown', onKey, { signal });
    root.addEventListener('pointerdown', onDown, { signal });
    return () => {
      life.abort();
      drag.stop();
      dropMessage(status);
    };
  });
}

export const bindCardGrids = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-card-grid]', (root) => bindCardGrid(root));
