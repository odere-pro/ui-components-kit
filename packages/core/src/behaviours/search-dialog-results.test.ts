import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  bindSearchDialog,
  closeSearch,
  openSearch,
  showMessage,
  showResults,
} from './search-dialog.ts';
import { element, frame, press, setup } from '../test/search-page.ts';

describe('SearchDialog: the results of a server, and a link in a new tab', () => {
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

  it('asks the page for results, shows that it waits, and takes only the answer to its text', () => {
    const { root, shown, write, events, list } = setup('data-remote');
    stop = bindSearchDialog(root);
    openSearch(root);
    expect(shown()).toHaveLength(3);
    write('up');
    expect(events).toEqual([['searchText', { text: 'up', filter: '' }]]);
    expect(element('[data-part="message"]').textContent).toBe('Loading');
    expect(list.childElementCount).toBe(0);
    const items = [
      { label: 'Uppsala', href: '/stores/9', icon: 'home', context: 'Store 9', endText: 'Open' },
      { label: 'No', href: 'javascript:alert(1)' },
      { label: 'Add', value: 'add', filter: 'store', icon: 'none' },
    ];
    showResults(root, [{ label: 'Late', items }], 'u');
    expect(shown()).toEqual([]);
    showResults(root, [{ label: 'Stores', items }], 'up');
    expect(shown()).toEqual(['Uppsala · Store 9 Open', 'Add']);
    expect(list.querySelector('a svg')).not.toBeNull();
    expect(list.querySelector('[role="group"]')?.getAttribute('aria-label')).toBe('Stores');
    showMessage(root, 'The search does not answer. Try again.');
    expect(element('[data-part="message"]').textContent).toContain('does not answer');
  });

  it('asks for the first results when it opens in the state loading', () => {
    const { root, events } = setup('data-loading');
    stop = bindSearchDialog(root);
    openSearch(root);
    expect(events).toEqual([['searchText', { text: '', filter: '' }]]);
    showResults(root, []);
    expect(root.dataset.loading).toBeUndefined();
    openSearch(root);
    expect(events).toHaveLength(1);
  });

  it('says that it waits, also when the library filters the results', async () => {
    const { root, write } = setup('data-loading');
    stop = bindSearchDialog(root);
    openSearch(root);
    await frame();
    expect(element('[role="status"]').textContent).toBe('Loading');
    write('up');
    expect(element('[data-part="message"]').textContent).toBe('Loading');
  });

  it('asks again when it opens after a fault, and does not say that nothing matches', () => {
    const { root, events } = setup('data-remote');
    stop = bindSearchDialog(root);
    openSearch(root);
    showMessage(root, 'The search does not answer');
    closeSearch(root);
    openSearch(root);
    expect(events).toEqual([['searchText', { text: '', filter: '' }]]);
    expect(element('[data-part="message"]').textContent).toBe('Loading');
  });

  it('says that nothing matches when it opens with such a text', async () => {
    const { root, write } = setup();
    stop = bindSearchDialog(root);
    openSearch(root);
    write('zebra');
    closeSearch(root);
    element('[role="status"]').textContent = '';
    openSearch(root);
    await frame();
    expect(element('[role="status"]').textContent).toBe('Nothing');
  });

  it('gives a marked link a click with the modifier, so the browser opens a new tab', () => {
    const { root, layer, events, list } = setup();
    stop = bindSearchDialog(root);
    openSearch(root);
    const clicks: unknown[][] = [];
    list.addEventListener('click', (event) => {
      event.preventDefault();
      const link = event.target as HTMLAnchorElement;
      clicks.push([event.ctrlKey, event.metaKey, link.target]);
    });
    press('Enter', { ctrlKey: true });
    press('ArrowDown');
    press('Enter', { ctrlKey: true });
    press('Enter', { ctrlKey: true, repeat: true });
    press('Enter', { ctrlKey: true, shiftKey: true });
    press('Enter', { metaKey: true });
    expect(clicks).toEqual([[true, false, '_blank']]);
    expect(list.querySelector('[target]')).toBeNull();
    expect(layer.open).toBe(true);
    press('ArrowUp');
    press('Enter', { ctrlKey: true });
    expect(events).toEqual([]);
  });
});

