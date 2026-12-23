import { bindEach, bindOnce } from './shared/bind.ts';
import { giveFocus, stopHeldKey } from './shared/held-key.ts';
import { placeList } from './shared/place.ts';

export const keyboard = [
  { key: 'Enter, Space, Down Arrow', does: 'Opens the list on the first entry' },
  { key: 'Up Arrow', does: 'Opens the list on the last entry' },
  { key: 'Down Arrow, Up Arrow', does: 'Moves to the next or the previous entry' },
  { key: 'Home, End', does: 'Moves to the first or the last entry' },
  { key: 'A letter', does: 'Moves to the next entry that starts with the letter' },
  { key: 'Escape', does: 'Closes the list and goes back to the button' },
  { key: 'Tab', does: 'Closes the list and moves on' },
];

const px = (value: number): string => `${String(value)}px`;

export function bindMenu(root: HTMLElement): () => void {
  return bindOnce(root, () => {
    const trigger = root.querySelector<HTMLButtonElement>(':scope > button');
    const list = root.querySelector<HTMLElement>(':scope > [role="menu"]');
    if (!trigger || !list) return undefined;
    const page = root.ownerDocument;
    const view = page.defaultView;
    let open = false;
    const entries = (): HTMLButtonElement[] => [
      ...list.querySelectorAll<HTMLButtonElement>('[role="menuitem"]'),
    ];

    const place = (): void => {
      const { style, scrollTop } = list;
      style.maxBlockSize = '';
      const gap = Number.parseFloat(getComputedStyle(list).scrollMarginTop) || 0;
      const { left, top, side, room } = placeList(
        trigger.getBoundingClientRect(),
        { width: list.offsetWidth, height: list.offsetHeight },
        { width: page.documentElement.offsetWidth, height: page.documentElement.clientHeight },
        gap,
      );
      style.left = px(left);
      style.top = px(top);
      style.maxBlockSize = px(room);
      list.dataset.side = side;
      list.scrollTop = scrollTop;
    };

    const onScroll = (event: Event): void => {
      if (event.target !== list) place();
    };

    const onOutside = (event: Event): void => {
      if (!(event.target instanceof Node) || !root.contains(event.target)) hide();
    };

    const onLeave = ({ relatedTarget }: FocusEvent): void => {
      if (relatedTarget instanceof Node && !root.contains(relatedTarget)) hide();
    };

    const listen = (on: boolean): void => {
      const change = on ? 'addEventListener' : 'removeEventListener';
      page[change]('pointerdown', onOutside, true);
      page[change]('scroll', onScroll, true);
      view?.[change]('resize', place);
    };

    const show = (from: 'first' | 'last'): void => {
      if (!open) {
        open = true;
        list.showPopover();
        trigger.setAttribute('aria-expanded', 'true');
        place();
        listen(true);
      }
      entries()
        .at(from === 'first' ? 0 : -1)
        ?.focus({ preventScroll: true });
    };

    const hide = (): void => {
      if (!open) return;
      open = false;
      listen(false);
      list.hidePopover();
      trigger.setAttribute('aria-expanded', 'false');
    };

    const back = (): void => {
      hide();
      giveFocus(trigger);
    };

    const onTrigger = (): void => (open ? back() : show('first'));

    const onTriggerKey = (event: KeyboardEvent): void => {
      stopHeldKey(event);
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      event.preventDefault();
      show(event.key === 'ArrowDown' ? 'first' : 'last');
    };

    const choose = (event: Event): void => {
      const entry =
        event.target instanceof Element
          ? event.target.closest<HTMLButtonElement>('[role="menuitem"]')
          : null;
      if (!entry || entry.getAttribute('aria-disabled') === 'true') return;
      back();
      const detail = { value: entry.dataset.value ?? '' };
      root.dispatchEvent(new CustomEvent('choose', { bubbles: true, detail }));
    };

    const target = (key: string): HTMLButtonElement | undefined => {
      const all = entries();
      const at = all.indexOf(page.activeElement as HTMLButtonElement);
      if (key === 'Home') return all[0];
      if (key === 'End') return all.at(-1);
      if (key === 'ArrowDown') return all[(at + 1) % all.length];
      if (key === 'ArrowUp') return all.at(at <= 0 ? -1 : at - 1);
      if (key.length !== 1 || key === ' ') return undefined;
      const letter = key.toLocaleLowerCase();
      return [...all.slice(at + 1), ...all.slice(0, at + 1)].find((entry) =>
        (entry.textContent ?? '').trim().toLocaleLowerCase().startsWith(letter),
      );
    };

    const onListKey = (event: KeyboardEvent): void => {
      stopHeldKey(event);
      if (event.key === 'Tab') return back();
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        return back();
      }
      const entry = target(event.key);
      if (!entry) return;
      event.preventDefault();
      entry.focus();
    };

    trigger.addEventListener('click', onTrigger);
    trigger.addEventListener('keydown', onTriggerKey);
    list.addEventListener('click', choose);
    list.addEventListener('keydown', onListKey);
    root.addEventListener('focusout', onLeave);
    trigger.hidden = false;
    return () => {
      hide();
      trigger.removeEventListener('click', onTrigger);
      trigger.removeEventListener('keydown', onTriggerKey);
      list.removeEventListener('click', choose);
      list.removeEventListener('keydown', onListKey);
      root.removeEventListener('focusout', onLeave);
      trigger.hidden = true;
    };
  });
}

export const bindMenus = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-menu]', bindMenu);
