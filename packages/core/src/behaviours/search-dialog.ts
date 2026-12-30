import { cutNote, type SearchGroup } from '../contracts/components/SearchDialog.ts';
import { closeDialog, openDialog } from './dialog.ts';
import { countText } from './filters.ts';
import { bindEach, bindOnce } from './shared/bind.ts';
import { giveFocus } from './shared/held-key.ts';
import { sameResult } from './shared/kept-mark.ts';
import { bindOptionList } from './shared/option-list.ts';
import { bindResultActions, type IconOf } from './shared/search-actions.ts';
import { bindSearchKeys } from './shared/search-keys.ts';
import { resultNodes } from './shared/result-nodes.ts';
import { bindNewTab } from './shared/new-tab.ts';
import { bindLeaving, bindOpening } from './shared/search-opening.ts';
import { onMac, shortcutsText } from './shared/shortcut.ts';
import { dropMessage, say } from './shared/status.ts';
import { bindToolbar } from './shared/toolbar.ts';

export const keyboard = [
  { key: 'Cmd+K on a Mac, Ctrl+K elsewhere', does: 'Opens the window, or closes it' },
  { key: '/', does: 'Opens the window from the page, with slashKey and outside a field' },
  { key: 'Down Arrow, Up Arrow', does: 'Marks the next or the previous result' },
  { key: 'Enter', does: 'Opens the marked result or starts its action' },
  { key: 'Cmd+Enter on a Mac, Ctrl+Enter elsewhere', does: 'Opens a marked link in a new tab' },
  { key: 'Left Arrow, Right Arrow', does: 'Moves in the text, or between the filters' },
  {
    key: 'Left Arrow, Right Arrow at an end of the text',
    does: 'Changes the filter, with filterKeys',
  },
  { key: '/ in an empty field', does: 'Goes to the filters, with filterKeys' },
  {
    key: 'Option+Enter on a Mac, Alt+Enter elsewhere',
    does: 'Opens the actions of the marked result',
  },
  { key: 'Tab in the field', does: 'Closes the window and starts a message, with composeLabel' },
  { key: 'Tab, Shift+Tab', does: 'Moves between the field, the close button and the filters' },
  { key: 'Escape', does: 'Closes the window. The text stays for the next time' },
];

export type { ActionChoice } from './shared/search-actions.ts';
export type SearchText = { text: string; filter: string };

type Control = {
  open: () => void;
  close: () => void;
  results: (groups: readonly SearchGroup[], text?: string, total?: number) => void;
  message: (text: string) => void;
};

const controls = new WeakMap<HTMLElement, Control>();

export const openSearch = (root: HTMLElement): void => controls.get(root)?.open();
export const closeSearch = (root: HTMLElement): void => controls.get(root)?.close();
export const showResults = (
  root: HTMLElement,
  groups: readonly SearchGroup[],
  text?: string,
  total?: number,
): void => controls.get(root)?.results(groups, text, total);
export const showMessage = (root: HTMLElement, text: string): void =>
  controls.get(root)?.message(text);

const joined = (...texts: string[]): string => texts.filter((text) => text !== '').join('. ');

