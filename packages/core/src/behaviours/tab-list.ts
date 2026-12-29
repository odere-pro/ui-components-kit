import { bindEach, bindOnce } from './shared/bind.ts';
import { firstControl } from './shared/controls.ts';
import { stopHeldKey } from './shared/held-key.ts';
import { tabPanels } from './shared/tab-panels.ts';
import { stepOf, tabRow } from './shared/tab-row.ts';

export const keyboard = [
  { key: 'Left Arrow, Right Arrow', does: 'Moves to the next tab in that direction and shows it' },
  { key: 'Home, End', does: 'Moves to the first or the last tab' },
  { key: 'Delete', does: 'Closes the tab, if the user can close it' },
  { key: 'Tab', does: 'Moves to the actions, then to the panel' },
];

const PARTS = { row: ':scope > [data-part="row"]', actions: ':scope > [data-part="actions"]' };

const itemOf = (target: EventTarget | null): HTMLElement | null =>
  target instanceof Element ? target.closest<HTMLElement>('[data-part="item"]') : null;

const tabOf = (item: HTMLElement | null): HTMLElement | null =>
  item?.querySelector<HTMLElement>(':scope > [data-part="tab"]') ?? null;

const isClosable = (tab: HTMLElement): boolean =>
  tab.getAttribute('aria-keyshortcuts') === 'Delete';

function bindLinks(row: HTMLElement): () => void {
  const readLinks = (): HTMLElement[] => [
    ...row.querySelectorAll<HTMLElement>('[data-part="tab"]'),
  ];
  const current = (): HTMLElement | null =>
    itemOf(row.querySelector('[data-part="tab"][aria-current="page"]'));
  const view = tabRow(row, () => {
    const item = itemOf(row.ownerDocument.activeElement) ?? current();
    if (item && row.contains(item)) view.reveal(item, 'instant');
  });
  const onFocus = (event: FocusEvent): void => {
    const item = itemOf(event.target);
    if (item) view.reveal(item);
  };
  const changes = new MutationObserver(() => {
    const item = current();
    view.watch(readLinks());
    if (item) view.reveal(item);
  });
  row.addEventListener('focusin', onFocus);
  view.watch(readLinks());
  changes.observe(row, { childList: true, subtree: true, attributeFilter: ['aria-current'] });
  return () => {
    changes.disconnect();
    row.removeEventListener('focusin', onFocus);
    view.stop();
  };
}

