import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import * as first from './index.ts';
import { setup as addSearch } from '../test/search-page.ts';
import { setup as addTabs } from '../test/tabs-page.ts';

type Core = typeof first;
type Case = {
  name: string;
  add: () => unknown;
  bind: (core: Core) => () => void;
  use: () => void;
  event: string;
  detail: unknown;
};

const get = <T extends HTMLElement>(selector: string) => document.querySelector(selector) as T;
const page = (html: string) => () => void (document.body.innerHTML = html);
const press = (element: HTMLElement, key: string) =>
  element.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));

let second: Core;
let observers = 0;

const cases: Case[] = [
  {
    name: 'Frame',
    add: page(`<div data-ui-side-controls>
      <div data-part="left-toggle" hidden><button aria-expanded="true">Left</button></div>
      <aside data-slot="left" tabindex="0"></aside>
      <div role="separator" tabindex="0" data-part="left-handle" hidden></div></div>`),
    bind: ({ sideColumns }) =>
      sideColumns.bindFrames(document, {
        root: document.documentElement,
        storage: { getItem: () => null, setItem: () => undefined },
      }),
    use: () => get('[data-part="left-toggle"] > button').click(),
    event: 'changeSide',
    detail: { side: 'left', open: false },
  },
  {
    name: 'AppNav',
    add: page(`<nav data-ui-app-nav><button aria-expanded="false" hidden></button>
      <ul><li><button data-part="link" data-value="new">New order</button></li></ul></nav>`),
    bind: ({ appNavList }) => appNavList.bindAppNavs(document),
    use: () => get('[data-value="new"]').click(),
    event: 'chooseItem',
    detail: { value: 'new' },
  },
  {
    name: 'StatusBar',
    add: page(`<footer data-ui-status-bar><ul>
      <li><button type="button" data-value="log">Log</button></li></ul></footer>`),
    bind: ({ statusItems }) => statusItems.bindStatusBars(document),
    use: () => get('[data-value="log"]').click(),
    event: 'chooseItem',
    detail: { value: 'log' },
  },
  {
    name: 'Menu',
    add: () => {
      page(`<div data-ui-menu><button hidden aria-expanded="false">More</button>
        <div role="menu" popover="manual">
        <button role="menuitem" tabindex="-1" data-value="copy">Copy</button></div></div>`)();
      Object.assign(get('[role="menu"]'), {
        showPopover: () => undefined,
        hidePopover: () => undefined,
      });
    },
    bind: ({ menuList }) => menuList.bindMenus(document),
    use: () => {
      get('[data-ui-menu] > button').click();
      get('[data-value="copy"]').click();
    },
    event: 'choose',
    detail: { value: 'copy' },
  },
  {
    name: 'Composer',
    add: page(`<form data-ui-composer><textarea>Count the orders</textarea>
      <button type="button" data-value="send" hidden></button></form>`),
    bind: ({ compose }) => compose.bindComposers(document),
    use: () => press(get('textarea'), 'Enter'),
    event: 'send',
    detail: { text: 'Count the orders' },
  },
  {
    name: 'Tabs',
    add: () => addTabs(),
    bind: ({ tabList }) => tabList.bindEachTabs(document),
    use: () => get('#tab-prices').click(),
    event: 'chooseTab',
    detail: { value: 'prices' },
  },
  {
    name: 'SearchDialog',
    add: () => addSearch('data-remote'),
    bind: ({ searchWindow }) => searchWindow.bindSearchDialogs(document),
    use: () => {
      first.searchWindow.openSearch(get('[data-ui-search-dialog]'));
      const input = get<HTMLInputElement>('[role="combobox"]');
      input.value = 'up';
      input.dispatchEvent(new Event('input', { bubbles: true }));
    },
    event: 'searchText',
    detail: { text: 'up', filter: '' },
  },
];

beforeAll(async () => {
  vi.resetModules();
  second = await import('./index.ts');
});

beforeEach(() => {
  observers = 0;
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor() {
        observers += 1;
      }
      observe = () => undefined;
      disconnect = () => undefined;
    },
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
  document.body.replaceChildren();
  document.documentElement.removeAttribute('data-left-collapsed');
});

describe('a second copy of core on the page starts no part again', () => {
  it.each(cases)('$name sends its event 1 time', ({ add, bind, use, event, detail }) => {
    add();
    const seen: unknown[] = [];
    const hear = (told: Event) => seen.push((told as CustomEvent).detail);
    document.addEventListener(event, hear);
    const stops = [bind(first), bind(second)];
    use();
    stops.forEach((stop) => stop());
    document.removeEventListener(event, hear);
    expect(second.menuList.bindMenu).not.toBe(first.menuList.bindMenu);
    expect(seen).toEqual([detail]);
    expect(document.querySelector('[data-ui-bound]')).toBeNull();
  });

  it('a Table that scrolls has 1 observer for its Tab stop', () => {
    page('<div class="ui-table" role="region" tabindex="0"><table></table></div>')();
    const box = get('.ui-table');
    Object.defineProperty(box, 'scrollWidth', { value: 400 });
    const stops = [first, second].map((core) => core.tableScroll.bindTableScrolls(document));
    expect([box.tabIndex, observers]).toEqual([0, 1]);
    stops.forEach((stop) => stop());
    expect(box.hasAttribute('data-ui-scroll-bound')).toBe(false);
  });
});
