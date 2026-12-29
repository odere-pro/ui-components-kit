import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bindFilterBar } from './filters.ts';
import { bindSearchDialog, closeSearch, openSearch, showResults } from './search-dialog.ts';
import { ctrlK, element, press, setup } from '../test/search-page.ts';

const SLASH = 'data-shortcut="k" data-slash-key';
const focused = () => document.activeElement?.id;

describe('SearchDialog: the key / and the Buttons of the page', () => {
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

  const withOpeners = (id = 'shop') => {
    const page = setup();
    page.root.id = 'shop';
    element('#trigger').remove();
    page.root.insertAdjacentHTML(
      'beforebegin',
      `<button id="left" data-ui-search-open="${id}"><span>Find</span></button><button id="main" data-ui-search-open="${id}">Find</button>`,
    );
    stop = bindSearchDialog(page.root);
    return page;
  };

  it('opens with / on the page and writes no sign in the field', () => {
    const { root, layer } = setup(SLASH);
    stop = bindSearchDialog(root);
    expect(press('/', { shiftKey: true, code: 'Digit7' }).defaultPrevented).toBe(true);
    expect(layer.open).toBe(true);
    expect(press('/', { repeat: true }).defaultPrevented).toBe(true);
    expect(press('/').defaultPrevented).toBe(false);
    expect(layer.open).toBe(true);
  });

  it('follows a change of the setting for / at once', async () => {
    const { root, layer } = setup('data-shortcut="k"');
    stop = bindSearchDialog(root);
    const keysOf = () => element('#trigger').getAttribute('aria-keyshortcuts');
    expect(press('/').defaultPrevented).toBe(false);
    root.dataset.slashKey = '';
    await vi.waitFor(() => expect(keysOf()).toBe('Control+K /'));
    delete root.dataset.slashKey;
    await vi.waitFor(() => expect(keysOf()).toBe('Control+K'));
    expect(press('/').defaultPrevented).toBe(false);
    expect(layer.open).toBe(false);
    root.dataset.slashKey = '';
    expect(press('/').defaultPrevented).toBe(true);
    expect(layer.open).toBe(true);
  });

  it('names / with the shortcut of its button', () => {
    const { root } = setup(SLASH);
    stop = bindSearchDialog(root);
    expect(element('#trigger').getAttribute('aria-keyshortcuts')).toBe('Control+K /');
  });

  it('leaves / to the page when the prop is not set', () => {
    const { root, layer } = setup();
    stop = bindSearchDialog(root);
    expect(press('/').defaultPrevented).toBe(false);
    expect(layer.open).toBe(false);
  });

  it.each([
    '<input id="here" />',
    '<textarea id="here"></textarea>',
    '<select id="here"></select>',
    '<div contenteditable="true"><p id="here" tabindex="-1">Text</p></div>',
  ])('leaves / to the text in %s', (html) => {
    const { root, layer } = setup(SLASH);
    root.insertAdjacentHTML('beforebegin', html);
    stop = bindSearchDialog(root);
    element('#here').focus();
    expect(focused()).toBe('here');
    expect(press('/').defaultPrevented).toBe(false);
    expect(layer.open).toBe(false);
  });

  it.each([
    ['Ctrl', { ctrlKey: true }],
    ['Cmd', { metaKey: true }],
    ['Alt', { altKey: true }],
    ['an input method', { isComposing: true }],
    ['a held key', { repeat: true }],
  ])('leaves / with %s to the page', (_, keys) => {
    const { root, layer } = setup(SLASH);
    stop = bindSearchDialog(root);
    expect(press('/', keys).defaultPrevented).toBe(false);
    expect(layer.open).toBe(false);
  });

  it('leaves / to an open modal, to a hidden place and to the page of a removed part', () => {
    const { root, layer } = setup(SLASH);
    stop = bindSearchDialog(root);
    const modal = document.createElement('dialog');
    modal.setAttribute('open', '');
    modal.matches = () => true;
    document.body.append(modal);
    expect(press('/').defaultPrevented).toBe(false);
    modal.remove();
    root.checkVisibility = () => false;
    expect(press('/').defaultPrevented).toBe(false);
    openSearch(root);
    expect(layer.open).toBe(false);
    root.remove();
    expect(press('/').defaultPrevented).toBe(false);
  });

  it.each(['left', 'main'])('opens from the Button %s and gives the focus back to it', (id) => {
    const { root, layer } = withOpeners();
    const opener = element(`#${id}`);
    (opener.firstElementChild ?? opener).dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(layer.open).toBe(true);
    expect(focused()).toBe('field');
    closeSearch(root);
    expect(focused()).toBe(id);
  });

  it('opens with the shortcut when it has no button of its own', () => {
    const { layer } = withOpeners();
    element('#left').remove();
    ctrlK();
    expect(layer.open).toBe(true);
    ctrlK();
    expect(layer.open).toBe(false);
  });

  it('stays closed for the Button of another SearchDialog, and after it stops', () => {
    const { layer } = withOpeners('orders');
    element('#main').click();
    expect(layer.open).toBe(false);
    element('#main').dataset.uiSearchOpen = 'shop';
    stop();
    element('#main').click();
    expect(layer.open).toBe(false);
  });

  it('shows the row of a result that a FilterBar hides', () => {
    const { root, layer } = setup();
    document.body.insertAdjacentHTML(
      'beforeend',
      `<div id="bar" data-table="orders" data-count="{shown}" hidden><button data-value="">All</button><button data-value="sent">Sent</button><p role="status"></p></div>
      <table id="orders"><tbody><tr id="order-1042" data-values="waiting"><th>1042</th></tr><tr data-values="sent"><th>1041</th></tr></tbody></table>`,
    );
    const stopBar = bindFilterBar(element('#bar'));
    const stopSearch = bindSearchDialog(root);
    stop = () => {
      stopBar();
      stopSearch();
    };
    element('#bar [data-value="sent"]').click();
    expect(element('#order-1042').hidden).toBe(true);
    openSearch(root);
    showResults(root, [{ label: 'Orders', items: [{ label: '1042', href: '#order-1042' }] }]);
    press('ArrowDown');
    press('Enter');
    expect(layer.open).toBe(false);
    expect(element('#order-1042').hidden).toBe(false);
    expect(element('#bar [data-value=""]').getAttribute('aria-pressed')).toBe('true');
  });
});
