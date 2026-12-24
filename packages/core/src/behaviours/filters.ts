import { bindEach, bindOnce } from './shared/bind.ts';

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

export function bindFilters(
  bar: HTMLElement,
  rowsOf: Rows,
  captionOf = (): string => '',
): () => void {
  const buttons = [...bar.querySelectorAll<HTMLElement>('[data-value]')];
  const count = bar.querySelector('[role="status"]');
  const apply = (pressed: HTMLElement): void => {
    const rows = typeof rowsOf === 'function' ? rowsOf() : rowsOf;
    const filter = pressed.dataset.value ?? '';
    buttons.forEach((button) => button.setAttribute('aria-pressed', String(button === pressed)));
    let shown = 0;
    for (const row of rows) {
      row.hidden = !shows(row.dataset.values ?? '', filter);
      shown += row.hidden ? 0 : 1;
    }
    if (count)
      count.textContent = countText(bar.dataset.count ?? '', shown, rows.length, captionOf());
  };
  const listeners = buttons.map((button) => {
    const onClick = (): void => apply(button);
    button.addEventListener('click', onClick);
    return () => button.removeEventListener('click', onClick);
  });
  if (buttons[0]) apply(buttons[0]);
  return () => listeners.forEach((remove) => remove());
}

export function bindFilterBar(root: HTMLElement): () => void {
  return bindOnce(root, () => {
    const id = root.dataset.table ?? '';
    const table = id === '' ? null : root.ownerDocument.getElementById(id);
    if (!table) return undefined;
    const rows = (): HTMLElement[] => [...table.querySelectorAll<HTMLElement>('tbody tr')];
    const first = rows();
    if (first.length > 0 && first.every(({ dataset }) => dataset.values === undefined))
      return undefined;
    const caption = (): string =>
      table.querySelector(':scope > caption')?.textContent?.trim() ||
      table.getAttribute('aria-label')?.trim() ||
      id;
    const stop = bindFilters(root, rows, caption);
    root.hidden = false;
    return () => {
      stop();
      rows().forEach((row) => {
        row.hidden = false;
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
