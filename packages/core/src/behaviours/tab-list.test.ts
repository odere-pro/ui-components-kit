import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bindEachTabs, bindTabs, keyboard } from './tab-list.ts';
import {
  NAMES,
  changed,
  focused,
  heard,
  item,
  mouse,
  panel,
  press,
  removeClosed,
  currentTabs,
  setup,
  shown,
  stops,
  tab,
} from '../test/tabs-page.ts';

describe('DS-1 tabList', () => {
  let stop = () => undefined as void;
  let sizes: (() => void)[] = [];
  beforeEach(() => {
    stop = () => undefined;
    sizes = [];
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(resized: () => void) {
          sizes.push(resized);
        }
        observe = () => undefined;
        disconnect = () => undefined;
      },
    );
  });
  afterEach(() => {
    stop();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    document.body.replaceChildren();
  });

  it('shows the row and 1 panel, and puts each value back when it stops', () => {
    const { root, row } = setup();
    panel('prices').setAttribute('role', 'region');
    const before = document.body.innerHTML;
    const end = bindEachTabs(document);
    expect(row.hidden).toBe(false);
    expect(shown()).toEqual(['orders']);
    expect(panel('orders').getAttribute('role')).toBe('tabpanel');
    expect(panel('prices').getAttribute('aria-labelledby')).toBe('tab-prices');
    expect(root.dataset.uiBound).toBe('');
    end();
    expect(document.body.innerHTML).toBe(before);
  });

  it('gives tabindex 0 only to a panel with no control', () => {
    const { root } = setup();
    panel('prices').innerHTML = '<a href="#one">Price list</a>';
    stop = bindTabs(root);
    expect(panel('orders').getAttribute('tabindex')).toBe('0');
    expect(panel('prices').hasAttribute('tabindex')).toBe(false);
  });

  it('an arrow key moves the focus, shows the panel and goes round at the end', () => {
    const { root } = setup();
    stop = bindTabs(root);
    const chosen = heard(root, 'chooseTab');
    tab('orders').focus();
    expect(press('ArrowRight').defaultPrevented).toBe(true);
    expect([focused(), currentTabs(), shown()]).toEqual(['tab-prices', ['tab-prices'], ['prices']]);
    press('ArrowLeft');
    press('ArrowLeft');
    expect(focused()).toBe('tab-returns');
    press('ArrowRight');
    expect(focused()).toBe('tab-orders');
    expect(chosen).toEqual(['prices', 'orders', 'returns', 'orders'].map((value) => ({ value })));
    expect(stops()).toEqual([tab('orders')]);
  });

  it('follows the direction of the key from right to left', () => {
    const { root, row } = setup();
    row.style.direction = 'rtl';
    stop = bindTabs(root);
    tab('orders').focus();
    press('ArrowLeft');
    expect(focused()).toBe('tab-prices');
  });

  it('Home and End go to the first and the last tab, and a key with Ctrl does nothing', () => {
    const { root } = setup();
    stop = bindTabs(root);
    tab('orders').focus();
    press('End');
    expect(shown()).toEqual(['returns']);
    press('Home');
    expect(shown()).toEqual(['orders']);
    expect(press('ArrowRight', { ctrlKey: true }).defaultPrevented).toBe(false);
    expect(press('a').defaultPrevented).toBe(false);
    expect(focused()).toBe('tab-orders');
  });

  it('a click shows a tab and sends chooseTab 1 time', () => {
    const { root } = setup();
    stop = bindTabs(root);
    const chosen = heard(root, 'chooseTab');
    tab('stores').click();
    tab('stores').click();
    expect(chosen).toEqual([{ value: 'stores' }]);
    expect(shown()).toEqual(['stores']);
  });

  it('Delete on tab 2 of 4 sends closeTab 1 time and moves the focus to the old tab 3', async () => {
    const { root } = setup();
    stop = bindTabs(root);
    const closed = heard(root, 'closeTab');
    removeClosed(root);
    tab('prices').click();
    press('Delete');
    await changed();
    expect(closed).toEqual([{ value: 'prices' }]);
    expect([focused(), currentTabs(), shown()]).toEqual(['tab-stores', ['tab-stores'], ['stores']]);
    press('Delete', { repeat: true });
    expect(closed).toHaveLength(1);
  });

  it('after the last tab, the focus goes to the one before', async () => {
    const { root } = setup();
    stop = bindTabs(root);
    removeClosed(root);
    tab('returns').click();
    press('Delete');
    await changed();
    expect([focused(), shown()]).toEqual(['tab-stores', ['stores']]);
  });

  it('with no tab left, the focus goes to the first control of the actions', async () => {
    const { root, row } = setup(['prices'], 'prices', ['prices']);
    stop = bindTabs(root);
    removeClosed(root);
    tab('prices').focus();
    press('Delete');
    await changed();
    expect(focused()).toBe('more');
    expect(row.hidden).toBe(true);
  });

  it('keeps the tab and its focus when the page refuses the close', async () => {
    const { root } = setup();
    stop = bindTabs(root);
    root.addEventListener('closeTab', (event) => event.preventDefault());
    tab('prices').click();
    press('Delete');
    await changed();
    expect([focused(), shown()]).toEqual(['tab-prices', ['prices']]);
  });

  it('Delete does nothing on a tab that the user cannot close', () => {
    const { root } = setup();
    stop = bindTabs(root);
    const closed = heard(root, 'closeTab');
    tab('orders').focus();
    expect(press('Delete').defaultPrevented).toBe(false);
    mouse(tab('orders'), 'auxclick', 1);
    expect(closed).toEqual([]);
  });

  it('the close button and the middle button close a tab and take no focus', async () => {
    const { root } = setup();
    stop = bindTabs(root);
    const closed = heard(root, 'closeTab');
    removeClosed(root);
    tab('orders').focus();
    const button = tab('stores').parentElement?.querySelector('[data-part="close"]') as Element;
    expect(mouse(button, 'mousedown').defaultPrevented).toBe(true);
    mouse(button, 'click');
    expect(mouse(tab('prices'), 'mousedown', 1).defaultPrevented).toBe(true);
    mouse(tab('prices'), 'auxclick', 1);
    await changed();
    expect(closed).toEqual([{ value: 'stores' }, { value: 'prices' }]);
    expect([focused(), shown()]).toEqual(['tab-orders', ['orders']]);
  });

  it('shows the tab that the page names in data-current, and sends no event', async () => {
    const { root } = setup();
    stop = bindTabs(root);
    const chosen = heard(root, 'chooseTab');
    root.dataset.current = 'returns';
    await changed();
    expect([currentTabs(), shown(), chosen]).toEqual([['tab-returns'], ['returns'], []]);
  });

  it('takes a tab that the page adds, and keeps the current one', async () => {
    const { root, row } = setup(['orders', 'prices']);
    stop = bindTabs(root);
    tab('prices').click();
    row.insertAdjacentHTML('beforeend', item('stores', false, ''));
    document.body.insertAdjacentHTML('beforeend', '<section id="stores"></section>');
    await changed();
    expect(shown()).toEqual(['prices']);
    expect(panel('stores').getAttribute('role')).toBe('tabpanel');
  });

  const layout = (row: HTMLElement, width: number) => {
    const boxes = [...row.querySelectorAll<HTMLElement>('[data-part="item"]')];
    let at = 0;
    Object.defineProperties(row, {
      clientWidth: { value: width },
      scrollWidth: { value: boxes.length * 100 },
      scrollLeft: { get: () => at },
    });
    row.scrollTo = vi.fn((options?: ScrollToOptions | number) => {
      at = (options as ScrollToOptions).left ?? 0;
      row.dispatchEvent(new Event('scroll'));
    });
    row.getBoundingClientRect = () => new DOMRect(0, 0, width, 34);
    boxes.forEach((box, index) => {
      box.getBoundingClientRect = () => new DOMRect(index * 100 - at, 0, 100, 34);
    });
  };

  it('scrolls the row to the current tab and marks each end that hides a tab', () => {
    const { root, row } = setup(NAMES, 'prices');
    layout(row, 150);
    stop = bindTabs(root);
    expect(row.scrollTo).toHaveBeenCalledWith({ left: 50, behavior: 'instant' });
    expect(row.dataset.uiMore).toBe('left right');
    tab('prices').focus();
    press('End');
    expect(row.dataset.uiMore).toBe('left');
    press('Home');
    expect(row.dataset.uiMore).toBe('right');
  });

  it('keeps the focused tab in view when the row gets a new size', () => {
    const { root, row } = setup();
    stop = bindTabs(root);
    tab('returns').click();
    layout(row, 150);
    for (const resized of sizes) resized();
    expect(row.scrollTo).toHaveBeenLastCalledWith({ left: 250, behavior: 'instant' });
  });

  it('binds the form with links only for the scroll of its row', async () => {
    const link = (name: string, isOn: boolean) =>
      `<li data-part="item"><a data-part="tab" href="#${name}" ${isOn ? 'aria-current="page"' : ''}>${name}</a></li>`;
    document.body.innerHTML = `<nav data-ui-tabs><ul role="list" data-part="row">${NAMES.map((name) => link(name, name === 'returns')).join('')}</ul></nav>`;
    const root = document.querySelector('nav') as HTMLElement;
    const row = root.querySelector('ul') as HTMLElement;
    layout(row, 150);
    const end = bindTabs(root);
    for (const resized of sizes) resized();
    expect(row.dataset.uiMore).toBe('left');
    const links = [...row.querySelectorAll('a')];
    links[0]?.focus();
    expect(row.dataset.uiMore).toBe('right');
    expect(press('ArrowRight').defaultPrevented).toBe(false);
    links[3]?.removeAttribute('aria-current');
    links[2]?.setAttribute('aria-current', 'page');
    await changed();
    expect(row.scrollLeft).toBe(150);
    end();
    expect(row.dataset.uiMore).toBeUndefined();
    expect(row.hidden).toBe(false);
  });

  it('binds nothing with no row, and names each key for the documents', () => {
    document.body.innerHTML = '<div data-ui-tabs></div>';
    stop = bindEachTabs(document);
    expect(document.querySelector('[data-ui-bound]')).toBeNull();
    expect(keyboard.map(({ key }) => key)).toContain('Delete');
  });
});
