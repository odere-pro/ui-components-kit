import type { ResultAction } from '../../contracts/components/SearchDialog.ts';
import { giveFocus } from './held-key.ts';
import { controlLayer } from './layer.ts';
import { bindMenuEntries } from './menu-entries.ts';

export type ActionChoice = { action: string; value?: string; href?: string };
export type IconOf = (name: string) => Node | undefined;

type ActionsSetup = {
  layer: HTMLElement;
  list: HTMLElement;
  input: HTMLInputElement;
  marked: () => HTMLElement | undefined;
  mark: (option: HTMLElement) => void;
  iconOf: IconOf;
  choose: (choice: ActionChoice) => void;
};

export type ResultActions = {
  open: () => boolean;
  follow: (option: HTMLElement | undefined) => void;
  hide: () => void;
  stop: () => void;
};

const MORE = '[data-part="more"]';

const actionsOf = (option: HTMLElement | undefined): ResultAction[] =>
  JSON.parse(option?.dataset.actions ?? '[]') as ResultAction[];

const moreOf = (option: HTMLElement | undefined): HTMLElement | null =>
  option?.parentElement?.querySelector<HTMLElement>(`:scope > ${MORE}`) ?? null;

const choiceOf = (option: HTMLElement | undefined, action: string): ActionChoice => {
  const href = option?.getAttribute('href') ?? undefined;
  return href === undefined ? { action, value: option?.dataset.value ?? '' } : { action, href };
};

export function bindResultActions(setup: ActionsSetup): ResultActions | undefined {
  const { layer, list, input, marked, mark, iconOf, choose } = setup;
  const menu = layer.querySelector<HTMLElement>('[role="menu"]');
  const root = menu?.parentElement;
  const button = root?.querySelector<HTMLElement>(':scope > button');
  if (!menu || !root || !button) return undefined;
  const page = layer.ownerDocument;
  let option: HTMLElement | undefined;

  const popup = controlLayer({
    root,
    control: button,
    layer: menu,
    anchor: () => moreOf(option) ?? button,
    isInside: (target) => moreOf(option)?.contains(target) === true,
  });

  const back = (): void => {
    popup.hide();
    giveFocus(input);
  };

  const entries = bindMenuEntries({
    list: menu,
    leave: back,
    choose: (action) => choose(choiceOf(option, action)),
  });

  const entryOf = ({ value, label, icon }: ResultAction): HTMLElement => {
    const entry = page.createElement('button');
    const words = page.createElement('span');
    const drawing = typeof icon === 'string' ? iconOf(icon) : undefined;
    entry.type = 'button';
    entry.dataset.part = 'entry';
    entry.dataset.value = value;
    entry.setAttribute('role', 'menuitem');
    entry.tabIndex = -1;
    words.textContent = label;
    entry.append(...(drawing ? [drawing] : []), words);
    return entry;
  };

  const open = (): boolean => {
    const actions = actionsOf(marked());
    if (actions.length === 0) return false;
    option = marked();
    menu.replaceChildren(...actions.map(entryOf));
    popup.show();
    entries.focus('first');
    return true;
  };

  const toggle = (): void => {
    if (popup.isOpen()) back();
    else open();
  };

  const onMore = (event: MouseEvent): void => {
    const more = event.target instanceof Element ? event.target.closest(MORE) : null;
    const result = more?.previousElementSibling;
    if (!(result instanceof HTMLElement)) return;
    if (!popup.isOpen()) mark(result);
    toggle();
  };

  button.addEventListener('click', toggle);
  list.addEventListener('click', onMore);
  layer.addEventListener('close', popup.hide);
  return {
    open,
    follow: (next) => {
      const hadFocus = menu.contains(page.activeElement);
      popup.hide();
      if (hadFocus) input.focus();
      if (actionsOf(next).length === 0) button.setAttribute('aria-disabled', 'true');
      else button.removeAttribute('aria-disabled');
    },
    hide: popup.hide,
    stop: () => {
      popup.hide();
      entries.stop();
      menu.replaceChildren();
      button.removeEventListener('click', toggle);
      list.removeEventListener('click', onMore);
      layer.removeEventListener('close', popup.hide);
      button.setAttribute('aria-disabled', 'true');
    },
  };
}
