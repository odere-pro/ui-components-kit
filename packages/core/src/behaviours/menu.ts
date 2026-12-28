import { bindEach, bindOnce } from './shared/bind.ts';
import { giveFocus, stopHeldKey } from './shared/held-key.ts';
import { controlLayer } from './shared/layer.ts';
import { bindMenuEntries } from './shared/menu-entries.ts';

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
    const layer = controlLayer({ root, control: trigger, layer: list });
    const back = (): void => {
      layer.hide();
      giveFocus(trigger);
    };

    const entries = bindMenuEntries({
      list,
      leave: back,
      choose: (value) => {
        back();
        root.dispatchEvent(new CustomEvent('choose', { bubbles: true, detail: { value } }));
      },
    });

    const show = (from: 'first' | 'last'): void => {
      layer.show();
      entries.focus(from);
    };

    const onTrigger = (): void => (layer.isOpen() ? back() : show('first'));

    const onTriggerKey = (event: KeyboardEvent): void => {
      stopHeldKey(event);
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      event.preventDefault();
      show(event.key === 'ArrowDown' ? 'first' : 'last');
    };

    trigger.addEventListener('click', onTrigger);
    trigger.addEventListener('keydown', onTriggerKey);
    trigger.hidden = false;
    return () => {
      layer.hide();
      trigger.removeEventListener('click', onTrigger);
      trigger.removeEventListener('keydown', onTriggerKey);
      entries.stop();
      trigger.hidden = true;
    };
  });
}

export const bindMenus = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-menu]', bindMenu);
