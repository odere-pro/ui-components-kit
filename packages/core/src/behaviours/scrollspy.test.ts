import { afterEach, describe, expect, it } from 'vitest';
import { bindPageScrollspy, bindScrollspy, inView, lastAbove, spyState } from './scrollspy.ts';

const rect = (top: number) => () => ({ top, bottom: top + 1000 }) as DOMRect;

function page() {
  document.body.replaceChildren();
  const nav = document.createElement('nav');
  const main = document.createElement('main');
  for (const n of ['1', '2']) {
    const link = document.createElement('a');
    link.dataset.partLink = n;
    nav.append(link);
    const toc = document.createElement('nav');
    toc.dataset.toc = n;
    const a = document.createElement('a');
    a.href = `#s${n}`;
    toc.append(a);
    nav.append(toc);
    const part = document.createElement('section');
    part.className = 'ui-part';
    part.dataset.part = n;
    part.id = `p${n}`;
    const section = document.createElement('section');
    section.dataset.section = '';
    section.id = `s${n}`;
    part.append(section);
    part.getBoundingClientRect = rect(n === '2' ? 5000 : 0);
    section.getBoundingClientRect = rect(n === '2' ? 5000 : 0);
    main.append(part);
  }
  const counter = document.createElement('p');
  counter.dataset.uiCounter = '';
  counter.dataset.text = 'Part {part} of {total}';
  counter.hidden = true;
  document.body.append(nav, main, counter);
  return nav;
}

