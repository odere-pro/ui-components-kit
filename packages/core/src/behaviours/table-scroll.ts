import { bindEach, bindOnce } from './shared/bind.ts';

const BOX = '.ui-table[role="region"]';

const MARK = 'uiScrollBound';

const scrolls = (box: HTMLElement): boolean =>
  box.scrollWidth > box.clientWidth || box.scrollHeight > box.clientHeight;

export function bindTableScroll(box: HTMLElement): () => void {
  const bind = () => {
    if (box.getAttribute('tabindex') !== '0') return undefined;
    const setStop = (): void => {
      box.tabIndex = scrolls(box) ? 0 : -1;
    };
    const sizes = new ResizeObserver(setStop);
    sizes.observe(box);
    for (const part of box.children) sizes.observe(part);
    setStop();
    return () => {
      sizes.disconnect();
      box.tabIndex = 0;
    };
  };
  return bindOnce(box, bind, MARK);
}

export const bindTableScrolls = (scope: ParentNode): (() => void) =>
  bindEach(scope, BOX, bindTableScroll);

export const focusTable = (part: Element, options?: FocusOptions): void =>
  part.closest<HTMLElement>('.ui-table')?.focus(options);
