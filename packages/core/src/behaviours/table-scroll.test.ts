import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bindTableScroll, bindTableScrolls, focusTable } from './table-scroll.ts';

let tell: (() => void)[] = [];

class FakeResizeObserver {
  constructor(private readonly told: () => void) {
    tell.push(told);
  }
  observe(): void {}
  disconnect(): void {
    tell = tell.filter((each) => each !== this.told);
  }
}

const setup = (inner: number, tabindex = '0'): HTMLElement => {
  document.body.innerHTML = `<div class="ui-table" role="region" tabindex="${tabindex}"><table><tbody><tr><td>1</td></tr></tbody></table></div>`;
  const box = document.querySelector('div') as HTMLElement;
  setInner(box, inner);
  return box;
};

const setInner = (box: HTMLElement, inner: number): void => {
  Object.defineProperty(box, 'clientWidth', { value: 300, configurable: true });
  Object.defineProperty(box, 'scrollWidth', { value: inner, configurable: true });
};

beforeEach(() => {
  tell = [];
  vi.stubGlobal('ResizeObserver', FakeResizeObserver);
});
afterEach(() => vi.unstubAllGlobals());

describe('Q-35 the scroll box is a Tab stop only while it scrolls', () => {
  it('follows the size of the table', () => {
    const box = setup(300);
    bindTableScrolls(document);
    expect(box.tabIndex).toBe(-1);
    setInner(box, 301);
    tell.forEach((each) => each());
    expect(box.tabIndex).toBe(0);
  });

  it('gives the Tab stop back on cleanup, and binds 1 time', () => {
    const box = setup(300);
    const stop = bindTableScroll(box);
    bindTableScroll(box)();
    expect([box.tabIndex, tell.length]).toEqual([-1, 1]);
    stop();
    stop();
    expect([box.getAttribute('tabindex'), tell.length]).toEqual(['0', 0]);
  });

  it('keeps the tabindex that a page gave', () => {
    const box = setup(300, '-1');
    bindTableScroll(box);
    expect(tell).toHaveLength(0);
  });

  it('takes the focus from code, also when nothing scrolls', () => {
    const box = setup(300);
    bindTableScroll(box);
    focusTable(document.querySelector('table') as HTMLElement);
    expect(document.activeElement).toBe(box);
    expect(() => focusTable(document.body)).not.toThrow();
  });
});