describe('C-1 scrollspy', () => {
  afterEach(() => {
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
    window.history.replaceState(null, '', '#');
  });

  it('takes the last item whose top is above the line, else the first', () => {
    expect(lastAbove([0, 100, 400], 150)).toBe(1);
    expect(lastAbove([200, 300], 50)).toBe(0);
    expect(lastAbove([], 50)).toBe(-1);
  });

  it('finds the part and the section in view', () => {
    const parts = [
      { top: -500, sections: [-400, -50, 300] },
      { top: 600, sections: [700] },
    ];
    expect(spyState(parts, 240)).toEqual({ part: 0, section: 1 });
  });

  it('gives no section before the first section of the part, and none for no parts', () => {
    expect(spyState([{ top: -10, sections: [500] }], 240)).toEqual({ part: 0, section: -1 });
    expect(spyState([{ top: -10, sections: [] }], 240)).toEqual({ part: 0, section: -1 });
    expect(spyState([], 240)).toEqual({ part: -1, section: -1 });
  });

  it('marks the first part as current, hides the other list and stops after cleanup', () => {
    const nav = page();
    const stop = bindScrollspy(document, window);
    const links = [...nav.querySelectorAll('[data-part-link]')];
    expect(links.map((a) => a.hasAttribute('aria-current'))).toEqual([true, false]);
    const tocs = [...nav.querySelectorAll<HTMLElement>('[data-toc]')];
    expect(tocs.map((t) => t.hidden)).toEqual([false, true]);
    const counter = document.querySelector<HTMLElement>('[data-ui-counter]');
    expect(counter?.textContent).toBe('Part 1 of 2');
    expect(counter?.hidden).toBe(false);
    stop();
    tocs.forEach((toc) => (toc.hidden = false));
    window.dispatchEvent(new Event('resize'));
    expect(tocs.map((t) => t.hidden)).toEqual([false, false]);
  });

  it('marks the heading in view of a Markdown text with a part', () => {
    page();
    const text = document.createElement('div');
    text.className = 'ui-markdown';
    text.dataset.part = '1';
    text.getBoundingClientRect = rect(0);
    const heading = document.createElement('h2');
    heading.id = 's1';
    heading.dataset.section = '';
    heading.getBoundingClientRect = rect(0);
    text.append(heading);
    document.querySelector('main')?.replaceChildren(text);
    const stop = bindScrollspy(document, window);
    expect(document.querySelector('[data-toc] a[aria-current]')?.getAttribute('href')).toBe('#s1');
    stop();
  });

  it('marks the section in view and writes it into the address once', async () => {
    const nav = page();
    document.getElementById('s1')!.getBoundingClientRect = rect(-100);
    document.getElementById('p1')!.getBoundingClientRect = rect(-100);
    Object.defineProperty(window, 'scrollY', { value: 50, configurable: true });
    const stop = bindScrollspy(document, window);
    expect(nav.querySelector('[data-toc] a[href="#s1"]')?.getAttribute('aria-current')).toBe(
      'location',
    );
    expect(window.location.hash).toBe('#s1');
    window.dispatchEvent(new Event('scroll'));
    window.dispatchEvent(new Event('scroll'));
    await new Promise((resolve) => requestAnimationFrame(resolve));
    window.dispatchEvent(new Event('hashchange'));
    expect(window.location.hash).toBe('#s1');
    stop();
  });

  it('writes the part into the address when no section is in view', () => {
    page();
    document.getElementById('p1')!.getBoundingClientRect = rect(-100);
    document.getElementById('s1')!.getBoundingClientRect = rect(5000);
    Object.defineProperty(window, 'scrollY', { value: 50, configurable: true });
    bindScrollspy(document, window)();
    expect(window.location.hash).toBe('#p1');
  });

  it('W23-3 clears the address it wrote when the page is back at the top', () => {
    page();
    document.getElementById('s1')!.getBoundingClientRect = rect(-100);
    document.getElementById('p1')!.getBoundingClientRect = rect(-100);
    Object.defineProperty(window, 'scrollY', { value: 50, configurable: true });
    const stop = bindScrollspy(document, window);
    expect(window.location.hash).toBe('#s1');
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
    window.dispatchEvent(new Event('resize'));
    expect(window.location.hash).toBe('');
    stop();
  });

  it('H-1 keeps the state of the page router when it writes and clears the address', () => {
    page();
    window.history.replaceState({ index: 3 }, '', '#');
    document.getElementById('s1')!.getBoundingClientRect = rect(-100);
    document.getElementById('p1')!.getBoundingClientRect = rect(-100);
    Object.defineProperty(window, 'scrollY', { value: 50, configurable: true });
    const stop = bindScrollspy(document, window);
    expect(window.location.hash).toBe('#s1');
    expect(window.history.state).toEqual({ index: 3 });
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
    window.dispatchEvent(new Event('resize'));
    expect(window.location.hash).toBe('');
    expect(window.history.state).toEqual({ index: 3 });
    stop();
  });

  it('W23-3 keeps an address that it did not write at the top of the page', () => {
    page();
    window.history.replaceState(null, '', '#s2');
    const stop = bindScrollspy(document, window);
    expect(window.location.hash).toBe('#s2');
    stop();
  });

  it('W23-3 counts only a Part, not the data-part of a chart or of StatTiles', () => {
    page();
    const chart = document.createElement('div');
    chart.dataset.part = '7';
    chart.getBoundingClientRect = rect(-100);
    document.getElementById('p1')!.append(chart);
    const tiles = document.createElement('dl');
    tiles.dataset.part = 'root';
    tiles.getBoundingClientRect = rect(-100);
    document.querySelector('main')!.append(tiles);
    document.getElementById('p1')!.getBoundingClientRect = rect(-100);
    bindScrollspy(document, window)();
    expect(document.querySelector('[data-ui-counter]')?.textContent).toBe('Part 1 of 2');
    expect(document.querySelector('[data-part-link="1"]')?.getAttribute('aria-current')).toBe(
      'location',
    );
  });

  it('LD-7 says the start text before the first part, and the part from there on', () => {
    page();
    const counter = document.querySelector<HTMLElement>('[data-ui-counter]')!;
    counter.dataset.start = 'Start';
    const [first, second] = [document.getElementById('p1')!, document.getElementById('p2')!];
    first.getBoundingClientRect = rect(900);
    const stop = bindScrollspy(document, window);
    expect(counter.textContent).toBe('Start');
    expect(document.querySelector('[aria-current]')).toBeNull();
    first.getBoundingClientRect = rect(0);
    window.dispatchEvent(new Event('resize'));
    expect(counter.textContent).toBe('Part 1 of 2');
    first.getBoundingClientRect = rect(-9000);
    second.getBoundingClientRect = rect(-5000);
    window.dispatchEvent(new Event('resize'));
    expect(counter.textContent).toBe('Part 2 of 2');
    stop();
  });

  it('keeps the number of the first part before it when there is no start text', () => {
    page();
    document.getElementById('p1')!.getBoundingClientRect = rect(900);
    bindScrollspy(document, window)();
    expect(document.querySelector('[data-ui-counter]')?.textContent).toBe('Part 1 of 2');
  });

  it('does nothing on a page with no parts', () => {
    document.body.replaceChildren();
    const counter = document.createElement('p');
    counter.dataset.uiCounter = '';
    document.body.append(counter);
    bindScrollspy(document, window)();
    expect(counter.textContent).toBe('');
  });

  it('C-42 keeps each list shown when a page with no parts scrolls', () => {
    document.body.replaceChildren();
    const toc = document.createElement('nav');
    toc.dataset.toc = '1';
    document.body.append(toc);
    const stop = bindScrollspy(document, window);
    window.dispatchEvent(new Event('resize'));
    window.dispatchEvent(new Event('hashchange'));
    expect(toc.hidden).toBe(false);
    stop();
  });

  it('C-42 runs no queued frame after cleanup', async () => {
    const nav = page();
    const stop = bindScrollspy(document, window);
    const counter = document.querySelector<HTMLElement>('[data-ui-counter]')!;
    counter.textContent = 'cleared';
    window.dispatchEvent(new Event('scroll'));
    stop();
    await new Promise((resolve) => requestAnimationFrame(resolve));
    expect(counter.textContent).toBe('cleared');
    expect(nav).toBeTruthy();
  });

  it('W23-3 marks the link inside a row that holds data-part-link, not the row', () => {
    page();
    const list = document.createElement('ol');
    const rows = ['1', '2'].map((n) => {
      const row = document.createElement('li');
      row.dataset.partLink = n;
      const a = document.createElement('a');
      a.href = `#p${n}`;
      row.append(a);
      list.append(row);
      return row;
    });
    document.body.prepend(list);
    const stop = bindScrollspy(document, window);
    expect(rows.map((row) => row.hasAttribute('aria-current'))).toEqual([false, false]);
    expect(rows.map((row) => row.querySelector('a')?.getAttribute('aria-current'))).toEqual([
      'location',
      null,
    ]);
    stop();
  });

  it('W23-3 binds a page once, however many components ask, and again after cleanup', () => {
    page();
    const real = window.addEventListener.bind(window);
    let added = 0;
    window.addEventListener = ((...args: Parameters<typeof real>) => {
      added += 1;
      real(...args);
    }) as typeof window.addEventListener;
    try {
      const stop = bindPageScrollspy(window);
      const count = added;
      expect(count).toBeGreaterThan(0);
      bindPageScrollspy(window)();
      expect(added).toBe(count);
      stop();
      bindPageScrollspy(window)();
      expect(added).toBe(count * 2);
    } finally {
      window.addEventListener = real;
    }
  });

  it('W23-3 reads the page again at each update, so a list added after the bind is marked', () => {
    document.body.replaceChildren();
    const stop = bindScrollspy(document, window);
    const nav = page();
    window.dispatchEvent(new Event('resize'));
    expect(nav.querySelector('[data-part-link="1"]')?.getAttribute('aria-current')).toBe(
      'location',
    );
    stop();
  });

  it('W23-3 calls a part in view only while the line is between its top and its bottom', () => {
    expect(inView({ top: 10, bottom: 500 }, 240)).toBe(true);
    expect(inView({ top: 300, bottom: 900 }, 240)).toBe(false);
    expect(inView({ top: -900, bottom: 100 }, 240)).toBe(false);
  });

  it('W23-3 marks no Link before the first part starts, and keeps the Toc of the first part', () => {
    const nav = page();
    document.getElementById('p1')!.getBoundingClientRect = () =>
      ({ top: 600, bottom: 1200 }) as DOMRect;
    const stop = bindScrollspy(document, window);
    expect(nav.querySelectorAll('[aria-current]')).toHaveLength(0);
    const tocs = [...nav.querySelectorAll<HTMLElement>('[data-toc]')];
    expect(tocs.map((t) => t.hidden)).toEqual([false, true]);
    stop();
  });

  it('W23-3 marks no Link after the last part ends', () => {
    const nav = page();
    for (const id of ['p1', 's1'])
      document.getElementById(id)!.getBoundingClientRect = () =>
        ({ top: -3000, bottom: -2000 }) as DOMRect;
    for (const id of ['p2', 's2'])
      document.getElementById(id)!.getBoundingClientRect = () =>
        ({ top: -1000, bottom: 10 }) as DOMRect;
    const stop = bindScrollspy(document, window);
    expect(nav.querySelectorAll('[aria-current]')).toHaveLength(0);
    stop();
  });

  it('W23-3 keeps a Toc shown while it holds the focus, and hides it after the focus leaves', async () => {
    const nav = page();
    const stop = bindScrollspy(document, window);
    const second = nav.querySelector<HTMLElement>('[data-toc="2"]')!;
    second.hidden = false;
    const link = second.querySelector('a')!;
    link.focus();
    window.dispatchEvent(new Event('resize'));
    expect(second.hidden).toBe(false);
    link.blur();
    document.body.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
    await new Promise((resolve) => requestAnimationFrame(resolve));
    expect(second.hidden).toBe(true);
    stop();
  });
});
