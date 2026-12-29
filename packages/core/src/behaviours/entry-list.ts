import { entriesText, entryText } from '../contracts/components/TagField.ts';
import { bindAutocomplete } from './autocomplete.ts';
import { nextFrame } from './frame.ts';
import { bindEach, bindOnce } from './shared/bind.ts';
import { giveFocus, stopHeldKey } from './shared/held-key.ts';
import { foldText, isComposed } from './shared/option-list.ts';
import { dropMessage, say } from './shared/status.ts';

export type EntryChange = { value: string };
export type ShowEntries = (values: string[]) => void;

export const keyboard = [
  { key: 'Enter in the field', does: 'Adds the text. With no text, the browser sends the form' },
  { key: 'Backspace in an empty field', does: 'Goes to the last entry and removes nothing' },
  { key: 'Enter, Space, Backspace, Delete on an entry', does: 'Removes it and goes to the next' },
];

const SEVERAL = /[,\r\n]+/;
const setters = new WeakMap<HTMLElement, ShowEntries>();
const namers = new WeakMap<HTMLElement, () => void>();
const firsts = new WeakMap<HTMLElement, string[]>();

const has = (values: readonly string[], text: string): boolean =>
  values.some((value) => foldText(value) === foldText(text));

const only = (texts: readonly string[]): string[] => {
  const kept: string[] = [];
  for (const text of texts.map((each) => each.trim()))
    if (text !== '' && !has(kept, text)) kept.push(text);
  return kept;
};

const entriesOf = (list: HTMLElement): { button: HTMLButtonElement; input: HTMLInputElement }[] =>
  [...list.querySelectorAll<HTMLElement>(':scope > [data-part="entry"]')].flatMap((entry) => {
    const button = entry.querySelector('button');
    const input = entry.querySelector('input');
    return button && input ? [{ button, input }] : [];
  });

const partsOf = (root: HTMLElement) => {
  const part = <T extends HTMLElement>(path: string): T | null =>
    root.querySelector<T>(`:scope > ${path}`);
  const input = part<HTMLInputElement>('[data-part="box"] > [data-part="control"]');
  const add = part<HTMLButtonElement>('[data-part="box"] > [data-part="add"]');
  const list = part('[data-part="entries"]');
  const status = part('[data-part="status"]');
  return input && add && list && status ? { input, add, list, status } : undefined;
};

export const drawEntries =
  (root: HTMLElement, icon = ''): ShowEntries =>
  (values) => {
    const parts = partsOf(root);
    if (!parts) return;
    const page = root.ownerDocument;
    const known = entriesOf(parts.list);
    const draw = (value: string): HTMLElement => {
      const entry = page.createElement('li');
      entry.dataset.part = 'entry';
      const button = page.createElement('button');
      button.className = 'ui-button';
      button.type = 'button';
      button.dataset.variant = 'chip';
      button.setAttribute('aria-label', entryText(root.dataset.remove, value));
      button.innerHTML = icon;
      const label = page.createElement('span');
      label.dataset.part = 'label';
      label.textContent = value;
      button.append(label);
      const input = page.createElement('input');
      input.type = 'hidden';
      input.value = value;
      for (const control of [button, input]) control.disabled = parts.input.disabled;
      entry.append(button, input);
      return entry;
    };
    for (const { input } of known)
      if (!values.includes(input.value)) input.closest('[data-part="entry"]')?.remove();
    values.forEach((value, i) => {
      const old = known.find(({ input }) => input.value === value);
      const entry = old?.input.closest('[data-part="entry"]') ?? draw(value);
      const now = parts.list.children[i];
      if (now !== entry) parts.list.insertBefore(entry, now ?? null);
    });
  };

