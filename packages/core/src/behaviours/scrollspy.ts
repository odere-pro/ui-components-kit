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

const mark = (node: Element, on: boolean): void => {
  if (on) node.setAttribute('aria-current', 'location');
  else node.removeAttribute('aria-current');
};

export function bindScrollspy(root: ParentNode, win: Window): () => void {
  const parts = [...root.querySelectorAll<HTMLElement>('main [data-part]')];
  const links = [...root.querySelectorAll<HTMLElement>('[data-part-link]')];
  const tocs = [...root.querySelectorAll<HTMLElement>('[data-toc]')];
  const tocLinks = [...root.querySelectorAll<HTMLElement>('[data-toc] a')];
  const counters = [...root.querySelectorAll<HTMLElement>('[data-ui-counter]')];
  const sectionsOf = parts.map((part) => [
    ...part.querySelectorAll<HTMLElement>(':scope > [data-section]'),
  ]);
  const top = (node: Element): number => node.getBoundingClientRect().top;
  let shown = '';
  const update = (): void => {
    if (!parts.length) return;
    const state = spyState(
      parts.map((part, i) => ({ top: top(part), sections: (sectionsOf[i] ?? []).map(top) })),
      win.innerHeight * LINE_SHARE,
    );
    const part = parts[state.part];
    const number = part?.dataset.part ?? '';
    const section = sectionsOf[state.part]?.[state.section];
    links.forEach((link) => mark(link, link.dataset.partLink === number));
    tocs.forEach((toc) => {
      toc.hidden = toc.dataset.toc !== number;
    });
    tocLinks.forEach((a) => mark(a, !!section && a.getAttribute('href') === `#${section.id}`));
    counters.forEach((counter) => {
      counter.textContent = (counter.dataset.text ?? '')
        .replace('{part}', number)
        .replace('{total}', String(parts.length));
    });
    const id = section?.id || part?.id || '';
    if (id && id !== shown && win.scrollY > 0) {
      shown = id;
      win.history.replaceState(null, '', `#${id}`);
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
  update();
  return () => {
    win.cancelAnimationFrame(frame);
    win.removeEventListener('scroll', onScroll);
    win.removeEventListener('resize', update);
    win.removeEventListener('hashchange', update);
  };
}
