import { popoverPanel } from '@odere-pro/core';
import { bindExample } from '../shared/bind-example.ts';
import { controlOf } from '../shared/field-message.ts';
import { find } from '../shared/find.ts';

export const bindFilterInAPopover = bindExample('filter-in-a-popover', (root, signal) => {
  const popover = find(root, '[data-ui-popover]');
  const store = controlOf(root, 'store');
  const boxes = [...root.querySelectorAll<HTMLInputElement>('input[name="state"]')];
  const rows = [...root.querySelectorAll<HTMLElement>('tbody > tr')];

  const words = (): string[] => [
    ...(store.value === '' ? [] : [store.value]),
    ...boxes
      .filter(({ checked }) => checked)
      .map((box) => box.closest('label')?.textContent?.trim() ?? ''),
  ];

  const choices = () => ({ store: store.value, checked: boxes.map(({ checked }) => checked) });
  let shownChoices = choices();

  const putBack = (event: ToggleEvent): void => {
    if (event.newState !== 'open') return;
    store.value = shownChoices.store;
    boxes.forEach((box, index) => (box.checked = shownChoices.checked[index] ?? false));
  };

  const apply = (): void => {
    shownChoices = choices();
    const states = boxes.filter(({ checked }) => checked).map(({ value }) => value);
    for (const row of rows) {
      const inStore = store.value === '' || row.dataset.store === store.value;
      const inState = states.length === 0 || states.includes(row.dataset.state ?? '');
      row.hidden = !(inStore && inState);
    }
    const shown = rows.filter(({ hidden }) => !hidden).length;
    const all = String(rows.length);
    const filter = words();
    find(root, '[data-count]').textContent =
      filter.length === 0
        ? `${all} orders`
        : `${String(shown)} of ${all} orders: ${filter.join(', ')}`;
    popoverPanel.closePopover(popover);
  };

  const clear = (): void => {
    store.value = '';
    for (const box of boxes) box.checked = false;
    apply();
  };

  find(popover, '[data-part="panel"]').addEventListener('beforetoggle', putBack, { signal });
  find(root, 'button[data-value="apply"]').addEventListener('click', apply, { signal });
  find(root, 'button[data-value="clear"]').addEventListener('click', clear, { signal });
});
