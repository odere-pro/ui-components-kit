import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { bindScrollspy } from './scrollspy.ts';

const VIEW = 1000;
const FOOTER = 100;
const HEIGHTS: Record<string, number> = { a: 2000, b: 100, c: 2000, d: 200, e: 100 };

let stop = (): void => undefined;
let nav: HTMLElement;
let height = 0;

const set = (target: object, name: string, value: number) =>
  Object.defineProperty(target, name, { value, configurable: true });

const place = (node: HTMLElement, top: number, size: number) => {
  node.getBoundingClientRect = () =>
    ({ top: top - window.scrollY, bottom: top + size - window.scrollY }) as DOMRect;
};

const link = (id: string, part?: string) => {
  const a = document.createElement('a');
  a.href = `#${id}`;
  if (part !== undefined) a.dataset.partLink = part;
  return a;
};

const build = (footer = FOOTER) => {
  const main = document.createElement('main');
  nav = document.createElement('nav');
  let top = 0;
  Object.entries(HEIGHTS).forEach(([id, size], index) => {
    const number = String(index + 1);
    const part = document.createElement('section');
    part.className = 'ui-part';
    part.dataset.part = number;
    part.id = id;
    const section = document.createElement('section');
    section.dataset.section = '';
    section.id = `${id}-text`;
    const word = document.createElement('p');
    word.id = `${id}-word`;
    section.append(word);
    part.append(section);
    [part, section, word].forEach((node) => place(node, top, size));
    main.append(part);
    const toc = document.createElement('nav');
    toc.dataset.toc = number;
    toc.append(link(section.id));
    nav.append(link(id, number), toc);
    top += size;
  });
  height = top + footer;
  set(document.documentElement, 'scrollHeight', height);
  document.body.replaceChildren(nav, main);
};

const scrollTo = async (top: number) => {
  set(window, 'scrollY', Math.max(0, Math.min(top, height - VIEW)));
  window.dispatchEvent(new Event('scroll'));
  await new Promise((resolve) => requestAnimationFrame(resolve));
};

const topOf = (id: string) =>
  document.getElementById(id)!.getBoundingClientRect().top + window.scrollY;

const fromLink = new WeakSet<Event>();

const dropEventOfReplaceState = (event: Event) => {
  if (!fromLink.has(event)) event.stopImmediatePropagation();
};

const follow = (id: string) => {
  window.history.pushState(null, '', `#${id}`);
  const event = Object.assign(new Event('hashchange'), { newURL: window.location.href });
  fromLink.add(event);
  window.dispatchEvent(event);
};

const jump = async (id: string, margin = 0) => {
  follow(id);
  await scrollTo(topOf(id) - margin);
};

const current = () =>
  [...nav.querySelectorAll('[aria-current]')].map((a) => a.getAttribute('href'));

beforeEach(() => {
  set(window, 'innerHeight', VIEW);
  set(window, 'scrollY', 0);
  window.addEventListener('hashchange', dropEventOfReplaceState);
  build();
  stop = bindScrollspy(document, window);
});

afterEach(() => {
  stop();
  window.removeEventListener('hashchange', dropEventOfReplaceState);
  set(window, 'scrollY', 0);
  set(document.documentElement, 'scrollHeight', 0);
  window.history.replaceState(null, '', '#');
});