export function bindEntryList(
  root: HTMLElement,
  show: ShowEntries = drawEntries(root),
): () => void {
  return bindOnce(root, () => {
    const parts = partsOf(root);
    if (!parts) return undefined;
    const { input, add, list, status } = parts;
    const page = root.ownerDocument;
    let hideList = (): void => undefined;
    const values = (): string[] => entriesOf(list).map((entry) => entry.input.value);
    const first = firsts.get(root) ?? values();
    firsts.set(root, first);

    const send = (type: string, value: string): boolean =>
      root.dispatchEvent(
        new CustomEvent<EntryChange>(type, { bubbles: true, cancelable: true, detail: { value } }),
      );

    const settle = (): void => {
      const entries = entriesOf(list);
      input.removeAttribute('name');
      for (const entry of entries) entry.input.name = root.dataset.name ?? '';
      list.hidden = entries.length === 0;
      input.required = root.dataset.required !== undefined && entries.length === 0;
    };

    const change = (next: string[], held?: number): void => {
      const before = values();
      const at = held ?? entriesOf(list).findIndex(({ button }) => button === page.activeElement);
      const stays = (value: string): boolean => next.includes(value);
      show(next);
      settle();
      if (at < 0 || stays(before[at] ?? '')) return;
      const goal = before.slice(at + 1).find(stays) ?? before.slice(0, at).reverse().find(stays);
      const entry = entriesOf(list).find((each) => each.input.value === goal);
      giveFocus(entry?.button ?? input);
    };

    const tell = (added: string[], removed: string[], known: string[] = []): void => {
      const { added: addedText, removed: removedText, known: knownText } = root.dataset;
      const text = [
        [addedText, added] as const,
        [removedText, removed] as const,
        [knownText, known] as const,
      ]
        .filter(([, entries]) => entries.length > 0)
        .map(([template, entries]) => entryText(template, entriesText(entries)))
        .join(' ');
      if (text !== '') say(status, text);
    };

    const addTexts = (texts: readonly string[]): void => {
      const added: string[] = [];
      const known: string[] = [];
      const left: string[] = [];
      hideList();
      for (const text of texts.map((each) => each.trim()).filter((each) => each !== '')) {
        if (has([...values(), ...added], text)) known.push(text);
        else if (send('addEntry', text)) added.push(text);
        else left.push(text);
      }
      if (added.length > 0) change([...values(), ...added]);
      input.value = entriesText([...left.filter((text) => !has(values(), text)), ...known]);
      tell(added, [], known);
    };

    const remove = (button: HTMLButtonElement): void => {
      const at = entriesOf(list).findIndex((entry) => entry.button === button);
      const value = values()[at];
      if (value === undefined || !send('removeEntry', value)) return;
      change(
        values().filter((other) => other !== value),
        at,
      );
      tell([], [value]);
    };

    setters.set(root, (given) => {
      const before = values();
      const next = only(given);
      change(next);
      const typed = input.value.split(SEVERAL);
      const left = typed.filter((text) => !has(next, text));
      if (left.length < typed.length) input.value = entriesText(left.map((text) => text.trim()));
      tell(
        next.filter((value) => !before.includes(value)),
        before.filter((value) => !next.includes(value)),
      );
    });

    const onKey = (event: KeyboardEvent): void => {
      if (event.defaultPrevented || isComposed(event)) return;
      if (event.key === 'Enter') {
        if (event.repeat) return event.preventDefault();
        if (input.value.trim() === '') return void (input.value = '');
        event.preventDefault();
        addTexts([input.value]);
      } else if (event.key === 'Backspace' && input.value === '' && !event.repeat) {
        const last = entriesOf(list).at(-1);
        if (last) giveFocus(last.button);
      }
    };

    const onPaste = (event: ClipboardEvent): void => {
      const pasted = event.clipboardData?.getData('text') ?? '';
      if (!SEVERAL.test(pasted.trim())) return;
      event.preventDefault();
      const [from, to] = [input.selectionStart ?? 0, input.selectionEnd ?? 0];
      const text = `${input.value.slice(0, from)}${pasted}${input.value.slice(to)}`;
      addTexts(text.split(SEVERAL));
    };

    const onEntryKey = (event: KeyboardEvent): void => {
      stopHeldKey(event);
      if (!['Backspace', 'Delete'].includes(event.key)) return;
      event.preventDefault();
      if (!event.repeat && event.target instanceof HTMLButtonElement) remove(event.target);
    };

    const onEntryClick = (event: MouseEvent): void => {
      const button = event.target instanceof Element ? event.target.closest('button') : null;
      if (button) remove(button);
    };

    const onAdd = (): void => {
      addTexts([input.value]);
      giveFocus(input);
    };

    const onSubmit = (event: Event): void => {
      if (event.target === input.form) addTexts([input.value]);
    };

    const onReset = (event: Event): void => {
      if (event.target !== input.form) return;
      nextFrame(() => {
        input.value = '';
        change(first);
      });
    };

    const stopSuggestions = bindAutocomplete(root, {
      accepts: (text) => !has(values(), text),
      onChoose: (text) => addTexts([text]),
      onReady: (hide) => (hideList = hide),
    });
    if (input.value === entriesText(values())) input.value = '';
    add.hidden = false;
    namers.set(root, settle);
    settle();

    const life = new AbortController();
    const { signal } = life;
    input.addEventListener('keydown', onKey, { signal });
    input.addEventListener('paste', onPaste, { signal });
    add.addEventListener('click', onAdd, { signal });
    list.addEventListener('keydown', onEntryKey, { signal });
    list.addEventListener('click', onEntryClick, { signal });
    page.addEventListener('submit', onSubmit, { signal, capture: true });
    page.addEventListener('reset', onReset, { signal });
    const drawn = new MutationObserver(settle);
    drawn.observe(list, { childList: true });

    return () => {
      life.abort();
      drawn.disconnect();
      stopSuggestions();
      setters.delete(root);
      namers.delete(root);
      dropMessage(status);
      for (const entry of entriesOf(list)) entry.input.removeAttribute('name');
      if (input.value === '') input.value = entriesText(values());
      input.name = root.dataset.name ?? '';
      input.required = root.dataset.required !== undefined;
      add.hidden = true;
      list.hidden = true;
    };
  });
}

export function setEntries(root: HTMLElement, values: readonly string[]): void {
  setters.get(root)?.([...values]);
}

export const keepNames = (root: HTMLElement): void => namers.get(root)?.();

export const bindEntryLists = (scope: ParentNode, icon?: string): (() => void) =>
  bindEach(scope, '[data-ui-tag-field]', (root) => bindEntryList(root, drawEntries(root, icon)));
