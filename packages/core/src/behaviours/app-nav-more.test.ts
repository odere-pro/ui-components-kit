import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bindAppNav } from './app-nav.ts';

const LINK = 100;
const stops: Array<() => void> = [];
const sizes: FakeSizes[] = [];
const resize = (box: Element) =>
  sizes.filter(({ boxes }) => boxes.has(box)).forEach(({ tell }) => tell());

class FakeSizes {
  boxes = new Set<Element>();
  tell: () => void;
  constructor(tell: () => void) {
    this.tell = tell;
    sizes.push(this);
  }
  observe(box: Element) {
    this.boxes.add(box);
  }
  unobserve = vi.fn();
  disconnect = vi.fn();
}

const page = (
  names: readonly string[],
  current: string,
  start: { room: number; bar?: boolean },
) => {
  const rows = names.map(
    (name) =>
      `<li><a href="#${name}"${name === current ? ' aria-current="page"' : ''}>${name}</a></li>`,
  );
  document.body.innerHTML = `
    <nav data-ui-app-nav>
      <button aria-expanded="false" data-part="menu-button" hidden></button>
      <ul data-part="list">${rows.join('')}</ul>
      <div data-part="more" hidden>
        <button aria-expanded="false" data-part="more-button">More</button>
        <ul data-part="more-list">${names.map((name) => `<li><a href="#${name}">${name}</a></li>`).join('')}</ul>
      </div>
    </nav><main tabindex="-1"></main>`;
  const layout = { bar: true, ...start };
  const find = <T extends HTMLElement>(selector: string): T => {
    const element = document.querySelector<T>(selector);
    if (!element) throw new Error(selector);
    return element;
  };
  const [nav, list, more] = [find('nav'), find('[data-part="list"]'), find('[data-part="more"]')];
  const button = find<HTMLButtonElement>('[data-part="more-button"]');
  const rowsIn = (box: Element) => [...box.querySelectorAll<HTMLElement>('li')];
  for (const row of rowsIn(list))
    Object.defineProperty(row, 'offsetTop', {
      get: () => {
        if (row.hidden || !layout.bar) return 0;
        const room = layout.room - (more.hidden ? 0 : LINK);
        const place = rowsIn(list)
          .filter((other) => !other.hidden)
          .indexOf(row);
        return Math.floor((place * LINK) / Math.max(room, LINK)) * 34;
      },
    });
  vi.spyOn(window, 'getComputedStyle').mockImplementation(
    () => ({ display: layout.bar ? 'flex' : 'none' }) as CSSStyleDeclaration,
  );
  const shown = (box: Element) =>
    rowsIn(box)
      .filter((row) => !row.hidden)
      .map((row) => row.textContent);
  return {
    layout,
    nav,
    list,
    more,
    button,
    find,
    inBar: () => shown(list),
    inMore: () => (more.hidden ? [] : shown(find('[data-part="more-list"]'))),
  };
};

const FIVE = ['one', 'two', 'three', 'four', 'five'];

const bound = (...args: Parameters<typeof page>) => {
  const parts = page(...args);
  stops.push(bindAppNav(parts.nav));
  return parts;
};

