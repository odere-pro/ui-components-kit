import { tableChoices } from '@odere-pro/ui-components-kit-core';
import { sorted } from './stores.ts';

const nameOf = (row: Element): string => row.querySelector('th')?.textContent.trim() ?? '';

export const sortsRows = (page: ParentNode & EventTarget): (() => void) => {
  const boxOf = (event: Event): HTMLElement | null =>
    event.target instanceof Element
      ? event.target.closest<HTMLElement>('.ui-table[data-sorts-rows]')
      : null;
  const onSort = (event: Event): void => {
    const box = boxOf(event);
    const body = box?.querySelector('tbody');
    if (!box || !body) return;
    const { detail } = event as CustomEvent<tableChoices.TableSort>;
    const rows = new Map([...body.children].map((row) => [nameOf(row), row]));
    body.append(...sorted(detail).flatMap(({ name }) => rows.get(name) ?? []));
    tableChoices.showSort(box, detail);
  };
  const onChoose = (event: Event): void => {
    const box = boxOf(event);
    if (box) tableChoices.showCurrentRow(box, (event as CustomEvent<{ row: number }>).detail.row);
  };
  page.addEventListener('changeSort', onSort);
  page.addEventListener('chooseRow', onChoose);
  return () => {
    page.removeEventListener('changeSort', onSort);
    page.removeEventListener('chooseRow', onChoose);
  };
};
