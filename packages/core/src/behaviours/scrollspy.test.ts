import { afterEach, describe, expect, it } from 'vitest';
import { bindScrollspy, lastAbove, spyState } from './scrollspy.ts';

const rect = (top: number) => () => ({ top }) as DOMRect;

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
    part.dataset.part = n;
    part.id = `p${n}`;
    const section = document.createElement('section');
    section.dataset.section = '';
    section.id = `s${n}`;
    part.append(section);
    if (n === '2') {
      part.getBoundingClientRect = rect(5000);
      section.getBoundingClientRect = rect(5000);
    }
    main.append(part);
  }
  const counter = document.createElement('p');
  counter.dataset.uiCounter = '';
  counter.dataset.text = 'Part {part} of {total}';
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
    expect(document.querySelector('[data-ui-counter]')?.textContent).toBe('Part 1 of 2');
    stop();
    tocs.forEach((toc) => (toc.hidden = false));
    window.dispatchEvent(new Event('resize'));
    expect(tocs.map((t) => t.hidden)).toEqual([false, false]);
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
});
