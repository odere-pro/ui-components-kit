import { bindEach, bindOnce } from './shared/bind.ts';

export { showPage } from './shared/pager-page.ts';

export const keyboard = [
  { key: 'Tab', does: 'Moves to the next control' },
  { key: 'Enter, Space', does: 'Goes to the page of the focused Button' },
  { key: 'Enter', does: 'Follows the focused link' },
];

const BUTTON = 'button:is([data-part="previous"], [data-part="number"], [data-part="next"])';

const isOff = (control: Element): boolean => control.getAttribute('aria-disabled') === 'true';

const CHOICE_KEYS = /^(?:Arrow\w+|Home|End|Page(?:Up|Down)|Enter|.)$/u;

const changesChoice = ({ key, ctrlKey, metaKey, altKey }: KeyboardEvent): boolean =>
  key === 'ArrowUp' ||
  key === 'ArrowDown' ||
  (CHOICE_KEYS.test(key) && !(ctrlKey || metaKey || altKey));

const selectOf = (target: EventTarget | null): HTMLSelectElement | null =>
  target instanceof Element ? target.closest<HTMLSelectElement>('[data-part="size"] select') : null;

export function bindPager(root: HTMLElement): () => void {
  const send = (type: string, detail: object): void => {
    root.dispatchEvent(new CustomEvent(type, { bubbles: true, detail }));
  };
  const onClick = ({ target }: Event): void => {
    const button = target instanceof Element ? target.closest<HTMLElement>(BUTTON) : null;
    if (!button || isOff(button) || button.hasAttribute('aria-current')) return;
    send('changePage', { page: Number(button.dataset.page) });
  };
  const onChange = ({ target }: Event): void => {
    const select = selectOf(target);
    if (!select) return;
    if (isOff(select)) select.value = select.dataset.size ?? '';
    else send('changeSize', { size: Number(select.value) });
  };
  const holdSelect = (event: Event): void => {
    const select = selectOf(event.target);
    if (!select || !isOff(select)) return;
    if (!(event instanceof KeyboardEvent) || changesChoice(event)) event.preventDefault();
  };
  return bindOnce(root, () => {
    root.addEventListener('click', onClick);
    root.addEventListener('change', onChange);
    root.addEventListener('mousedown', holdSelect);
    root.addEventListener('keydown', holdSelect);
    return () => {
      root.removeEventListener('click', onClick);
      root.removeEventListener('change', onChange);
      root.removeEventListener('mousedown', holdSelect);
      root.removeEventListener('keydown', holdSelect);
    };
  });
}

export const bindPagers = (scope: ParentNode): (() => void) =>
  bindEach<HTMLElement>(scope, '[data-ui-pager]', bindPager);
