import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bindSearchDialog, openSearch, showResults } from './search-dialog.ts';
import { element, endRow, frame, press, setup } from '../test/search-page.ts';

const focused = () => document.activeElement?.id;
const pressed = () => element('[role="toolbar"] [aria-pressed="true"]').textContent;
const marked = () => document.querySelector('[aria-selected="true"]')?.textContent;

describe('SearchDialog: the filters and the message from the keyboard', () => {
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

  const opened = (data = 'data-filter-keys', end = '') => {
    const page = setup(`data-shortcut="k" ${data}`, { end });
    stop = bindSearchDialog(page.root);
    element('#other').focus();
    openSearch(page.root);
    return page;
  };

  it('turns on the next and the previous filter with an empty field, and goes round', async () => {
    const { shown, events } = opened();
    expect(press('ArrowRight').defaultPrevented).toBe(true);
    expect([pressed(), focused(), shown()]).toEqual(['Stores', 'field', ['Uppsala']]);
    await frame();
    expect(element('[role="status"]').textContent).toBe('Stores. Results: 1');
    press('ArrowRight');
    expect(pressed()).toBe('All');
    press('ArrowLeft');
    expect(pressed()).toBe('Stores');
    expect(events.map(([, detail]) => detail)).toEqual([
      { text: '', filter: 'store' },
      { text: '', filter: '' },
      { text: '', filter: 'store' },
    ]);
  });

  it('says the filter while it waits for the results of a server', async () => {
    opened('data-filter-keys data-remote');
    press('ArrowRight');
    await frame();
    expect(element('[role="status"]').textContent).toBe('Stores. Loading');
  });

  it('moves in the text, and changes the filter only at its start and at its end', () => {
    const { field, write } = opened();
    write('order');
    field.setSelectionRange(2, 2);
    expect(press('ArrowRight').defaultPrevented).toBe(false);
    expect(press('ArrowLeft').defaultPrevented).toBe(false);
    field.setSelectionRange(0, 5);
    expect(press('ArrowRight').defaultPrevented).toBe(false);
    field.setSelectionRange(5, 5);
    expect(press('ArrowLeft').defaultPrevented).toBe(false);
    expect(pressed()).toBe('All');
    press('ArrowRight');
    expect(pressed()).toBe('Stores');
    field.setSelectionRange(0, 0);
    press('ArrowLeft');
    expect(pressed()).toBe('All');
  });

  it('leaves a held key and a key with a modifier to the browser', () => {
    opened();
    const keys = ['shiftKey', 'altKey', 'ctrlKey', 'metaKey', 'repeat', 'isComposing'];
    for (const key of keys)
      expect(press('ArrowRight', { [key]: true }).defaultPrevented, key).toBe(false);
    expect(pressed()).toBe('All');
  });

  it('goes to the next filter with Left from right to left', () => {
    const { field, write } = opened();
    field.style.direction = 'rtl';
    write('u');
    field.setSelectionRange(1, 1);
    expect(press('ArrowRight').defaultPrevented).toBe(false);
    press('ArrowLeft');
    expect(pressed()).toBe('Stores');
  });

  it('goes to the filter that is on with / in an empty field, and back with the sign', () => {
    const { field, write, events } = opened();
    press('ArrowRight');
    expect(press('/', { shiftKey: true }).defaultPrevented).toBe(true);
    expect(document.activeElement?.textContent).toBe('Stores');
    expect(press('/', { repeat: true }).defaultPrevented).toBe(true);
    expect(document.activeElement?.textContent).toBe('Stores');
    expect(press('/').defaultPrevented).toBe(true);
    expect([focused(), field.value]).toEqual(['field', '/']);
    expect(events.at(-1)).toEqual(['searchText', { text: '/', filter: 'store' }]);
    expect(press('/').defaultPrevented).toBe(false);
    write('');
    expect(press('/', { repeat: true }).defaultPrevented).toBe(false);
  });

  it('opens with the first / and goes to the filters with the second one', () => {
    const { root, layer, field } = setup('data-slash-key data-filter-keys');
    stop = bindSearchDialog(root);
    press('/');
    press('/', { repeat: true });
    expect([layer.open, focused(), field.value]).toEqual([true, 'field', '']);
    press('/');
    expect(document.activeElement?.textContent).toBe('All');
  });

  it('leaves the arrows, / and Tab to the browser with none of the props', () => {
    opened('');
    for (const key of ['ArrowRight', 'ArrowLeft', '/', 'Tab'])
      expect(press(key).defaultPrevented, key).toBe(false);
    expect(pressed()).toBe('All');
  });

  it('marks the first result at once with `data-mark-first`, also after new results', () => {
    const { root } = opened('data-mark-first');
    expect(marked()).toBe('Order 1042');
    showResults(root, [{ label: 'Stores', items: [{ label: 'Lund', href: '/stores/3' }] }]);
    expect(element('[aria-selected="true"] [data-part="name"]').textContent).toBe('Lund');
    expect(element('[aria-selected="true"] [data-part="enter"]').textContent).toBe('↵');
  });

  it('marks no result while it is closed, so new results look as the first ones', () => {
    const { root } = setup('data-mark-first');
    stop = bindSearchDialog(root);
    showResults(root, [{ label: 'Stores', items: [{ label: 'Lund', href: '/stores/3' }] }]);
    expect(marked()).toBeUndefined();
    openSearch(root);
    expect(element('[aria-selected="true"] [data-part="name"]').textContent).toBe('Lund');
  });

  it('closes on Tab, gives the focus back and then sends the text 1 time', () => {
    const { root, layer, write, events } = opened('', endRow);
    write('Count the orders');
    events.length = 0;
    const seen: unknown[] = [];
    root.addEventListener('compose', () => seen.push(layer.open, focused()));
    expect(press('Tab', { isComposing: true }).defaultPrevented).toBe(false);
    expect(press('Tab').defaultPrevented).toBe(true);
    expect(events).toEqual([['compose', { text: 'Count the orders' }]]);
    expect(seen).toEqual([false, 'other']);
  });

  it('sends the text from its Button too, also an empty one', () => {
    const { layer, events } = opened('', endRow);
    element('#compose').click();
    expect(layer.open).toBe(false);
    expect(events).toEqual([['compose', { text: '' }]]);
  });

  it('goes to the close button with Shift+Tab, so each control stays in reach', () => {
    const { layer, events } = opened('', endRow);
    expect(press('Tab', { shiftKey: true }).defaultPrevented).toBe(true);
    expect(document.activeElement?.textContent).toBe('Close');
    expect(press('Tab').defaultPrevented).toBe(false);
    expect([layer.open, events]).toEqual([true, []]);
  });
});
