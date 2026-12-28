import { bindEach, bindOnce } from './shared/bind.ts';

const PART_OF_A_PIXEL = 0.5;

const widthOf = (element: HTMLElement): number => element.getBoundingClientRect().width;

export function bindStickyHead(box: HTMLElement): () => void {
  return bindOnce(box, () => {
    const table = box.querySelector<HTMLElement>(':scope > table');
    if (!table) return undefined;
    const compare = (): void => {
      box.toggleAttribute('data-fits', widthOf(table) <= widthOf(box) + PART_OF_A_PIXEL);
    };
    const sizes = new ResizeObserver(compare);
    sizes.observe(box);
    sizes.observe(table);
    compare();
    return () => {
      sizes.disconnect();
      box.removeAttribute('data-fits');
    };
  });
}

export const bindStickyHeads = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-sticky-head]', bindStickyHead);
