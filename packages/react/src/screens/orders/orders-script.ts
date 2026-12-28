import { dialogOpening, toastMessages } from '@odere-pro/ui-components-kit-core';
import { bindExample } from '../../compositions/shared/bind-example.ts';
import { controlOf, find, giveTitleFocus } from '../../compositions/shared/find.ts';
import { nextSteps, type RowState } from './data.ts';

const plain = (text: string): string =>
  text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().trim();

const stateOf = (row: HTMLElement): RowState => row.dataset.state as RowState;
const boxOf = (row: ParentNode): HTMLInputElement => find(row, '[data-choose] input');
const numberOf = (row: HTMLElement): string => row.dataset.order ?? '';

const setState = (row: HTMLElement, state: RowState): void => {
  const steps = nextSteps[state];
  const box = boxOf(row);
  row.dataset.state = state;
  for (const badge of row.querySelectorAll<HTMLElement>('.ui-badge'))
    badge.hidden = badge.dataset.value !== state;
  for (const entry of row.querySelectorAll<HTMLElement>('[role="menuitem"]')) {
    const { value = '' } = entry.dataset;
    if (value === 'store' || steps.includes(value)) entry.removeAttribute('aria-disabled');
    else entry.setAttribute('aria-disabled', 'true');
  }
  box.disabled = steps.length === 0;
  box.checked &&= !box.disabled;
};

export const bindOrders = bindExample('orders', (root, signal) => {
  const toast = find(root, '[data-ui-toast]');
  const dialog = find<HTMLDialogElement>(root, '#cancel-order');
  const popover = find(root, '[data-ui-popover]');
  const query = controlOf(root, 'query');
  const store = controlOf(root, 'store');
  const states = [...popover.querySelectorAll<HTMLInputElement>('input[name="state"]')];
  const rows = [...root.querySelectorAll<HTMLElement>('tr[data-order]')];
  const all = boxOf(find(root, 'thead'));
  let asked: HTMLElement | undefined;
  let undo = (): void => undefined;

  const filterWords = (): string[] => [
    ...(store.value === '' ? [] : [store.value]),
    ...states
      .filter(({ checked }) => checked)
      .map((box) => box.closest('label')?.textContent?.trim() ?? ''),
    ...(query.value.trim() === '' ? [] : [`“${query.value.trim()}”`]),
  ];

  const fits = (row: HTMLElement): boolean => {
    const wanted = states.filter(({ checked }) => checked).map(({ value }) => value);
    const text = plain(`${numberOf(row)} ${row.dataset.store ?? ''}`);
    return (
      (store.value === '' || row.dataset.store === store.value) &&
      (wanted.length === 0 || wanted.includes(stateOf(row))) &&
      plain(query.value)
        .split(/\s+/)
        .every((word) => text.includes(word))
    );
  };

  const show = (): void => {
    for (const row of rows) {
      row.hidden = !fits(row);
      boxOf(row).checked &&= !row.hidden;
    }
    const shown = rows.filter(({ hidden }) => !hidden);
    const open = shown.map(boxOf).filter(({ disabled }) => !disabled);
    const chosen = open.filter(({ checked }) => checked).length;
    const words = filterWords();
    const count = `${String(rows.length)}\u00a0orders`;
    find(root, '[data-count]').textContent = [
      words.length === 0 ? count : `${String(shown.length)} of ${count}: ${words.join(', ')}`,
      ...(chosen === 0 ? [] : [`${String(chosen)}\u00a0chosen`]),
    ].join('. ');
    all.checked = open.length > 0 && chosen === open.length;
    all.indeterminate = chosen > 0 && chosen < open.length;
    all.disabled = open.length === 0;
    find(root, '[data-actions]').hidden = chosen === 0;
    find(root, 'button[data-value="clear"]').hidden = words.length === 0 || shown.length === 0;
    find(root, '.ui-table').hidden = shown.length === 0;
    find(root, '.ui-empty-state').hidden = shown.length > 0;
  };

  const giveFocus = (row: HTMLElement): void => {
    if (row.hidden) giveTitleFocus(find(root, '#week > h2'));
    else find(row, '.ui-menu > button').focus();
  };

  const change = (changed: HTMLElement[], state: RowState, words: string): void => {
    const [first] = changed;
    if (first === undefined) return;
    const before = changed.map((row) => ({
      row,
      state: stateOf(row),
      checked: boxOf(row).checked,
    }));
    changed.forEach((row) => setState(row, state));
    show();
    giveFocus(first);
    undo = () => {
      for (const { row, state: old, checked } of before) {
        setState(row, old);
        boxOf(row).checked = checked;
      }
      show();
      giveFocus(first);
    };
    const name =
      changed.length === 1 ? `Order ${numberOf(first)} is` : `${String(changed.length)} orders are`;
    toastMessages.showToast(toast, { message: `${name} ${words}`, actionLabel: 'Undo' });
  };

  const ask = (row: HTMLElement): void => {
    asked = row;
    find(dialog, '[data-part="title"]').textContent = `Cancel order ${numberOf(row)}?`;
    find(dialog, '[data-part="text"]').textContent =
      `${row.dataset.store ?? ''} stops the work on it, and the customer gets ${row.dataset.total ?? ''} back.`;
    dialogOpening.openDialog(dialog, find(row, '.ui-menu > button'));
  };

  const showAll = (): void => {
    query.value = '';
    store.value = '';
    states.forEach((box) => (box.checked = false));
    show();
    query.focus();
  };

  const choose = (value: string, row: HTMLElement): void => {
    if (value === 'packing') change([row], 'packing', 'in packing');
    if (value === 'sent') change([row], 'sent', 'marked as sent');
    if (value === 'cancel') ask(row);
    if (value !== 'store') return;
    store.value = row.dataset.store ?? '';
    show();
  };

  const chosenRows = (): HTMLElement[] => rows.filter((row) => boxOf(row).checked);

  const presses: Record<string, () => void> = {
    clear: showAll,
    sent: () => change(chosenRows(), 'sent', 'marked as sent'),
    none: () => {
      const chosen = chosenRows();
      chosen.forEach((row) => (boxOf(row).checked = false));
      show();
      if (chosen[0]) boxOf(chosen[0]).focus();
    },
  };

  rows.forEach((row) => setState(row, stateOf(row)));
  show();

  query.addEventListener('input', show, { signal });
  root.addEventListener(
    'change',
    ({ target }) => {
      if (target === all)
        for (const row of rows)
          boxOf(row).checked = all.checked && !row.hidden && !boxOf(row).disabled;
      show();
    },
    { signal },
  );
  root.addEventListener(
    'click',
    ({ target }) => {
      const button = (target as HTMLElement).closest<HTMLElement>('.orders .ui-button[data-value]');
      presses[button?.dataset.value ?? '']?.();
    },
    { signal },
  );
  root.addEventListener(
    'choose',
    (event) => {
      const row = (event.target as HTMLElement).closest<HTMLElement>('tr[data-order]');
      if (row) choose((event as CustomEvent<{ value: string }>).detail.value, row);
    },
    { signal },
  );
  root.addEventListener('start', showAll, { signal });
  dialog.addEventListener(
    'confirm',
    () => {
      const row = asked;
      if (row === undefined) return;
      const close = (): void => change([row], 'cancelled', 'cancelled');
      dialog.addEventListener('close', close, { once: true, signal });
    },
    { signal },
  );
  toast.addEventListener('action', () => undo(), { signal });
});
