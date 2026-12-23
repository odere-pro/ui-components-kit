export type PartBox = { top: number; sections: number[] };
export type SpyState = { part: number; section: number };

const LINE_SHARE = 0.3;

export function lastAbove(tops: readonly number[], line: number): number {
  let found = tops.length ? 0 : -1;
  tops.forEach((top, i) => {
    if (top <= line) found = i;
  });
  return found;
}

export const inView = (box: { top: number; bottom: number }, line: number): boolean =>
  box.top <= line && box.bottom > line;

export function spyState(parts: readonly PartBox[], line: number): SpyState {
  const part = lastAbove(
    parts.map((box) => box.top),
    line,
  );
  const sections = parts[part]?.sections ?? [];
  const first = sections[0];
  const section = first !== undefined && first <= line ? lastAbove(sections, line) : -1;
  return { part, section };
}

const linkOf = (node: Element): Element =>
  node instanceof HTMLAnchorElement ? node : (node.querySelector('a') ?? node);

const mark = (node: Element, on: boolean): void => {
  if (on) node.setAttribute('aria-current', 'location');
  else node.removeAttribute('aria-current');
};

export function bindScrollspy(root: ParentNode, win: Window): () => void {
  const all = (selector: string): HTMLElement[] => [
    ...root.querySelectorAll<HTMLElement>(selector),
  ];
  const top = (node: Element): number => node.getBoundingClientRect().top;
  const focused = (node: Element): boolean => node.contains(node.ownerDocument.activeElement);
  let shown = '';
  const update = (): void => {
    const parts = all('main :is(.ui-part, .ui-markdown)[data-part]');
    if (!parts.length) return;
    const links = all('[data-part-link]');
    const tocs = all('[data-toc]');
    const tocLinks = all('[data-toc] a');
    const counters = all('[data-ui-counter]');
    const sectionsOf = parts.map((part) => [
      ...part.querySelectorAll<HTMLElement>(':scope > [data-section]'),
    ]);
    const line = win.innerHeight * LINE_SHARE;
    const state = spyState(
      parts.map((part, i) => ({ top: top(part), sections: (sectionsOf[i] ?? []).map(top) })),
      line,
    );
    const part = parts[state.part];
    const number = part?.dataset.part ?? '';
    const shownPart = part && inView(part.getBoundingClientRect(), line) ? number : undefined;
    const section = shownPart === undefined ? undefined : sectionsOf[state.part]?.[state.section];
    links.forEach((link) => mark(linkOf(link), link.dataset.partLink === shownPart));
    tocs.forEach((toc) => {
      toc.hidden = toc.dataset.toc !== number && !focused(toc);
    });
    tocLinks.forEach((a) => mark(a, !!section && a.getAttribute('href') === `#${section.id}`));
    counters.forEach((counter) => {
      counter.textContent = (counter.dataset.text ?? '')
        .replace('{part}', number)
        .replace('{total}', String(parts.length));
    });
    const id = section?.id || (shownPart === undefined ? '' : part?.id) || '';
    if (win.scrollY === 0 && shown) {
      shown = '';
      win.history.replaceState(win.history.state, '', win.location.href.split('#')[0]);
    } else if (id && id !== shown && win.scrollY > 0) {
      shown = id;
      win.history.replaceState(win.history.state, '', `#${id}`);
    }
  };
  let frame = 0;
  const onScroll = (): void => {
    if (frame) return;
    frame = win.requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  };
  win.addEventListener('scroll', onScroll, { passive: true });
  win.addEventListener('resize', update);
  win.addEventListener('hashchange', update);
  win.addEventListener('focusout', onScroll);
  update();
  return () => {
    win.cancelAnimationFrame(frame);
    win.removeEventListener('scroll', onScroll);
    win.removeEventListener('resize', update);
    win.removeEventListener('hashchange', update);
    win.removeEventListener('focusout', onScroll);
  };
}

const boundPages = new WeakSet<Document>();

export function bindPageScrollspy(win: Window): () => void {
  const page = win.document;
  if (boundPages.has(page)) return () => undefined;
  boundPages.add(page);
  const stop = bindScrollspy(page, win);
  return () => {
    stop();
    boundPages.delete(page);
  };
}