function bindPanels(root: HTMLElement, row: HTMLElement): () => void {
  const page = root.ownerDocument;
  const panels = tabPanels(page);
  const readTabs = (): HTMLElement[] => [...row.querySelectorAll<HTMLElement>('[role="tab"]')];
  let tabs = readTabs();
  let current = tabs.find((tab) => tab.getAttribute('aria-selected') === 'true');
  let given = root.dataset.current;
  let closing: HTMLElement | undefined;

  const reveal = (tab: HTMLElement | null | undefined, behavior?: ScrollBehavior): void => {
    const item = itemOf(tab ?? null);
    if (item) view.reveal(item, behavior);
  };
  const focusedTab = (): HTMLElement | undefined => tabs.find((tab) => tab === page.activeElement);
  const view = tabRow(row, () => reveal(focusedTab() ?? current, 'instant'));

  const show = (next: HTMLElement | undefined): void => {
    current = next;
    for (const tab of tabs) {
      tab.setAttribute('aria-selected', String(tab === current));
      tab.tabIndex = tab === current ? 0 : -1;
    }
    panels.show(tabs, current);
  };

  const send = (name: string, tab: HTMLElement, cancelable = false): boolean =>
    root.dispatchEvent(
      new CustomEvent(name, {
        bubbles: true,
        cancelable,
        detail: { value: tab.dataset.value ?? '' },
      }),
    );

  const choose = (tab: HTMLElement): void => {
    const isNew = tab !== current;
    if (isNew) show(tab);
    tab.focus({ preventScroll: true });
    if (isNew) send('chooseTab', tab);
  };

  const close = (tab: HTMLElement): void => {
    closing = tab === page.activeElement ? tab : undefined;
    if (!send('closeTab', tab, true)) closing = undefined;
  };

  const nearest = (
    old: readonly HTMLElement[],
    gone: HTMLElement | undefined,
  ): HTMLElement | undefined => {
    const at = gone ? old.indexOf(gone) : -1;
    const isLeft = (tab: HTMLElement): boolean => tabs.includes(tab);
    return old.slice(at + 1).find(isLeft) ?? old.slice(0, Math.max(at, 0)).findLast(isLeft);
  };

  const moveFocus = (old: readonly HTMLElement[]): void => {
    if (!closing || tabs.includes(closing)) return;
    const next = nearest(old, closing);
    closing = undefined;
    if (page.activeElement && page.activeElement !== page.body) return;
    const actions = root.querySelector<HTMLElement>(PARTS.actions);
    (next ?? (actions && firstControl(actions)))?.focus({ preventScroll: true });
  };

  const sync = (): void => {
    const old = tabs;
    tabs = readTabs();
    row.hidden = tabs.length === 0;
    const asked = root.dataset.current;
    const isAsked = asked !== given;
    given = asked;
    const named = isAsked ? tabs.find((tab) => tab.dataset.value === asked) : undefined;
    const before = current;
    const kept = tabs.find((tab) => tab.dataset.value === before?.dataset.value);
    show(named ?? kept ?? nearest(old, current) ?? tabs[0]);
    view.watch(tabs);
    if (current !== before) reveal(current);
    moveFocus(old);
  };

  const onKey = (event: KeyboardEvent): void => {
    stopHeldKey(event);
    const tab = focusedTab();
    if (!tab || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const step = stepOf(event.key, row);
    const at = tabs.indexOf(tab) + step;
    if (step !== 0) choose(tabs.at(at % tabs.length) ?? tab);
    else if (event.key === 'Home') choose(tabs[0] ?? tab);
    else if (event.key === 'End') choose(tabs.at(-1) ?? tab);
    else if (event.key === 'Delete' && isClosable(tab)) {
      if (!event.repeat) close(tab);
    } else return;
    event.preventDefault();
  };

  const isClose = (target: EventTarget | null): boolean =>
    target instanceof Element && target.closest('[data-part="close"]') !== null;

  const onClick = (event: MouseEvent): void => {
    const tab = tabOf(itemOf(event.target));
    if (!tab) return;
    if (isClose(event.target)) close(tab);
    else if (tab.contains(event.target as Node)) choose(tab);
  };

  const onDown = (event: MouseEvent): void => {
    const tab = tabOf(itemOf(event.target));
    if (isClose(event.target) || (event.button === 1 && tab && isClosable(tab)))
      event.preventDefault();
  };

  const onMiddle = (event: MouseEvent): void => {
    const tab = tabOf(itemOf(event.target));
    if (event.button !== 1 || !tab || !isClosable(tab)) return;
    event.preventDefault();
    close(tab);
  };

  const onFocus = (event: FocusEvent): void => reveal(tabOf(itemOf(event.target)));

  const changes = new MutationObserver(sync);
  row.addEventListener('keydown', onKey);
  row.addEventListener('click', onClick);
  row.addEventListener('mousedown', onDown);
  row.addEventListener('auxclick', onMiddle);
  row.addEventListener('focusin', onFocus);
  sync();
  reveal(current, 'instant');
  changes.observe(row, {
    childList: true,
    subtree: true,
    attributeFilter: ['id', 'aria-controls'],
  });
  changes.observe(root, { attributeFilter: ['data-current'] });
  return () => {
    changes.disconnect();
    row.removeEventListener('keydown', onKey);
    row.removeEventListener('click', onClick);
    row.removeEventListener('mousedown', onDown);
    row.removeEventListener('auxclick', onMiddle);
    row.removeEventListener('focusin', onFocus);
    view.stop();
    panels.stop();
    row.hidden = true;
  };
}

export function bindTabs(root: HTMLElement): () => void {
  return bindOnce(root, () => {
    const row = root.querySelector<HTMLElement>(PARTS.row);
    if (!row) return undefined;
    return row.getAttribute('role') === 'tablist' ? bindPanels(root, row) : bindLinks(row);
  });
}

export const bindEachTabs = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-tabs]', bindTabs);
