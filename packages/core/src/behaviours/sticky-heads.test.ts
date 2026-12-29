import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bindStickyHead, bindStickyHeads } from './sticky-heads.ts';

type Watcher = { tell: () => void; seen: Element[] };

let watchers: Watcher[] = [];

class FakeResizeObserver {
  private readonly own: Watcher;
  constructor(tell: () => void) {
    this.own = { tell, seen: [] };
    watchers.push(this.own);
  }
  observe(element: Element): void {
    this.own.seen.push(element);
  }
  disconnect(): void {
    watchers = watchers.filter((watcher) => watcher !== this.own);
  }
}

const HTML = '<div class="ui-table" data-ui-sticky-head><table></table></div>';

const setWidth = (element: Element, width: number): void => {
  element.getBoundingClientRect = () => ({ width }) as DOMRect;
};

const setup = (boxWidth: number, tableWidth: number) => {
  document.body.innerHTML = HTML;
  const box = document.querySelector('div') as HTMLElement;
  const table = document.querySelector('table') as HTMLElement;
  setWidth(box, boxWidth);
  setWidth(table, tableWidth);
  return { box, table, fits: () => box.hasAttribute('data-fits') };
};

beforeEach(() => vi.stubGlobal('ResizeObserver', FakeResizeObserver));

afterEach(() => {
  watchers = [];
  vi.unstubAllGlobals();
  document.body.replaceChildren();
});

describe('Table Q-22 the header row can stay while the table fits in its box', () => {
  it('writes data-fits on the scroll box of a table that fits', () => {
    const { box, fits } = setup(1000, 1000);
    bindStickyHead(box);
    expect(fits()).toBe(true);
  });

  it('writes no data-fits on the scroll box of a wider table', () => {
    const { box, fits } = setup(320, 600);
    bindStickyHead(box);
    expect(fits()).toBe(false);
  });

  it('compares the widths again after a change of the box or of the table', () => {
    const { box, table, fits } = setup(1000, 1000);
    bindStickyHead(box);
    expect(watchers[0]?.seen).toEqual([box, table]);
    for (const [boxWidth, tableWidth, result] of [
      [320, 600, false],
      [600, 600, true],
      [600, 700, false],
    ] as const) {
      setWidth(box, boxWidth);
      setWidth(table, tableWidth);
      watchers[0]?.tell();
      expect(fits()).toBe(result);
    }
  });

  it('permits a part of a pixel, because a browser rounds a width', () => {
    const { box, fits } = setup(999.7, 1000);
    bindStickyHead(box);
    expect(fits()).toBe(true);
  });

  it('does not count the room that the box has for a focus ring (L-4)', () => {
    const { box, fits } = setup(336, 330);
    box.style.padding = '8px';
    bindStickyHead(box);
    expect(fits()).toBe(false);
  });

  it('binds each box of a page 1 time, and puts the markup back', () => {
    const { box } = setup(1000, 1000);
    const before = box.outerHTML;
    const stop = bindStickyHeads(document);
    bindStickyHeads(document);
    expect(watchers).toHaveLength(1);
    stop();
    expect(watchers).toHaveLength(0);
    expect(box.outerHTML).toBe(before);
  });

  it('binds no box without the option and no box without a table', () => {
    document.body.innerHTML =
      '<div class="ui-table"><table></table></div><div data-ui-sticky-head></div>';
    bindStickyHeads(document);
    expect(document.querySelector('[data-ui-bound], [data-fits]')).toBeNull();
  });
});
