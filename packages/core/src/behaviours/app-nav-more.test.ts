import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bindAppNav } from './app-nav.ts';

const LINK = 100;
const stops: Array<() => void> = [];
let resize: () => void = () => undefined;

class FakeSizes {
  constructor(tell: () => void) {
    resize = tell;
  }
  observe = vi.fn();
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
    const { layout, inBar, more } = bound(FIVE, 'one', { room: 300 });
    expect(inBar()).toEqual(['one', 'two']);
    layout.room = 500;
    resize();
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
    const { layout, inBar, more } = bound(FIVE, 'one', { room: 300 });
    layout.bar = false;
    resize();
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
    const { layout, list, button } = bound(FIVE, 'one', { room: 500 });
    list.querySelector<HTMLElement>('[href="#five"]')?.focus();
    layout.room = 300;
    resize();
    expect(document.activeElement).toBe(button);
    layout.room = 500;
    resize();
    expect(document.activeElement).toBe(list.querySelector('a'));
  });

  it('shows each link again and no "More" after the cleanup', () => {
    const { nav, inBar, more } = page(FIVE, 'one', { room: 300 });
    bindAppNav(nav)();
    expect(inBar()).toEqual(FIVE);
    expect(more.hidden).toBe(true);
  });
});
