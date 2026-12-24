import type { SearchGroup } from '../contracts/components/SearchDialog.ts';
import { closeDialog, openDialog } from './dialog.ts';
import { countText } from './filters.ts';
import { bindEach, bindOnce } from './shared/bind.ts';
import { giveFocus } from './shared/held-key.ts';
import { bindOptionList } from './shared/option-list.ts';
import { resultNodes } from './shared/result-nodes.ts';
import { clickForNewTab } from './shared/new-tab.ts';
import { isShortcut, onMac, shortcutText } from './shared/shortcut.ts';
import { dropMessage, say } from './shared/status.ts';
import { bindToolbar } from './shared/toolbar.ts';

export const keyboard = [
  { key: 'Cmd+K on a Mac, Ctrl+K elsewhere', does: 'Opens the window, or closes it' },
  { key: 'Down Arrow, Up Arrow', does: 'Marks the next or the previous result' },
  { key: 'Enter', does: 'Opens the marked result or starts its action' },
  { key: 'Cmd+Enter on a Mac, Ctrl+Enter elsewhere', does: 'Opens a marked link in a new tab' },
  { key: 'Left Arrow, Right Arrow', does: 'Moves in the text, or between the filters' },
  { key: 'Tab, Shift+Tab', does: 'Moves between the field, the close button and the filters' },
  { key: 'Escape', does: 'Closes the window. The text stays for the next time' },
];

export type SearchText = { text: string; filter: string };

type Control = {
  open: () => void;
  close: () => void;
  results: (groups: readonly SearchGroup[], text?: string) => void;
  message: (text: string) => void;
};

const controls = new WeakMap<HTMLElement, Control>();

export const openSearch = (root: HTMLElement): void => controls.get(root)?.open();
export const closeSearch = (root: HTMLElement): void => controls.get(root)?.close();
export const showResults = (
  root: HTMLElement,
  groups: readonly SearchGroup[],
  text?: string,
): void => controls.get(root)?.results(groups, text);
export const showMessage = (root: HTMLElement, text: string): void =>
  controls.get(root)?.message(text);

const isModal = (dialog: HTMLDialogElement): boolean => dialog.matches(':modal');