describe('C-1 scrollspy and a jump', () => {
  it('marks a short part that the reader jumps to, not the part after it', async () => {
    await jump('b');
    expect(current()).toEqual(['#b', '#b-text']);
    expect(window.location.hash).toBe('#b');
  });

  it('marks a short section that the reader jumps to', async () => {
    await jump('b-text');
    expect(current()).toEqual(['#b', '#b-text']);
    expect(window.location.hash).toBe('#b-text');
  });

  it('marks the section around a target inside it, and keeps the address of the target', async () => {
    await jump('b-word');
    expect(current()).toEqual(['#b', '#b-text']);
    expect(window.location.hash).toBe('#b-word');
  });

  it('reads the space that the page keeps above a target', async () => {
    document.getElementById('b')!.style.scrollMarginTop = '55px';
    await jump('b', 55);
    expect(current()).toEqual(['#b', '#b-text']);
  });

  it('marks each target near the end of the page, also when the page does not move', async () => {
    await jump('d');
    expect(current()).toEqual(['#d', '#d-text']);
    follow('e');
    expect(current()).toEqual(['#e', '#e-text']);
    follow('d');
    expect(current()).toEqual(['#d', '#d-text']);
  });

  it('gives the mark back to the scroll when the reader scrolls again', async () => {
    await jump('b');
    await scrollTo(topOf('b') + 5);
    expect(current()).toEqual(['#c', '#c-text']);
    expect(window.location.hash).toBe('#c-text');
    await scrollTo(topOf('b'));
    expect(current()).toEqual(['#c', '#c-text']);
  });

  it('gives the mark back when the reader scrolls in small steps', async () => {
    await jump('b');
    await scrollTo(topOf('b') + 1);
    await scrollTo(topOf('b') + 2);
    expect(current()).toEqual(['#c', '#c-text']);
  });

  it('marks the target at the end of a smooth scroll, and the parts on the way before that', async () => {
    follow('b');
    await scrollTo(500);
    expect(current()).toEqual(['#a', '#a-text']);
    await scrollTo(1900);
    await scrollTo(topOf('b'));
    expect(current()).toEqual(['#b', '#b-text']);
    expect(window.location.hash).toBe('#b');
  });

  it('forgets a jump that the reader stopped on the way', async () => {
    follow('d');
    await scrollTo(1500);
    window.dispatchEvent(new Event('scrollend'));
    await scrollTo(height);
    expect(current()).toEqual(['#e', '#e-text']);
  });

  it('marks the target of an address that opens the page', async () => {
    stop();
    window.history.replaceState(null, '', '#b');
    stop = bindScrollspy(document, window);
    expect(current()).toEqual(['#a', '#a-text']);
    await scrollTo(topOf('b'));
    expect(current()).toEqual(['#b', '#b-text']);
  });

  it('marks the place on the screen for a target outside the parts or an address that fails', async () => {
    for (const id of ['nothing', '%']) {
      await jump('b');
      follow(id);
      await scrollTo(topOf('b') + 5);
      expect(current()).toEqual(['#c', '#c-text']);
    }
  });
});

describe('C-1 scrollspy and a Markdown text', () => {
  const place3 = () => {
    const part = document.getElementById('c')!;
    const sections = ['one', 'two', 'three'].map((id, index) => {
      const section = document.createElement('section');
      section.dataset.section = '';
      section.id = id;
      place(section, topOf('c') + 10 + index * 200, 200);
      return section;
    });
    const note = document.createElement('p');
    note.id = 'note';
    place(note, topOf('c') + 700, 50);
    const toc = nav.querySelector<HTMLElement>('[data-toc="3"]')!;
    toc.replaceChildren(...sections.map(({ id }) => link(id)));
    return { part, sections, note };
  };

  it('marks the last section for a target after it, such as a footnote', async () => {
    const { part, sections, note } = place3();
    part.replaceChildren(...sections, note);
    await jump('note');
    expect(current()).toEqual(['#c', '#three']);
  });

  it('marks the sections of a Markdown text with no part of its own, inside a Part', async () => {
    const { part, sections, note } = place3();
    const text = document.createElement('article');
    text.className = 'ui-markdown';
    text.append(...sections, note);
    part.replaceChildren(text);
    await jump('two');
    expect(current()).toEqual(['#c', '#two']);
  });
});

describe('C-1 scrollspy and a Part inside a Part', () => {
  for (const outer of ['ui-part', 'ui-markdown'])
    it(`keeps the mark and the address on the outer part, ${outer}`, async () => {
      const part = document.getElementById('c')!;
      part.className = outer;
      const example = document.createElement('section');
      example.className = 'ui-part';
      example.dataset.part = '1';
      example.id = 'example-part';
      place(example, topOf('c') + 100, 1500);
      document.getElementById('c-text')!.append(example);
      await scrollTo(topOf('c') + 500);
      expect(current()).toEqual(['#c', '#c-text']);
      expect([...nav.querySelectorAll<HTMLElement>('[data-toc]')].map((toc) => toc.hidden)).toEqual(
        [true, true, false, true, true],
      );
      expect(window.location.hash).toBe('#c-text');
      await jump('example-part');
      expect(current()).toEqual(['#c', '#c-text']);
      await scrollTo(height);
      expect(current()).toEqual(['#e', '#e-text']);
    });
});

describe('C-1 scrollspy at the end of the page', () => {
  it('marks a short last part and its last section', async () => {
    await scrollTo(height);
    expect(current()).toEqual(['#e', '#e-text']);
    expect(window.location.hash).toBe('#e-text');
    await scrollTo(height - VIEW - 20);
    expect(current()).toEqual(['#c', '#c-text']);
  });

  it('marks no part when the last part ends above the line', async () => {
    build(900);
    await scrollTo(height);
    expect(current()).toEqual([]);
  });

  it('marks the first part on a page that does not scroll', () => {
    set(document.documentElement, 'scrollHeight', VIEW);
    window.dispatchEvent(new Event('resize'));
    expect(current()).toEqual(['#a', '#a-text']);
  });

  it('marks the first part on a page that is 1 px too long to fit', () => {
    set(document.documentElement, 'scrollHeight', VIEW + 1);
    window.dispatchEvent(new Event('resize'));
    expect(current()).toEqual(['#a', '#a-text']);
  });
});
