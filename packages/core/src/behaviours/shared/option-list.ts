export type OptionListSetup = {
  input: HTMLInputElement;
  list: HTMLElement;
  choose: (option: HTMLElement, event: MouseEvent) => void;
  isOpen?: () => boolean;
  open?: () => void;
  onMark?: (option: HTMLElement | undefined) => void;
};

export const isComposed = (event: KeyboardEvent): boolean =>
  event.isComposing || event.keyCode === INPUT_METHOD;

export type OptionMove = 'first' | 'last' | 'next' | 'previous';

export type OptionList = {
  filter: (text: string, accepts?: (option: HTMLElement) => boolean) => number;
  move: (to: OptionMove) => void;
  mark: (option: HTMLElement | undefined) => void;
  marked: () => HTMLElement | undefined;
  clear: () => void;
  stop: () => void;
};

const OPTION = '[role="option"]';
const ARROWS: Readonly<Record<string, OptionMove>> = { ArrowDown: 'next', ArrowUp: 'previous' };
const INPUT_METHOD = 229;

let made = 0;

export const foldText = (text: string): string =>
  text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/\s+/g, ' ').trim();

export const matchesText = (text: string, query: string): boolean => {
  const folded = foldText(text);
  return foldText(query)
    .split(' ')
    .every((word) => folded.includes(word));
};

const wordsOf = (option: HTMLElement): string =>
  `${[...option.childNodes]
    .filter((node) => !(node instanceof HTMLElement && node.dataset.part === 'keys'))
    .map((node) => node.textContent)
    .join('')} ${option.dataset.uiWords ?? ''}`;

export function bindOptionList({
  input,
  list,
  choose,
  isOpen = () => true,
  open = () => undefined,
  onMark = () => undefined,
}: OptionListSetup): OptionList {
  let current: HTMLElement | undefined;

  const all = (): HTMLElement[] => [...list.querySelectorAll<HTMLElement>(OPTION)];
  const shown = (): HTMLElement[] =>
    all().filter(
      (option) => !option.hidden && !option.closest<HTMLElement>('[role="group"][hidden]'),
    );

  const name = (): void => {
    for (const option of all()) {
      if (option.id === '') {
        made += 1;
        option.id = `${list.id}-${String(made)}`;
      }
      if (option !== current) option.setAttribute('aria-selected', 'false');
    }
  };

  const marked = (): HTMLElement | undefined =>
    current && list.contains(current) && !current.hidden ? current : undefined;

  const clear = (): void => {
    current?.setAttribute('aria-selected', 'false');
    current = undefined;
    input.removeAttribute('aria-activedescendant');
    onMark(undefined);
  };

  const mark = (next: HTMLElement | undefined): void => {
    clear();
    if (!next) return;
    name();
    current = next;
    next.setAttribute('aria-selected', 'true');
    input.setAttribute('aria-activedescendant', next.id);
    next.scrollIntoView({ block: 'nearest' });
    onMark(next);
  };

  const move = (to: OptionMove): void => {
    const options = shown();
    const from = marked();
    const at = from ? options.indexOf(from) : -1;
    const step = to === 'next' || to === 'first' ? 1 : -1;
    const start = to === 'next' || to === 'previous' ? at : -1;
    mark(
      start < 0
        ? options.at(step > 0 ? 0 : -1)
        : options[(start + step + options.length) % options.length],
    );
  };

  const filter: OptionList['filter'] = (text, accepts = () => true) => {
    clear();
    for (const option of all())
      option.hidden = !matchesText(wordsOf(option), text) || !accepts(option);
    for (const group of list.querySelectorAll<HTMLElement>('[role="group"]'))
      group.hidden = !group.querySelector(`${OPTION}:not([hidden])`);
    name();
    return shown().length;
  };

  const caretTo = (event: KeyboardEvent): void => {
    if (!marked()) return;
    event.preventDefault();
    const place = event.key === 'Home' ? 0 : input.value.length;
    clear();
    input.setSelectionRange(place, place);
  };

  const onKey = (event: KeyboardEvent): void => {
    if (event.defaultPrevented || isComposed(event)) return;
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const to = ARROWS[event.key];
    if (to) {
      event.preventDefault();
      if (!isOpen()) open();
      return move(to);
    }
    if (!isOpen()) return;
    if (event.key === 'Home' || event.key === 'End') return caretTo(event);
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') return clear();
    const option = marked();
    if (event.key !== 'Enter' || !option) return;
    event.preventDefault();
    if (!event.repeat) option.click();
  };

  const onClick = (event: MouseEvent): void => {
    const option =
      event.target instanceof Element ? event.target.closest<HTMLElement>(OPTION) : null;
    if (!option) return;
    if (option.getAttribute('aria-disabled') === 'true') event.preventDefault();
    else choose(option, event);
  };

  const keepFocus = (event: MouseEvent): void => event.preventDefault();

  input.addEventListener('keydown', onKey);
  list.addEventListener('mousedown', keepFocus);
  list.addEventListener('click', onClick);
  name();

  return {
    filter,
    move,
    mark,
    marked,
    clear,
    stop: () => {
      filter('');
      input.removeEventListener('keydown', onKey);
      list.removeEventListener('mousedown', keepFocus);
      list.removeEventListener('click', onClick);
    },
  };
}