export function bindSearchDialog(root: HTMLElement): () => void {
  return bindOnce(root, () => {
    const trigger = root.querySelector<HTMLButtonElement>(':scope > button');
    const layer = root.querySelector<HTMLDialogElement>(':scope > dialog');
    const input = layer?.querySelector<HTMLInputElement>('[role="combobox"]');
    const list = layer?.querySelector<HTMLElement>('[role="listbox"]');
    const message = layer?.querySelector<HTMLElement>(':scope > [data-part="message"]');
    if (!trigger || !layer || !input || !list || !message) return undefined;
    const page = root.ownerDocument;
    const status = layer.querySelector<HTMLElement>('[role="status"]');
    const chips = layer.querySelector<HTMLElement>('[role="toolbar"]');
    const icons = layer.querySelector<HTMLTemplateElement>('template');
    const link = root.querySelector<HTMLElement>(':scope > a');
    const { shortcut, count = '', emptyText = '', loadingText = '' } = root.dataset;
    const remote = root.dataset.remote !== undefined;
    const life = new AbortController();
    const { signal } = life;
    const mac = onMac();
    let ready = root.dataset.loading === undefined;
    let filter = '';
    let from: Element | null = null;
    let outside = false;

    const showText = (text: string | undefined): void => {
      message.textContent = text ?? '';
      message.hidden = (text ?? '') === '';
      list.hidden = text !== undefined;
      input.setAttribute('aria-expanded', String(text === undefined));
    };

    const settle = (): string => {
      const text = input.value;
      const accepts = (option: HTMLElement): boolean =>
        remote || filter === '' || option.dataset.filter === filter;
      const shown = options.filter(remote ? '' : text, accepts);
      const total = list.querySelectorAll('[role="option"]').length;
      showText(shown === 0 ? emptyText : undefined);
      list.scrollTop = 0;
      if (text.trim() !== '') options.move('first');
      return shown === 0 ? emptyText : countText(count, shown, total);
    };

    const replaceWith = (text: string): void => {
      options.clear();
      list.replaceChildren();
      showText(text);
      say(status, text);
    };

    const ask = (): void => {
      if (remote || !ready) {
        root.dataset.loading = '';
        replaceWith(loadingText);
      } else say(status, settle());
      const detail: SearchText = { text: input.value, filter };
      root.dispatchEvent(new CustomEvent('searchText', { bubbles: true, detail }));
    };

    const open = (opener?: HTMLElement): void => {
      if (layer.open) return;
      from = opener ?? page.activeElement;
      openDialog(layer, opener);
      input.select();
      if (!ready || root.dataset.loading !== undefined) return ask();
      const text = settle();
      if (list.hidden) say(status, text);
    };

    const comeBack = (): void => {
      dropMessage(status);
      const lost = from !== null && from !== page.body && from !== page.activeElement;
      if (lost) giveFocus(trigger);
      from = null;
    };

    const close = (): void => {
      if (!layer.open) return;
      closeDialog(layer);
      comeBack();
    };

    const choose = (option: HTMLElement, event: MouseEvent): void => {
      const isLink = option.hasAttribute('href');
      const newTab = event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
      if (isLink && newTab) return;
      close();
      if (isLink) return;
      const detail = { value: option.dataset.value ?? '' };
      root.dispatchEvent(new CustomEvent('choose', { bubbles: true, detail }));
    };

    const onShortcut = (event: KeyboardEvent): void => {
      if (shortcut === undefined || !root.isConnected || !isShortcut(event, shortcut, mac)) return;
      const others = [...page.querySelectorAll<HTMLDialogElement>('dialog[open]')];
      if (!layer.open && (others.some(isModal) || !root.checkVisibility())) return;
      event.preventDefault();
      if (event.repeat) return;
      if (layer.open) close();
      else open();
    };

    const onNewTab = (event: KeyboardEvent): void => {
      const { metaKey, ctrlKey } = event;
      const isNewTab = mac ? metaKey && !ctrlKey : ctrlKey && !metaKey;
      if (event.key !== 'Enter' || !isNewTab || event.altKey || event.shiftKey) return;
      const link = options.marked();
      if (event.defaultPrevented || event.isComposing || !link?.hasAttribute('href')) return;
      event.preventDefault();
      if (!event.repeat) clickForNewTab(link, { metaKey, ctrlKey });
    };

    const options = bindOptionList({ input, list, choose });
    const stopChips = chips
      ? bindToolbar(chips, {
          press: (chip) => {
            filter = chip.dataset.value ?? '';
            ask();
          },
          leave: () => {
            input.focus();
            options.move('first');
          },
        })
      : undefined;

    trigger.addEventListener('click', () => open(trigger), { signal });
    page.addEventListener('keydown', onShortcut, { signal });
    input.addEventListener('input', ask, { signal });
    input.addEventListener('keydown', onNewTab, { signal });
    layer.querySelector('button[data-value="dismiss"]')?.addEventListener('click', close, {
      signal,
    });
    layer.addEventListener(
      'cancel',
      (event) => {
        if (event.target !== layer) return;
        event.preventDefault();
        close();
      },
      { signal },
    );
    layer.addEventListener('close', () => !layer.open && from !== null && comeBack(), { signal });
    layer.addEventListener('pointerdown', ({ target }) => (outside = target === layer), {
      signal,
    });
    layer.addEventListener('click', ({ target }) => outside && target === layer && close(), {
      signal,
    });

    controls.set(root, {
      open,
      close,
      message: (text) => {
        ready = false;
        delete root.dataset.loading;
        replaceWith(text);
      },
      results: (groups, text) => {
        if (text !== undefined && text !== input.value) return;
        ready = true;
        delete root.dataset.loading;
        const iconOf = (name: string): Node | undefined =>
          icons?.content.querySelector(`[data-icon="${name}"] > svg`)?.cloneNode(true);
        list.replaceChildren(...resultNodes(page, groups, iconOf));
        say(status, settle());
      },
    });

    for (const key of trigger.querySelectorAll<HTMLElement>('kbd[data-ui-mac]'))
      key.hidden = (key.dataset.uiMac === 'true') !== mac;
    if (shortcut !== undefined)
      trigger.setAttribute('aria-keyshortcuts', shortcutText(shortcut, mac));
    trigger.hidden = false;
    if (link) link.hidden = true;
    return () => {
      close();
      life.abort();
      stopChips?.();
      options.stop();
      controls.delete(root);
      trigger.hidden = true;
      if (link) link.hidden = false;
    };
  });
}

export const bindSearchDialogs = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-search-dialog]', bindSearchDialog);
