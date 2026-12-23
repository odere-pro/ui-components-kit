import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  bindSearchDialog,
  bindSearchDialogs,
  closeSearch,
  keyboard,
  openSearch,
  showMessage,
  showResults,
} from './search-dialog.ts';
import { ctrlK, element, frame, press, setup } from '../test/search-page.ts';

describe('SearchDialog: a search window over the page', () => {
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

  it('shows the button in place of the link, with its keys, and puts all back when it stops', () => {
    const { root } = setup();
    const end = bindSearchDialog(root);
    const trigger = element('#trigger');
    expect(trigger.hidden).toBe(false);
    expect(trigger.getAttribute('aria-keyshortcuts')).toBe('Control+K');
    expect(element('kbd[data-ui-mac="true"]').hidden).toBe(true);
    expect(element('a[href="/find"]').hidden).toBe(true);
    openSearch(root);
    end();
    expect(root.querySelector('dialog')?.open).toBe(false);
    expect(trigger.hidden).toBe(true);
    expect(element('a[href="/find"]').hidden).toBe(false);
    expect(ctrlK().defaultPrevented).toBe(false);
  });

  it('shows the Command key on a Mac, and leaves Ctrl+K to the text field there', () => {
    vi.spyOn(navigator, 'platform', 'get').mockReturnValue('MacIntel');
    const { root, layer } = setup();
    stop = bindSearchDialog(root);
    expect(element('#trigger').getAttribute('aria-keyshortcuts')).toBe('Meta+K');
    expect(element('kbd[data-ui-mac="true"]').hidden).toBe(false);
    expect(ctrlK().defaultPrevented).toBe(false);
    press('k', { metaKey: true });
    expect(layer.open).toBe(true);
  });

  it('opens from a field of the page, and the same keys close it and give the focus back', () => {
    const { layer } = setup();
    stop = bindSearchDialogs(document);
    element('#other').focus();
    expect(ctrlK().defaultPrevented).toBe(true);
    expect(layer.open).toBe(true);
    expect(document.activeElement?.id).toBe('field');
    ctrlK();
    expect(layer.open).toBe(false);
    expect(document.activeElement?.id).toBe('other');
  });

  it('goes back to the button when the first place of the focus is gone', () => {
    const { root } = setup();
    stop = bindSearchDialog(root);
    element('#other').focus();
    openSearch(root);
    element('#other').remove();
    closeSearch(root);
    expect(document.activeElement?.id).toBe('trigger');
  });

  it('does not take the keys of the page, of an input method or of a second modal', () => {
    const { layer } = setup();
    stop = bindSearchDialogs(document);
    const other = element('#other');
    other.focus();
    expect(ctrlK({ isComposing: true }).defaultPrevented).toBe(false);
    expect(ctrlK({ keyCode: 229 }).defaultPrevented).toBe(false);
    expect(ctrlK({ shiftKey: true }).defaultPrevented).toBe(false);
    expect(press('k').defaultPrevented).toBe(false);
    other.addEventListener('keydown', (event) => event.preventDefault(), { once: true });
    ctrlK();
    const modal = document.createElement('dialog');
    modal.setAttribute('open', '');
    modal.matches = () => true;
    document.body.append(modal);
    expect(ctrlK().defaultPrevented).toBe(false);
    expect(layer.open).toBe(false);
  });

  it('stays closed when its place on the page does not show', () => {
    const { root, layer } = setup();
    stop = bindSearchDialog(root);
    root.checkVisibility = () => false;
    expect(ctrlK().defaultPrevented).toBe(false);
    expect(layer.open).toBe(false);
  });

  it('leaves the keys to the page after its part is gone, also when it was open', () => {
    const { root } = setup();
    stop = bindSearchDialog(root);
    openSearch(root);
    root.remove();
    expect(ctrlK().defaultPrevented).toBe(false);
  });

  it('finds the key on a keyboard with other letters, and a held key acts 1 time', () => {
    const { layer } = setup();
    stop = bindSearchDialogs(document);
    press('л', { ctrlKey: true, code: 'KeyK' });
    expect(layer.open).toBe(true);
    expect(ctrlK({ repeat: true }).defaultPrevented).toBe(true);
    expect(layer.open).toBe(true);
  });

  it('has no keys when the shortcut is off', () => {
    const { layer } = setup('');
    stop = bindSearchDialogs(document);
    expect(ctrlK().defaultPrevented).toBe(false);
    expect(element('#trigger').hasAttribute('aria-keyshortcuts')).toBe(false);
    element('#trigger').click();
    expect(layer.open).toBe(true);
  });

  it('filters by text and type, marks the first match and says the count', async () => {
    const { root, field, shown, write, list } = setup();
    stop = bindSearchDialog(root);
    openSearch(root);
    expect(field.hasAttribute('aria-activedescendant')).toBe(false);
    write('order');
    expect(shown()).toEqual(['Order 1042', 'New order']);
    expect(list.querySelector('[aria-selected="true"]')?.textContent).toBe('Order 1042');
    await frame();
    expect(element('[role="status"]').textContent).toBe('Results: 2');
    write('');
    element('[role="toolbar"] [data-value="store"]').click();
    expect(shown()).toEqual(['Uppsala']);
    write('order');
    expect(element('[data-part="message"]').textContent).toBe('Nothing');
    expect(list.hidden).toBe(true);
    expect(field.getAttribute('aria-expanded')).toBe('false');
  });

  it('keeps the text for the next time and selects it', () => {
    const { root, layer, field, write } = setup();
    stop = bindSearchDialog(root);
    openSearch(root);
    write('order');
    layer.dispatchEvent(new Event('cancel', { cancelable: true }));
    expect(layer.open).toBe(false);
    openSearch(root);
    expect(field.value).toBe('order');
    expect([field.selectionStart, field.selectionEnd]).toEqual([0, 5]);
  });

  it('closes before it sends an action, so the page can open its own window', () => {
    const { root, layer, events } = setup();
    stop = bindSearchDialog(root);
    element('#trigger').click();
    root.addEventListener('choose', () => {
      expect(layer.open).toBe(false);
      expect(document.activeElement?.id).toBe('trigger');
    });
    press('ArrowUp');
    press('Enter');
    expect(events).toEqual([['choose', { value: 'new' }]]);
  });

  it('closes for a link with no event, and stays open for a link in a new tab', () => {
    const { root, layer, events, list } = setup();
    stop = bindSearchDialog(root);
    openSearch(root);
    const link = list.querySelector('a') as HTMLElement;
    link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, metaKey: true }));
    expect(layer.open).toBe(true);
    link.click();
    expect(layer.open).toBe(false);
    expect(events).toEqual([]);
  });

  it('closes on the close button and on a press next to the window, not on a drag out of it', () => {
    const { root, layer, field } = setup();
    stop = bindSearchDialog(root);
    openSearch(root);
    field.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    layer.click();
    expect(layer.open).toBe(true);
    layer.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    layer.click();
    expect(layer.open).toBe(false);
    openSearch(root);
    element('dialog [data-value="dismiss"]').click();
    expect(layer.open).toBe(false);
  });

  it('gives the focus back when the browser closes the window', () => {
    const { root, layer } = setup();
    stop = bindSearchDialog(root);
    element('#trigger').click();
    layer.close();
    expect(document.activeElement?.id).toBe('trigger');
  });

  it('moves between the filters with the arrow keys, and Down goes back to the results', () => {
    const { root, list } = setup();
    stop = bindSearchDialog(root);
    openSearch(root);
    const [all, stores] = root.querySelectorAll<HTMLElement>('[role="toolbar"] button');
    all?.focus();
    press('ArrowRight');
    expect(document.activeElement).toBe(stores);
    expect([all?.tabIndex, stores?.tabIndex]).toEqual([-1, 0]);
    press('ArrowRight');
    expect(document.activeElement).toBe(all);
    press('ArrowLeft');
    expect(document.activeElement).toBe(stores);
    press('Home');
    press('End');
    press('a');
    expect(document.activeElement).toBe(stores);
    press('ArrowDown');
    expect(document.activeElement?.id).toBe('field');
    expect(list.querySelector('[aria-selected="true"]')?.textContent).toBe('Order 1042');
  });

  it('binds nothing with no list, and its page functions then do nothing', () => {
    const { root, list, layer } = setup();
    list.remove();
    stop = bindSearchDialog(root);
    openSearch(root);
    showResults(root, []);
    showMessage(root, 'x');
    closeSearch(root);
    expect(layer.open).toBe(false);
    expect(element('#trigger').hidden).toBe(true);
  });

  it('gives its keys for the documents', () => {
    expect(keyboard.map(({ key }) => key)).toContain('Escape');
  });
});
