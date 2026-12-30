import { watchContent } from './shared/new-content.ts';
import { atPageEnd, scrollTarget } from './shared/scroll-target.ts';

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

const endState = (parts: readonly PartBox[]): SpyState => ({
  part: parts.length - 1,
  section: (parts.at(-1)?.sections.length ?? 0) - 1,
});

const startsBefore = (section: Element, node: Element): boolean =>
  section === node ||
  (section.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;

const SECTIONS = [
  ':scope > [data-section]',
  ':scope > .ui-markdown:not([data-part]) > [data-section]',
].join();

const WATCHED = '[data-part], [data-section], [data-toc], [data-part-link], [data-ui-counter]';

const jumpState = (
  jump: Element,
  parts: readonly Element[],
  sectionsOf: readonly (readonly Element[])[],
  boxes: readonly PartBox[],
  line: number,
): SpyState | undefined => {
  const part = parts.findIndex((each) => each.contains(jump));
  if (part < 0) return undefined;
  const own = (sectionsOf[part] ?? []).findLastIndex((section) => startsBefore(section, jump));
  const { top = 0, sections = [] } = boxes[part] ?? {};
  const starts = (sections[0] ?? Infinity) <= top + line;
  return { part, section: own < 0 && starts ? 0 : own };
};

const isOuterPart = (part: Element): boolean =>
  !part.parentElement?.closest(':is(.ui-part, .ui-markdown)[data-part]');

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
  const target = scrollTarget(win);
  let shown = '';
  const update = (): void => {
    const parts = all('main :is(.ui-part, .ui-markdown)[data-part]').filter(isOuterPart);
    if (!parts.length) return;
    const links = all('[data-part-link]');
    const tocs = all('[data-toc]');
    const tocLinks = all('[data-toc] a');
    const counters = all('[data-ui-counter]');
    const sectionsOf = parts.map((part) => [...part.querySelectorAll<HTMLElement>(SECTIONS)]);
    const line = win.innerHeight * LINE_SHARE;
    const boxes = parts.map((part, i) => ({
      top: top(part),
      sections: (sectionsOf[i] ?? []).map(top),
    }));
    const jump = target.read();
    const jumped = jump && jumpState(jump, parts, sectionsOf, boxes, line);
    const atEnd = !jumped && atPageEnd(win);
    const state = jumped ?? (atEnd ? endState(boxes) : spyState(boxes, line));
    const part = parts[state.part];
    const number = part?.dataset.part ?? '';
    const box = part?.getBoundingClientRect();
    const onScreen = box && inView({ top: atEnd ? line : box.top, bottom: box.bottom }, line);
    const shownPart = jumped || onScreen ? number : undefined;
    const section = shownPart === undefined ? undefined : sectionsOf[state.part]?.[state.section];
    links.forEach((link) => mark(linkOf(link), link.dataset.partLink === shownPart));
    tocs.forEach((toc) => {
      toc.hidden = toc.dataset.toc !== number && !focused(toc);
    });
    tocLinks.forEach((a) => mark(a, !!section && a.getAttribute('href') === `#${section.id}`));
    const isBefore = shownPart === undefined && !atEnd && (boxes[0]?.top ?? line) > line;
    counters.forEach((counter) => {
      const { text = '', start } = counter.dataset;
      counter.hidden = false;
      counter.textContent = (isBefore && start !== undefined ? start : text)
        .replace('{part}', number)
        .replace('{total}', String(parts.length));
    });
    const id =
      (jumped && jump?.id) || section?.id || (shownPart === undefined ? '' : part?.id) || '';
    if (win.scrollY === 0 && shown && !jumped) {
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
  const onHashChange = (event: Event): void => {
    if ('newURL' in event) target.aim(String(event.newURL));
    update();
  };
  const onScrollEnd = (): void => {
    target.settle();
    onScroll();
  };
  win.addEventListener('scroll', onScroll, { passive: true });
  win.addEventListener('scrollend', onScrollEnd);
  win.addEventListener('resize', update);
  win.addEventListener('hashchange', onHashChange);
  win.addEventListener('focusout', onScroll);
  const height = new ResizeObserver(onScroll);
  height.observe(win.document.body);
  const stopWatch = watchContent(win.document.body, WATCHED, onScroll);
  target.aim(win.location.href);
  update();
  return () => {
    win.cancelAnimationFrame(frame);
    height.disconnect();
    stopWatch();
    win.removeEventListener('scroll', onScroll);
    win.removeEventListener('resize', update);
    win.removeEventListener('scrollend', onScrollEnd);
    win.removeEventListener('hashchange', onHashChange);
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
