import { nextFrame } from './frame.ts';
import { bindEach, bindOnce } from './shared/bind.ts';
import { controlLayer } from './shared/layer.ts';
import { bindOptionList, foldText } from './shared/option-list.ts';
import { dropMessage, say } from './shared/status.ts';
import { unknownText } from './shared/unknown-text.ts';

export const keyboard = [
  {
    key: 'Down Arrow, Up Arrow',
    does: 'Opens the list, and moves to the next or the previous option',
  },
  { key: 'Alt+Down Arrow', does: 'Opens the list and marks no option' },
  { key: 'Enter', does: 'Writes the marked option in the input and closes the list' },
  { key: 'Escape', does: 'Closes the list and keeps the text' },
  { key: 'Home, End', does: 'Goes back to the start or the end of the text' },
  { key: 'Tab', does: 'Closes the list and moves on' },
];

export type AutocompleteUse = {
  accepts?: (text: string) => boolean;
  onChoose?: (text: string) => void;
  onReady?: (hide: () => void) => void;
};

export function bindAutocomplete(
  root: HTMLElement,
  { accepts = () => true, onChoose, onReady }: AutocompleteUse = {},
): () => void {
  return bindOnce(root, () => {
    const part = <T extends HTMLElement>(name: string): T | null =>
      root.querySelector<T>(`:scope > [data-part="box"] [data-part="${name}"]`);
    const input = part<HTMLInputElement>('control');
    const [panel, list, empty] = [part('panel'), part('list'), part('empty')];
    const source = root.querySelector('datalist');
    const status = root.querySelector<HTMLElement>(':scope > [role="status"]');
    if (!input || !panel || !list || !empty || !source || !status) return undefined;
    const page = root.ownerDocument;
    const { uiCount = '', uiUnknown } = root.dataset;
    const had = { list: input.getAttribute('list'), fills: input.hasAttribute('autocomplete') };
    const unknown = unknownText(root);
    let typed = false;
    let isChoosing = false;
    let waits = false;
    let said = '';

    const options = (): string[] =>
      [...source.querySelectorAll('option')].map((option) => option.value);

    const tell = (text: string): void => {
      if (text === said) return;
      said = text;
      say(status, text);
    };

    const layer = controlLayer({
      root,
      control: input,
      layer: panel,
      fillsControl: true,
      onHide: () => {
        choices.clear();
        dropMessage(status);
        status.textContent = '';
        said = '';
      },
    });

    const filter = (): void => {
      const count = choices.filter(typed ? input.value : '', (option) =>
        accepts(option.textContent ?? ''),
      );
      list.hidden = count === 0;
      empty.hidden = count > 0;
      input.setAttribute('aria-expanded', String(count > 0));
      tell(count > 0 ? uiCount.replace('{count}', String(count)) : (empty.textContent ?? ''));
    };

    const draw = (): void => {
      const drawn = options().map((text) => {
        const option = page.createElement('div');
        option.setAttribute('role', 'option');
        option.dataset.part = 'option';
        option.textContent = text;
        return option;
      });
      list.replaceChildren(...drawn);
    };

    const open = (): void => {
      if (input.readOnly || options().length === 0) return;
      if (!layer.isOpen()) {
        draw();
        layer.show();
      }
      filter();
    };

    const known = (): string | undefined =>
      options().find((option) => option === input.value) ??
      options().find((option) => foldText(option) === foldText(input.value));

    const check = (): boolean => {
      const isWrong = uiUnknown !== undefined && input.value.trim() !== '' && known() === undefined;
      input.setCustomValidity(isWrong ? (uiUnknown ?? '') : '');
      if (!isWrong) unknown.show(false);
      return !isWrong;
    };

    const choose = (option: HTMLElement): void => {
      typed = false;
      if (onChoose) {
        layer.hide();
        onChoose(option.textContent ?? '');
        return input.focus();
      }
      input.value = option.textContent ?? '';
      isChoosing = true;
      layer.hide();
      for (const type of ['input', 'change'])
        input.dispatchEvent(new Event(type, { bubbles: true }));
      isChoosing = false;
      input.focus();
    };

    const choices = bindOptionList({ input, list, choose, isOpen: layer.isOpen, open });

    const onInput = (): void => {
      check();
      if (isChoosing || page.activeElement !== input) return;
      typed = true;
      waits = options().length === 0;
      open();
    };

    const onChange = (event: Event): void => {
      if (event.target !== input) return;
      const text = known();
      if (uiUnknown !== undefined && text !== undefined) input.value = text;
      if (check()) return;
      unknown.show(true);
      tell(unknown.text());
    };

    const onInvalid = (): void => {
      if (!check()) unknown.show(true);
    };

    const onKey = (event: KeyboardEvent): void => {
      if (event.isComposing) return;
      if (event.altKey && event.key === 'ArrowDown') {
        event.preventDefault();
        open();
      }
      if (['Enter', 'Escape', 'Tab'].includes(event.key)) waits = false;
      if (!layer.isOpen()) return;
      if (event.key === 'Escape' || (event.altKey && event.key === 'ArrowUp')) {
        event.preventDefault();
        layer.hide();
      } else if (event.key === 'Tab' || event.key === 'Enter') layer.hide();
    };

    const onClick = (): void => {
      if (!layer.isOpen()) open();
    };

    const onReset = (event: Event): void => {
      if (event.target !== input.form) return;
      nextFrame(() => {
        typed = false;
        layer.hide();
        check();
      });
    };

    const changes = new MutationObserver(() => {
      if (options().length === 0) return layer.hide();
      if (!layer.isOpen()) {
        if (waits && page.activeElement === input) open();
        waits = false;
        return;
      }
      draw();
      filter();
    });

    const attributes = {
      role: 'combobox',
      'aria-autocomplete': 'list',
      'aria-expanded': 'false',
      'aria-controls': list.id,
    };
    input.removeAttribute('list');
    if (!had.fills) input.setAttribute('autocomplete', 'off');
    for (const [name, value] of Object.entries(attributes)) input.setAttribute(name, value);
    const listeners: [EventTarget, string, EventListener, boolean?][] = [
      [input, 'keydown', onKey as EventListener],
      [input, 'input', onInput],
      [input, 'click', onClick],
      [input, 'invalid', onInvalid],
      [root, 'change', onChange, true],
      [page, 'reset', onReset],
    ];
    for (const [target, type, listener, capture] of listeners)
      target.addEventListener(type, listener, capture);
    changes.observe(source, { childList: true, subtree: true, attributes: true });
    check();
    onReady?.(layer.hide);

    return () => {
      layer.hide();
      choices.stop();
      changes.disconnect();
      unknown.show(false);
      input.setCustomValidity('');
      list.replaceChildren();
      for (const [target, type, listener, capture] of listeners)
        target.removeEventListener(type, listener, capture);
      for (const name of Object.keys(attributes)) input.removeAttribute(name);
      if (!had.fills) input.removeAttribute('autocomplete');
      if (had.list && root.contains(source)) input.setAttribute('list', had.list);
    };
  });
}

export const bindAutocompletes = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-autocomplete]', (root) => bindAutocomplete(root));
