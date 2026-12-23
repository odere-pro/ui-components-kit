import { bindEach, bindOnce } from './shared/bind.ts';
import { giveFocus, stopHeldKey } from './shared/held-key.ts';
import { controlLayer } from './shared/layer.ts';

export const keyboard = [
  { key: 'Enter, Space, Down Arrow', does: 'Opens the list on the first entry' },
  { key: 'Up Arrow', does: 'Opens the list on the last entry' },
  { key: 'Down Arrow, Up Arrow', does: 'Moves to the next or the previous entry' },
  { key: 'Home, End', does: 'Moves to the first or the last entry' },
  { key: 'A letter', does: 'Moves to the next entry that starts with the letter' },
  { key: 'Escape', does: 'Closes the list and goes back to the button' },
  { key: 'Tab', does: 'Closes the list and moves on' },
];

export function bindMenu(root: HTMLElement): () => void {
  return bindOnce(root, () => {
    const trigger = root.querySelector<HTMLButtonElement>(':scope > button');
    const list = root.querySelector<HTMLElement>(':scope > [role="menu"]');
    if (!trigger || !list) return undefined;
    const page = root.ownerDocument;
    const layer = controlLayer({ root, control: trigger, layer: list });
    const entries = (): HTMLButtonElement[] => [
      ...list.querySelectorAll<HTMLButtonElement>('[role="menuitem"]'),
    ];

    const show = (from: 'first' | 'last'): void => {
      layer.show();
      entries()
        .at(from === 'first' ? 0 : -1)
        ?.focus({ preventScroll: true });
    };

    const back = (): void => {
      layer.hide();
      giveFocus(trigger);
    };

    const onTrigger = (): void => (layer.isOpen() ? back() : show('first'));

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
    trigger.hidden = false;
    return () => {
      layer.hide();
      trigger.removeEventListener('click', onTrigger);
      trigger.removeEventListener('keydown', onTriggerKey);
      list.removeEventListener('click', choose);
      list.removeEventListener('keydown', onListKey);
      trigger.hidden = true;
    };
  });
}

export const bindMenus = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-menu]', bindMenu);
