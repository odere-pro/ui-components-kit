type TabRow = {
  reveal: (item: HTMLElement, behavior?: ScrollBehavior) => void;
  watch: (items: readonly HTMLElement[]) => void;
  stop: () => void;
};

const isRightToLeft = (element: HTMLElement): boolean =>
  getComputedStyle(element).direction === 'rtl';

export const stepOf = (key: string, element: HTMLElement): number => {
  if (key !== 'ArrowLeft' && key !== 'ArrowRight') return 0;
  return (key === 'ArrowRight') === isRightToLeft(element) ? -1 : 1;
};

const hiddenEnds = (row: HTMLElement): string => {
  const room = row.scrollWidth - row.clientWidth;
  const left = isRightToLeft(row) ? room + row.scrollLeft : row.scrollLeft;
  const ends = [...(left > 1 ? ['left'] : []), ...(room - left > 1 ? ['right'] : [])];
  return ends.join(' ');
};

export function tabRow(row: HTMLElement, resized: () => void): TabRow {
  const fade = (): void => {
    const ends = hiddenEnds(row);
    if (ends === '') delete row.dataset.uiMore;
    else if (row.dataset.uiMore !== ends) row.dataset.uiMore = ends;
  };
  const sizes = new ResizeObserver(() => {
    resized();
    fade();
  });
  sizes.observe(row);
  row.addEventListener('scroll', fade);

  const reveal = (item: HTMLElement, behavior: ScrollBehavior = 'auto'): void => {
    const view = row.getBoundingClientRect();
    const box = item.getBoundingClientRect();
    const space = Number.parseFloat(getComputedStyle(row).scrollPaddingLeft) || 0;
    const before = box.left - view.left - space;
    const after = box.right - view.right + space;
    const left = before < 0 ? before : Math.min(Math.max(after, 0), before);
    if (left !== 0) row.scrollTo({ left: row.scrollLeft + left, behavior });
  };

  return {
    reveal,
    watch: (items) => {
      for (const item of items) sizes.observe(item);
      fade();
    },
    stop: () => {
      sizes.disconnect();
      row.removeEventListener('scroll', fade);
      delete row.dataset.uiMore;
    },
  };
}
