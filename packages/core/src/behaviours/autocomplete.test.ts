import { afterEach, describe, expect, it, vi } from 'vitest';
import { bindAutocomplete, bindAutocompletes, keyboard } from './autocomplete.ts';

const cities = ['Malmö', 'Oslo', 'Örebro'];
const listOf = (texts: readonly string[]) =>
  texts.map((text) => `<option value="${text}"></option>`).join('');

const frame = () => new Promise((done) => requestAnimationFrame(done));

const setup = ({ unknown = false, message = '', texts = cities } = {}) => {
  document.body.innerHTML = `<form><div data-ui-autocomplete data-ui-count="Cities: {count}"${unknown ? ' data-ui-unknown="Choose a city."' : ''}>
    <label id="name">City</label>
    <div data-part="box"><input data-part="control" list="source" name="city" aria-describedby="help" />
      <datalist id="source">${listOf(texts)}</datalist>
      <div data-part="panel" popover="manual"><div data-part="list" role="listbox" id="list"></div><p data-part="empty" hidden>No city.</p></div></div>
    <p role="status"></p>${message}
    ${unknown ? '<p data-part="message" data-ui-unknown id="unknown" hidden>Invalid. Choose a city.</p>' : ''}
    <p data-part="help" id="help">Help</p></div></form><button id="after">After</button>`;
  const root = document.querySelector('[data-ui-autocomplete]') as HTMLElement;
  const input = root.querySelector('input') as HTMLInputElement;
  const panel = root.querySelector('[data-part="panel"]') as HTMLElement;
  panel.showPopover = vi.fn();
  panel.hidePopover = vi.fn();
  const write = (value: string) => {
    input.focus();
    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  };
  const press = (key: string, init: KeyboardEventInit = {}) => {
    const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...init });
    input.dispatchEvent(event);
    return event;
  };
  return {
    root,
    input,
    panel,
    write,
    press,
    leave: () => input.dispatchEvent(new Event('change', { bubbles: true })),
    source: root.querySelector('datalist') as HTMLDataListElement,
    empty: root.querySelector('[data-part="empty"]') as HTMLElement,
    status: () => root.querySelector('[role="status"]')?.textContent,
    isOpen: () => input.getAttribute('aria-expanded') === 'true',
    marked: () =>
      document.getElementById(input.getAttribute('aria-activedescendant') ?? '')?.textContent,
    shown: () =>
      [...root.querySelectorAll<HTMLElement>('[role="option"]:not([hidden])')].map(
        ({ textContent }) => textContent,
      ),
  };
};

let stop = () => undefined as void;
afterEach(() => {
  stop();
  stop = () => undefined;
  vi.restoreAllMocks();
  document.body.replaceChildren();
});

