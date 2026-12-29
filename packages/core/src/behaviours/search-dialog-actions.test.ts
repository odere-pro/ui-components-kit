import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bindSearchDialog, closeSearch, openSearch, showResults } from './search-dialog.ts';
import { element, endRow, orderActions, press, setup } from '../test/search-page.ts';

const groups = [
  {
    label: 'Open now',
    items: [
      { label: 'Order 1042', href: '/orders/1042', actions: orderActions },
      { label: 'Uppsala', href: '/stores/9' },
      { label: 'New order', value: 'new', actions: orderActions },
    ],
  },
];
const isOpen = () => element('[role="menu"]').hasAttribute('data-open');
const entries = () =>
  [...document.querySelectorAll<HTMLElement>('[role="menuitem"]')].map((entry) =>
    entry.textContent?.trim(),
  );
const altEnter = (options: KeyboardEventInit = {}) => press('Enter', { altKey: true, ...options });
const more = () => document.querySelectorAll<HTMLElement>('[data-part="more"]');

describe('SearchDialog: the actions of a result', () => {
  let stop = () => undefined as void;
  beforeEach(() => {
    vi.spyOn(navigator, 'platform', 'get').mockReturnValue('Linux x86_64');
  });
  afterEach(() => {
    stop();
    stop = () => undefined;
    vi.restoreAllMocks();
    document.body.replaceChildren();
  });

  const opened = (data = 'data-mark-first') => {
    const page = setup(data, { end: endRow });
    stop = bindSearchDialog(page.root);
    element('#other').focus();
    openSearch(page.root);
    showResults(page.root, groups);
    return page;
  };

  it('opens the list with Alt+Enter on the first entry, with the icons of the page', () => {
    opened();
    expect(altEnter().defaultPrevented).toBe(true);
    expect(isOpen()).toBe(true);
    expect(entries()).toEqual(['Copy the link', 'Give it to a store']);
    expect(document.activeElement?.textContent).toBe('Copy the link');
    expect(document.activeElement?.querySelector('svg')).not.toBeNull();
    press('ArrowDown');
    expect(document.activeElement?.textContent).toBe('Give it to a store');
    expect(element('#actions').getAttribute('aria-expanded')).toBe('true');
  });

  it('closes only the list on Escape, and the result stays marked', () => {
    const { layer, field } = opened();
    altEnter();
    const outer = vi.fn();
    layer.addEventListener('keydown', outer);
    expect(press('Escape').defaultPrevented).toBe(true);
    expect(outer).not.toHaveBeenCalled();
    expect([isOpen(), layer.open]).toEqual([false, true]);
    expect(document.activeElement).toBe(field);
    expect(element('[aria-selected="true"]').textContent).toContain('Order 1042');
  });

  it('does nothing for a result with no action, for no result or for a held key', () => {
    opened('');
    altEnter();
    expect(isOpen()).toBe(false);
    press('ArrowDown');
    altEnter({ repeat: true });
    expect(isOpen()).toBe(false);
    press('ArrowDown');
    expect(element('#actions').getAttribute('aria-disabled')).toBe('true');
    altEnter();
    element('#actions').click();
    expect(isOpen()).toBe(false);
    press('ArrowDown');
    expect(element('#actions').hasAttribute('aria-disabled')).toBe(false);
  });

  it.each([
    [0, { action: 'copy', href: '/orders/1042' }],
    [2, { action: 'copy', value: 'new' }],
  ])('closes the window before it sends the action of result %i', (at, detail) => {
    const { root, layer, events } = opened();
    const seen: unknown[] = [];
    root.addEventListener('chooseAction', () => seen.push(layer.open, document.activeElement?.id));
    for (let step = 0; step < at; step += 1) press('ArrowDown');
    altEnter();
    element('[role="menuitem"]').click();
    expect(events).toEqual([['chooseAction', detail]]);
    expect(seen).toEqual([false, 'other']);
    expect(isOpen()).toBe(false);
  });

  it('opens and closes the list from the button of a result, and marks that result', () => {
    const { layer, events } = opened('');
    const [, last] = more();
    last?.click();
    expect(isOpen()).toBe(true);
    expect(element('[aria-selected="true"]').textContent).toContain('New order');
    last?.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    last?.click();
    expect(isOpen()).toBe(false);
    expect([layer.open, events]).toEqual([true, []]);
  });

  it('opens and closes the list from the Button at the end, and on a press next to it', () => {
    const { layer } = opened();
    element('#actions').click();
    expect(isOpen()).toBe(true);
    element('#actions').click();
    expect(isOpen()).toBe(false);
    altEnter();
    layer.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    expect(isOpen()).toBe(false);
  });

  it('closes the list with the window, and with new results', () => {
    const { root } = opened();
    altEnter();
    closeSearch(root);
    expect(isOpen()).toBe(false);
    openSearch(root);
    altEnter();
    showResults(root, groups);
    expect(isOpen()).toBe(false);
  });

  it('writes the mark, its word, the button and the key of a result from data', () => {
    const { root } = opened('');
    const item = { label: 'Order 1039', href: '/orders/1039', actions: orderActions };
    const marked = { ...item, icon: 'home', mark: 'warn' as const, markLabel: 'Needs an answer' };
    showResults(root, [{ label: 'Open now', items: [marked] }]);
    const row = element('[role="option"]');
    expect(row.getAttribute('aria-keyshortcuts')).toBe('Alt+Enter');
    expect(row.querySelector('[data-part="mark"]')?.getAttribute('data-tone')).toBe('warn');
    expect(row.querySelector('.ui-visually-hidden')?.textContent).toBe('Needs an answer');
    const [button] = more();
    expect(row.contains(button ?? null)).toBe(false);
    expect([button?.getAttribute('aria-hidden'), button?.tabIndex]).toEqual(['true', -1]);
  });

  it('leaves the actions out when the window has no list for them', () => {
    const { root } = setup();
    stop = bindSearchDialog(root);
    openSearch(root);
    showResults(root, groups);
    expect(more()).toHaveLength(0);
    press('ArrowDown');
    expect(altEnter().defaultPrevented).toBe(false);
  });
});
