import { nextFrame } from '../frame.ts';
import { bindDisclosure } from './disclosure.ts';

type Parts = {
  list: HTMLElement;
  more: HTMLElement;
  button: HTMLButtonElement;
  rest: HTMLElement;
  menu: HTMLElement | null;
};

function partsOf(root: HTMLElement): Parts | undefined {
  const find = <T extends HTMLElement>(name: string) =>
    root.querySelector<T>(`[data-part="${name}"]`);
  const list = find('list');
  const more = find('more');
  const button = find<HTMLButtonElement>('more-button');
  const rest = find('more-list');
  return list && more && button && rest
    ? { list, more, button, rest, menu: find('menu-button') }
    : undefined;
}

const rowsOf = (list: HTMLElement) => [...list.children] as HTMLElement[];
const isCurrent = (row: HTMLElement) => row.querySelector('[aria-current]') !== null;

function fit({ list, more, button, rest }: Parts): boolean {
  const rows = rowsOf(list);
  const twins = rowsOf(rest);
  const show = (index: number, inBar: boolean): void => {
    const [row, twin] = [rows[index], twins[index]];
    if (row) row.hidden = !inBar;
    if (twin) twin.hidden = inBar;
  };
  const wraps = (): boolean => {
    const shown = rows.filter((row) => !row.hidden);
    return shown.some((row) => row.offsetTop > (shown[0]?.offsetTop ?? 0));
  };
  rows.forEach((_, index) => show(index, true));
  more.hidden = false;
  const isBar = getComputedStyle(more).display !== 'none';
  more.hidden = true;
  if (!isBar || !wraps()) {
    button.setAttribute('aria-expanded', 'false');
    return isBar;
  }
  more.hidden = false;
  for (let index = rows.length - 1; index >= 0 && wraps(); index -= 1) {
    const row = rows[index];
    if (row && !isCurrent(row)) show(index, false);
  }
  return isBar;
}

function placeOf({ list, more, button, rest, menu }: Parts, focused: Element, isBar: boolean) {
  if (!isBar) return focused !== menu && focused.getClientRects().length === 0 ? menu : null;
  if (!focused.closest('[hidden]')) return null;
  if (!more.hidden) return button;
  const index = rowsOf(rest).findIndex((row) => row.contains(focused));
  return rowsOf(list)[Math.max(index, 0)]?.querySelector<HTMLElement>('a, button') ?? null;
}

export function bindMore(root: HTMLElement): () => void {
  const parts = partsOf(root);
  if (!parts) return () => undefined;
  const { list, more } = parts;
  const page = root.ownerDocument;
  const seen = new WeakSet<Element>();
  let isBound = true;
  let waits = false;
  const update = (): void => {
    if (!isBound) return;
    const focused = page.activeElement;
    const isBar = fit(parts);
    if (!(focused instanceof HTMLElement) || !root.contains(focused)) return;
    const place = placeOf(parts, focused, isBar);
    if (place) place.focus({ preventScroll: true });
    else if (focused !== page.activeElement) focused.focus({ preventScroll: true });
  };
  const sizes = new ResizeObserver(update);
  const links = new ResizeObserver(() => {
    if (waits) return;
    waits = true;
    nextFrame(() => {
      waits = false;
      update();
    });
  });
  const watch = (): void => {
    const boxes = [root, ...root.children].filter((box) => box !== list && box !== more);
    const rows = rowsOf(list);
    for (const box of [...boxes, ...rows]) {
      if (seen.has(box)) continue;
      seen.add(box);
      (box.parentElement === list ? links : sizes).observe(box);
    }
  };
  const content = new MutationObserver(() => {
    watch();
    update();
  });
  const { fonts } = page as Partial<Pick<Document, 'fonts'>>;
  const stop = bindDisclosure(more, parts.button);
  root.dataset.uiFits = '';
  watch();
  content.observe(root, {
    attributeFilter: ['aria-current'],
    characterData: true,
    childList: true,
    subtree: true,
  });
  fonts?.addEventListener('loadingdone', update);
  update();
  return () => {
    isBound = false;
    sizes.disconnect();
    links.disconnect();
    content.disconnect();
    fonts?.removeEventListener('loadingdone', update);
    stop();
    delete root.dataset.uiFits;
    for (const row of rowsOf(list)) row.hidden = false;
    more.hidden = true;
  };
}