describe('S-1 app-nav: the links that do not fit in the top bar go under "More"', () => {
  beforeEach(() => vi.stubGlobal('ResizeObserver', FakeSizes));
  afterEach(() => {
    stops.splice(0).forEach((stop) => stop());
    sizes.splice(0);
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    document.body.replaceChildren();
  });

  it('shows each link and no "More" when all links fit', () => {
    const { inBar, more } = bound(FIVE, 'one', { room: 500 });
    expect(inBar()).toEqual(FIVE);
    expect(more.hidden).toBe(true);
  });

  it('puts the last links under "More", so each link is in 1 place only', () => {
    const { inBar, inMore } = bound(FIVE, 'one', { room: 400 });
    expect(inBar()).toEqual(['one', 'two', 'three']);
    expect(inMore()).toEqual(['four', 'five']);
  });

  it('keeps the current link in the bar, also when it is the last one', () => {
    const { inBar, inMore } = bound(FIVE, 'five', { room: 400 });
    expect(inBar()).toEqual(['one', 'two', 'five']);
    expect(inMore()).toEqual(['three', 'four']);
  });

  it('counts again when the bar gets another width', () => {
    const { layout, nav, inBar, more } = bound(FIVE, 'one', { room: 300 });
    expect(inBar()).toEqual(['one', 'two']);
    layout.room = 500;
    resize(nav);
    expect(inBar()).toEqual(FIVE);
    expect(more.hidden).toBe(true);
  });

  it('counts again when the app makes another link the current one', async () => {
    const { list, inBar } = bound(FIVE, 'one', { room: 300 });
    list.querySelector('[aria-current]')?.removeAttribute('aria-current');
    list.querySelector('[href="#four"]')?.setAttribute('aria-current', 'page');
    await vi.waitFor(() => expect(inBar()).toEqual(['one', 'four']));
  });

  it('shows each link in the side column and on a phone', () => {
    const { layout, nav, inBar, more } = bound(FIVE, 'one', { room: 300 });
    layout.bar = false;
    resize(nav);
    expect(inBar()).toEqual(FIVE);
    expect(more.hidden).toBe(true);
  });

  it('opens the list on a press, and Escape closes it and gives the focus back', () => {
    const { button, find } = bound(FIVE, 'one', { room: 300 });
    button.click();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    find('[data-part="more-list"] [href="#four"]').focus();
    document.activeElement?.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
    );
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(button);
  });

  it('does not lose the focus when the link with the focus goes away', () => {
    const { layout, nav, list, button } = bound(FIVE, 'one', { room: 500 });
    list.querySelector<HTMLElement>('[href="#five"]')?.focus();
    layout.room = 300;
    resize(nav);
    expect(document.activeElement).toBe(button);
  });

  it('keeps the focus on the same link when it comes back from "More" to the bar', () => {
    const { layout, nav, list, find } = bound(FIVE, 'one', { room: 300 });
    find('[data-part="more-list"] [href="#four"]').focus();
    layout.room = 500;
    resize(nav);
    expect(document.activeElement).toBe(list.querySelector('[href="#four"]'));
  });

  it('gives the focus to the button of the phone when the open list goes away', () => {
    const { layout, nav, button, find } = bound(FIVE, 'one', { room: 300 });
    const link = find('[data-part="more-list"] [href="#four"]');
    button.click();
    link.focus();
    layout.bar = false;
    vi.spyOn(link, 'getClientRects').mockReturnValue([] as unknown as DOMRectList);
    resize(nav);
    expect(document.activeElement).toBe(find('[data-part="menu-button"]'));
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('counts again when a link gets wider, such as with more space between the letters', async () => {
    const { layout, list, inBar } = bound(FIVE, 'one', { room: 500 });
    layout.room = 300;
    resize(list.children[4] as Element);
    await vi.waitFor(() => expect(inBar()).toEqual(['one', 'two']));
  });

  it('counts again when the app adds a tool or a link later', async () => {
    const { layout, nav, list, inBar } = bound(FIVE, 'one', { room: 500 });
    layout.room = 300;
    const tools = document.createElement('div');
    nav.append(tools);
    await vi.waitFor(() => expect(inBar()).toEqual(['one', 'two']));
    layout.room = 500;
    resize(tools);
    expect(inBar()).toEqual(FIVE);
    list.lastElementChild?.remove();
    await vi.waitFor(() => expect(inBar()).toHaveLength(4));
  });

  it('shows each link again and no "More" after the cleanup', () => {
    const { nav, inBar, more } = page(FIVE, 'one', { room: 300 });
    bindAppNav(nav)();
    expect(inBar()).toEqual(FIVE);
    expect(more.hidden).toBe(true);
    expect(nav.hasAttribute('data-ui-fits')).toBe(false);
  });
});