describe('Autocomplete: an input with suggestions', () => {
  it('takes the place of the native list, and gives it back when it stops', () => {
    const { root, input } = setup();
    const native = input.outerHTML;
    const end = bindAutocomplete(root);
    expect(input.hasAttribute('list')).toBe(false);
    expect(input.getAttribute('role')).toBe('combobox');
    expect(input.getAttribute('aria-controls')).toBe('list');
    expect(input.getAttribute('autocomplete')).toBe('off');
    end();
    expect(input.getAttribute('list')).toBe('source');
    expect(input.hasAttribute('role')).toBe(false);
    expect(input.outerHTML.length).toBe(native.length);
  });

  it('gives the field no list when the suggestions left the page', () => {
    const page = setup();
    const end = bindAutocomplete(page.root);
    page.source.remove();
    end();
    expect(page.input.hasAttribute('list')).toBe(false);
  });

  it('binds nothing with no list', () => {
    const { root, panel } = setup();
    panel.remove();
    stop = bindAutocompletes(document);
    expect(root.dataset.uiBound).toBeUndefined();
  });

  it('filters while the user types, and says the number 1 time', async () => {
    const { root, write, shown, isOpen, status } = setup();
    stop = bindAutocomplete(root);
    write('o');
    expect(isOpen()).toBe(true);
    expect(shown()).toEqual(cities);
    write('OR');
    expect(shown()).toEqual(['Örebro']);
    await frame();
    expect(status()).toBe('Cities: 1');
    write('ore');
    expect(status()).toBe('Cities: 1');
  });

  it('shows and says the text when nothing matches, and names no open list', async () => {
    const { root, write, empty, isOpen, status, press } = setup();
    stop = bindAutocomplete(root);
    write('x');
    expect(empty.hidden).toBe(false);
    expect(isOpen()).toBe(false);
    await frame();
    expect(status()).toBe('No city.');
    expect(press('Escape').defaultPrevented).toBe(true);
    expect(press('Escape').defaultPrevented).toBe(false);
    expect(status()).toBe('');
  });

  it('writes the marked option on Enter, sends the native events and keeps the focus', () => {
    const { root, input, write, press, isOpen } = setup();
    stop = bindAutocomplete(root);
    const heard: string[] = [];
    for (const type of ['input', 'change'])
      root.addEventListener(type, () => heard.push(`${type} ${input.value}`));
    write('ma');
    press('ArrowDown');
    expect(press('Enter').defaultPrevented).toBe(true);
    expect(input.value).toBe('Malmö');
    expect(heard).toEqual(['input ma', 'input Malmö', 'change Malmö']);
    expect(isOpen()).toBe(false);
    expect(document.activeElement).toBe(input);
    expect(press('Enter').defaultPrevented).toBe(false);
  });

  it('keeps the text of the user when no option is marked', () => {
    const { root, input, write, press, isOpen } = setup();
    stop = bindAutocomplete(root);
    write('ma');
    expect(press('Enter').defaultPrevented).toBe(false);
    expect(isOpen()).toBe(false);
    write('mal');
    press('Tab');
    expect(isOpen()).toBe(false);
    expect(input.value).toBe('mal');
  });

  it('shows each option again after a choice, from an arrow, Alt+Down and a press', () => {
    const { root, input, write, press, shown, isOpen, marked } = setup();
    stop = bindAutocomplete(root);
    write('os');
    press('ArrowDown');
    press('Enter');
    press('ArrowUp');
    expect(shown()).toEqual(cities);
    expect(marked()).toBe('Örebro');
    press('ArrowUp', { altKey: true });
    expect(isOpen()).toBe(false);
    press('ArrowDown', { altKey: true });
    expect(isOpen()).toBe(true);
    expect(marked()).toBeUndefined();
    press('Escape');
    input.click();
    expect(isOpen()).toBe(true);
  });

  it('closes when the user presses or goes outside', () => {
    const { root, write, isOpen, input } = setup();
    stop = bindAutocomplete(root);
    write('o');
    document.body.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    expect(isOpen()).toBe(false);
    write('os');
    const relatedTarget = document.querySelector('#after');
    input.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget }));
    expect(isOpen()).toBe(false);
  });

  it('follows the options that the page puts in later', async () => {
    const { root, write, isOpen, shown, source, press } = setup({ texts: [] });
    stop = bindAutocomplete(root);
    write('b');
    expect(isOpen()).toBe(false);
    source.innerHTML = listOf(['Bergen', 'Oslo']);
    await Promise.resolve();
    expect(shown()).toEqual(['Bergen']);
    source.innerHTML = listOf(['Boden']);
    await Promise.resolve();
    expect(shown()).toEqual(['Boden']);
    source.replaceChildren();
    await Promise.resolve();
    expect(isOpen()).toBe(false);
    write('bo');
    press('Escape');
    source.innerHTML = listOf(['Boden']);
    await Promise.resolve();
    expect(isOpen()).toBe(false);
  });

  it('opens on an event of the page only while the user is in the input', () => {
    const { root, input, isOpen } = setup();
    stop = bindAutocomplete(root);
    input.value = 'Oslo';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    expect(isOpen()).toBe(false);
  });

  it('leaves Escape and Tab to an input method', () => {
    const { root, write, press, isOpen } = setup();
    stop = bindAutocomplete(root);
    write('o');
    press('Escape', { isComposing: true });
    expect(isOpen()).toBe(true);
  });

  it('gives its keys for the documents', () => {
    expect(keyboard.map(({ key }) => key)).toContain('Escape');
  });
});

describe('Autocomplete: only an option counts', () => {
  it('shows and says the message when the user leaves an unknown text', async () => {
    const { root, input, write, leave, press, status } = setup({
      unknown: true,
      message: '<p data-part="message" id="sent">From the server</p>',
    });
    const unknown = document.getElementById('unknown') as HTMLElement;
    const sent = document.getElementById('sent') as HTMLElement;
    input.setAttribute('aria-describedby', 'sent help');
    input.setAttribute('aria-invalid', 'true');
    stop = bindAutocomplete(root);
    write('Rome');
    expect(unknown.hidden).toBe(true);
    expect(input.validationMessage).toBe('Choose a city.');
    press('Tab');
    leave();
    expect([unknown.hidden, sent.hidden]).toEqual([false, true]);
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.getAttribute('aria-describedby')).toBe('unknown help');
    await frame();
    expect(status()).toBe('Invalid. Choose a city.');
    write('');
    expect([unknown.hidden, sent.hidden]).toEqual([true, false]);
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.getAttribute('aria-describedby')).toBe('sent help');
    expect(input.validationMessage).toBe('');
  });

  it('writes the option for a text with another case or no accent', () => {
    const { root, input, write, leave } = setup({ unknown: true });
    stop = bindAutocomplete(root);
    write('malmo');
    leave();
    expect(input.value).toBe('Malmö');
    expect(input.validationMessage).toBe('');
  });

  it('shows the message when the browser refuses to send, and not after a reset', async () => {
    const { root, input, write } = setup({ unknown: true });
    const unknown = document.getElementById('unknown') as HTMLElement;
    stop = bindAutocomplete(root);
    write('Rome');
    input.dispatchEvent(new Event('invalid'));
    expect(unknown.hidden).toBe(false);
    input.form?.reset();
    await frame();
    expect(input.value).toBe('');
    expect(unknown.hidden).toBe(true);
  });

  it('permits each text with no such prop', () => {
    const { root, input, write, leave } = setup();
    stop = bindAutocomplete(root);
    write('rome');
    leave();
    expect(input.value).toBe('rome');
    expect(input.validationMessage).toBe('');
  });
});
