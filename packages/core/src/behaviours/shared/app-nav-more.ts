import { bindDisclosure } from './disclosure.ts';

type Parts = {
  list: HTMLElement;
  more: HTMLElement;
  button: HTMLButtonElement;
  rest: HTMLElement;
};

function partsOf(root: HTMLElement): Parts | undefined {
  const find = <T extends HTMLElement>(name: string) =>
    root.querySelector<T>(`[data-part="${name}"]`);
  const list = find('list');
  const more = find('more');
  const button = find<HTMLButtonElement>('more-button');
  const rest = find('more-list');
  return list && more && button && rest ? { list, more, button, rest } : undefined;
}

const rowsOf = (list: HTMLElement) => [...list.children] as HTMLElement[];
const isCurrent = (row: HTMLElement) => row.querySelector('[aria-current]') !== null;

function fit({ list, more, rest }: Parts): void {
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
  if (!isBar || !wraps()) return;
  more.hidden = false;
  for (let index = rows.length - 1; index >= 0 && wraps(); index -= 1) {
    const row = rows[index];
    if (row && !isCurrent(row)) show(index, false);
  }
}

export function bindMore(root: HTMLElement): () => void {
  const parts = partsOf(root);
  if (!parts) return () => undefined;
  const { list, more, button } = parts;
  const page = root.ownerDocument;
  const update = (): void => {
    const focused = page.activeElement;
    fit(parts);
    if (!(focused instanceof HTMLElement) || !root.contains(focused)) return;
    if (focused.closest('[hidden]'))
      (more.hidden ? list.querySelector('a') : button)?.focus({ preventScroll: true });
    else if (focused !== page.activeElement) focused.focus({ preventScroll: true });
  };
  const sizes = new ResizeObserver(update);
  const content = new MutationObserver(update);
  const { fonts } = page as Partial<Pick<Document, 'fonts'>>;
  const stop = bindDisclosure(more, button);
  for (const box of [root, ...root.children]) if (box !== list && box !== more) sizes.observe(box);
  content.observe(list, {
    attributeFilter: ['aria-current'],
    characterData: true,
    childList: true,
    subtree: true,
  });
  fonts?.addEventListener('loadingdone', update);
  update();
  return () => {
    sizes.disconnect();
    content.disconnect();
    fonts?.removeEventListener('loadingdone', update);
    stop();
    for (const row of rowsOf(list)) row.hidden = false;
    more.hidden = true;
  };
}
