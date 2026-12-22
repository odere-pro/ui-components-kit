export const keyboard = [
  { key: 'Enter, Space', does: 'Presses the focused chip and shows its rows' },
];

export const shows = (tags: string, filter: string): boolean =>
  filter === '' || tags.split(/\s+/).includes(filter);

export const countText = (template: string, shown: number, total: number): string =>
  template.replace('{shown}', String(shown)).replace('{total}', String(total));

export function bindFilters(bar: HTMLElement, rows: readonly HTMLElement[]): () => void {
  const buttons = [...bar.querySelectorAll<HTMLElement>('[data-value]')];
  const count = bar.querySelector('output');
  const apply = (pressed: HTMLElement): void => {
    const filter = pressed.dataset.value ?? '';
    buttons.forEach((button) => button.setAttribute('aria-pressed', String(button === pressed)));
    let shown = 0;
    for (const row of rows) {
      row.hidden = !shows(row.dataset.tags ?? '', filter);
      shown += row.hidden ? 0 : 1;
    }
    if (count) count.textContent = countText(bar.dataset.count ?? '', shown, rows.length);
  };
  const listeners = buttons.map((button) => {
    const onClick = (): void => apply(button);
    button.addEventListener('click', onClick);
    return () => button.removeEventListener('click', onClick);
  });
  if (buttons[0]) apply(buttons[0]);
  return () => listeners.forEach((remove) => remove());
}
