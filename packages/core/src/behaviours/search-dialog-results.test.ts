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