export function bindSearchDialog(root: HTMLElement): () => void {
  return bindOnce(root, () => {
    const trigger = root.querySelector<HTMLButtonElement>(':scope > button');
    const layer = root.querySelector<HTMLDialogElement>(':scope > dialog');
    const input = layer?.querySelector<HTMLInputElement>('[role="combobox"]');
    const list = layer?.querySelector<HTMLElement>('[role="listbox"]');
    const message = layer?.querySelector<HTMLElement>(':scope > [data-part="message"]');
    if (!layer || !input || !list || !message) return undefined;
    const page = root.ownerDocument;
    const cut = layer.querySelector<HTMLElement>(':scope > [data-part="cut"]');
    const status = layer.querySelector<HTMLElement>('[role="status"]');
    const chips = layer.querySelector<HTMLElement>('[role="toolbar"]');
    const icons = layer.querySelector<HTMLTemplateElement>('template');
    const link = root.querySelector<HTMLElement>(':scope > a');
    const dismiss = layer.querySelector<HTMLElement>('button[data-value="dismiss"]');
    const composer = layer.querySelector(':scope > [data-part="end-row"] > [data-value="compose"]');
    const { shortcut, count = '', emptyText = '', loadingText = '', cutText } = root.dataset;
    const usesSlash = (): boolean => root.dataset.slashKey !== undefined;
    const remote = root.dataset.remote !== undefined;
    const markFirst = root.dataset.markFirst !== undefined;
    const life = new AbortController();
    const { signal } = life;
    const mac = onMac();
    let ready = root.dataset.loading === undefined;
    let whole = Number(root.dataset.total ?? 0);
    let filter = '';
    let from: Element | null = null;

    const showText = (text: string | undefined): void => {
      message.textContent = text ?? '';
      message.hidden = (text ?? '') === '';
      list.hidden = text !== undefined;
      input.setAttribute('aria-expanded', String(text === undefined));
    };

    const showCut = (text: string): string => {
      if (cut) {
        cut.textContent = text;
        cut.hidden = text === '';
      }
      return text;
    };

    const markStart = (): void => {
      if ((markFirst && layer.open) || input.value.trim() !== '') options.move('first');
    };

    const settle = (markAgain = markStart): string => {
      const text = input.value;
      const accepts = (option: HTMLElement): boolean =>
        remote || filter === '' || option.dataset.filter === filter;
      const shown = options.filter(remote ? '' : text, accepts);
      const total = list.querySelectorAll('[role="option"]').length;
      showText(shown === 0 ? emptyText : undefined);
      list.scrollTop = 0;
      markAgain();
      const note = showCut(shown === 0 ? '' : cutNote(cutText, total, whole));
      return shown === 0 ? emptyText : joined(countText(count, shown, total), note);
    };

    const iconOf: IconOf = (name) =>
      icons?.content.querySelector(`[data-icon="${name}"] > svg`)?.cloneNode(true);

    const replaceWith = (text: string, spoken = text): void => {
      options.clear();
      list.replaceChildren();
      showCut('');
      showText(text);
      say(status, spoken);
    };

    const ask = (label = ''): void => {
      if (remote || !ready) {
        root.dataset.loading = '';
        replaceWith(loadingText, joined(label, loadingText));
      } else say(status, joined(label, settle()));
      const detail: SearchText = { text: input.value, filter };
      root.dispatchEvent(new CustomEvent('searchText', { bubbles: true, detail }));
    };

    const open = (opener?: HTMLElement): void => {
      if (layer.open || !root.checkVisibility()) return;
      from = opener ?? page.activeElement;
      openDialog(layer, opener);
      input.select();
      root.dispatchEvent(new CustomEvent('openSearch', { bubbles: true }));
      if (!ready || root.dataset.loading !== undefined) return ask();
      const text = settle();
      if (list.hidden) say(status, text);
      else if (cut?.hidden === false) say(status, cut.textContent ?? '');
    };

    const comeBack = (): void => {
      dropMessage(status);
      const lost = from !== null && from !== page.body && from !== page.activeElement;
      if (lost && trigger) giveFocus(trigger);
      from = null;
    };

    const close = (): void => {
      if (!layer.open) return;
      actions?.hide();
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

    const compose = (): void => {
      const detail = { text: input.value };
      close();
      root.dispatchEvent(new CustomEvent('compose', { bubbles: true, detail }));
    };

    bindSearchKeys({
      input,
      chips,
      dismiss,
      filters: () => (root.dataset.filterKeys === undefined ? undefined : bar),
      compose: composer ? compose : undefined,
      openActions: () => actions?.open() === true,
      signal,
    });
    const options = bindOptionList({
      input,
      list,
      choose,
      onMark: (option) => actions?.follow(option),
    });
    const actions = bindResultActions({
      layer,
      list,
      input,
      iconOf,
      marked: options.marked,
      mark: options.mark,
      choose: (detail) => {
        close();
        root.dispatchEvent(new CustomEvent('chooseAction', { bubbles: true, detail }));
      },
    });
    const bar = chips
      ? bindToolbar(chips, {
          press: (chip, isFromField) => {
            filter = chip.dataset.value ?? '';
            ask(isFromField ? (chip.textContent ?? '').trim() : '');
          },
          leave: () => {
            input.focus();
            options.move('first');
          },
        })
      : undefined;

    trigger?.addEventListener('click', () => open(trigger), { signal });
    bindOpening({ root, layer, shortcut, usesSlash, mac, signal, open, close });
    input.addEventListener('input', () => ask(), { signal });
    bindNewTab({ input, marked: options.marked, mac, signal });
    dismiss?.addEventListener('click', close, { signal });
    composer?.addEventListener('click', compose, { signal });
    layer.addEventListener('close', () => !layer.open && from !== null && comeBack(), { signal });
    bindLeaving({ layer, signal, close });

    controls.set(root, {
      open,
      close,
      message: (text) => {
        ready = false;
        delete root.dataset.loading;
        replaceWith(text);
      },
      results: (groups, text, total = 0) => {
        if (text !== undefined && text !== input.value) return;
        ready = true;
        delete root.dataset.loading;
        whole = total;
        const isFirst = list.hidden;
        const last = options.marked();
        const same = sameResult(list, last);
        const top = list.scrollTop;
        const look = { iconOf, hasActions: actions !== undefined, hasEnter: markFirst, mac };
        list.replaceChildren(...resultNodes(page, groups, look));
        const markAgain = (): void => {
          const next = same();
          if (isFirst || (last && !next)) return markStart();
          list.scrollTop = top;
          if (next) options.mark(next);
        };
        say(status, settle(markAgain));
      },
    });

    for (const key of root.querySelectorAll<HTMLElement>('[data-ui-mac]'))
      key.hidden = (key.dataset.uiMac === 'true') !== mac;
    const nameKeys = (): void => {
      const keys = shortcutsText(shortcut, usesSlash(), mac);
      if (keys === '') trigger?.removeAttribute('aria-keyshortcuts');
      else trigger?.setAttribute('aria-keyshortcuts', keys);
    };
    nameKeys();
    const slashSetting = new MutationObserver(nameKeys);
    slashSetting.observe(root, { attributeFilter: ['data-slash-key'] });
    if (trigger) trigger.hidden = false;
    if (link) link.hidden = true;
    return () => {
      close();
      slashSetting.disconnect();
      life.abort();
      bar?.stop();
      actions?.stop();
      options.stop();
      controls.delete(root);
      if (trigger) trigger.hidden = true;
      if (link) link.hidden = false;
    };
  });
}

export const bindSearchDialogs = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-search-dialog]', bindSearchDialog);