const CUT = ' data-cut-text="{shown} of {total} show" data-total="40"';
const places = (...names: string[]) => [
  { label: 'Stores', items: names.map((name) => ({ label: name, href: `/stores/${name}` })) },
];

describe('SearchDialog: more results come while the user looks at the list', () => {
  let stop = () => undefined as void;
  afterEach(() => {
    stop();
    document.body.replaceChildren();
  });

  const waiting = (data = 'data-remote') => {
    const page = setup(data);
    stop = bindSearchDialog(page.root);
    openSearch(page.root);
    page.write('a');
    const marked = () => page.list.querySelector('[aria-selected="true"]')?.textContent;
    return { ...page, marked };
  };

  it('marks the first result of an answer, and keeps the marked one when more come', () => {
    const { root, field, marked } = waiting();
    showResults(root, places('Falun', 'Gävle'), 'a');
    expect(marked()).toBe('Falun');
    press('ArrowDown');
    showResults(root, places('Borås', 'Falun', 'Gävle'), 'a');
    expect(marked()).toBe('Gävle');
    expect(document.getElementById(field.getAttribute('aria-activedescendant') ?? '')).toBe(
      root.querySelector('[aria-selected="true"]'),
    );
  });

  it('marks the first result when the marked one is gone, and none when the user left it', () => {
    const { root, marked } = waiting();
    showResults(root, places('Falun', 'Gävle'), 'a');
    press('ArrowDown');
    showResults(root, places('Borås', 'Falun'), 'a');
    expect(marked()).toBe('Borås');
    press('Home');
    showResults(root, places('Borås', 'Kalmar'), 'a');
    expect(marked()).toBeUndefined();
  });

  it('marks the first result of a new text, also when the marked one is in both answers', () => {
    const { root, write, marked } = waiting();
    showResults(root, places('Falun', 'Gävle'), 'a');
    press('ArrowDown');
    write('al');
    showResults(root, places('Falun', 'Gävle'), 'al');
    expect(marked()).toBe('Falun');
  });

  it('says that the results are cut only while more exist', async () => {
    const note = () => element('[data-part="cut"]');
    const { root, write } = setup(`data-remote${CUT}`);
    element('#list').insertAdjacentHTML('afterend', '<p data-part="cut" hidden></p>');
    stop = bindSearchDialog(root);
    openSearch(root);
    expect(note().textContent).toBe('3 of 40 show');
    await vi.waitFor(() => expect(element('[role="status"]').textContent).toBe('3 of 40 show'));
    write('a');
    expect(note().hidden).toBe(true);
    showResults(root, places('Falun', 'Gävle'), 'a', 12);
    expect([note().hidden, note().textContent]).toEqual([false, '2 of 12 show']);
    await vi.waitFor(() =>
      expect(element('[role="status"]').textContent).toBe('Results: 2. 2 of 12 show'),
    );
    showResults(root, places('Falun', 'Gävle'), 'a', 2);
    expect(note().hidden).toBe(true);
    showResults(root, [], 'a', 2);
    expect(note().hidden).toBe(true);
  });

  it('draws the keys of a result, and the text of the user does not find them', () => {
    const { root, write, list, shown } = setup('data-shortcut="k"');
    stop = bindSearchDialog(root);
    openSearch(root);
    const item = { label: 'New order', value: 'new', keys: ['Ctrl', 'I'], macKeys: ['⌘', 'I'] };
    showResults(root, [{ label: 'Actions', items: [item] }]);
    const row = list.querySelector('[role="option"]');
    expect(row?.getAttribute('aria-keyshortcuts')).toBe('Control+I Meta+I');
    const sets = [...(row?.querySelectorAll<HTMLElement>('[data-part="keys"]') ?? [])];
    expect(sets.filter(({ hidden }) => !hidden)).toHaveLength(1);
    write('ctrl');
    expect(shown()).toEqual([]);
  });

  it('tells the page each time that the window opens', () => {
    const { root } = setup('data-shortcut="k"');
    const heard = vi.fn();
    root.addEventListener('openSearch', heard);
    stop = bindSearchDialog(root);
    openSearch(root);
    openSearch(root);
    expect(heard).toHaveBeenCalledTimes(1);
    closeSearch(root);
    openSearch(root);
    expect(heard).toHaveBeenCalledTimes(2);
  });
});
