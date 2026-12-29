import { afterEach, describe, expect, it, vi } from 'vitest';
import { bindEntryList, bindEntryLists, keepNames, keyboard, setEntries } from './entry-list.ts';

const CITIES = ['Stockholm', 'Malmö', 'Uppsala'];
const stops: (() => void)[] = [];

const entry = (value: string) =>
  `<li data-part="entry"><button type="button" aria-label="Remove ${value}">${value}</button><input type="hidden" value="${value}"></li>`;

const list = (texts: readonly string[]) => `<datalist id="source">${texts
  .map((text) => `<option value="${text}"></option>`)
  .join('')}</datalist>
  <div data-part="panel" popover="manual"><div data-part="list" role="listbox" id="list"></div><p data-part="empty" hidden>No city.</p></div>`;

const mount = (values: readonly string[], { attributes = '', suggestions = '' } = {}) => {
  document.body.innerHTML = `<form><div data-ui-tag-field data-name="city" data-remove="Remove {entry}"
    data-added="{entry} added." data-removed="{entry} removed." data-known="{entry} known." data-ui-count="{count} cities" ${attributes}>
    <div data-part="box"><input data-part="control" type="text" name="city" value="${values.join(', ')}">
      <button type="button" data-part="add" hidden>Add</button>${suggestions}</div>
    <p role="status" data-part="status"></p>
    <ul data-part="entries" hidden>${values.map(entry).join('')}</ul></div></form>`;
  const root = document.querySelector('[data-ui-tag-field]') as HTMLElement;
  const panel = root.querySelector<HTMLElement>('[data-part="panel"]');
  if (panel) Object.assign(panel, { showPopover: vi.fn(), hidePopover: vi.fn() });
  return root;
};

const bound = (values: readonly string[] = CITIES, options = {}) => {
  const root = mount(values, options);
  stops.push(bindEntryList(root));
  const input = root.querySelector('[data-part="control"]') as HTMLInputElement;
  const form = root.closest('form') as HTMLFormElement;
  const events: unknown[] = [];
  for (const type of ['addEntry', 'removeEntry'])
    root.addEventListener(type, (event) =>
      events.push([type, (event as CustomEvent<{ value: string }>).detail.value]),
    );
  const press = (key: string, init: KeyboardEventInit = {}, target: Element = input) => {
    const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...init });
    target.dispatchEvent(event);
    return event;
  };
  return {
    root,
    input,
    form,
    events,
    press,
    write: (text: string) => {
      input.focus();
      input.value = text;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    },
    paste: (text: string) => {
      const event = new Event('paste', { bubbles: true, cancelable: true });
      Object.assign(event, { clipboardData: { getData: () => text } });
      input.dispatchEvent(event);
      return event;
    },
    sent: () => new FormData(form).getAll('city'),
    button: (value: string) =>
      root.querySelector(`[aria-label="Remove ${value}"]`) as HTMLButtonElement,
    entries: () => root.querySelector('[data-part="entries"]') as HTMLElement,
    says: (text: string) =>
      vi.waitFor(() => expect(root.querySelector('[role="status"]')?.textContent).toBe(text)),
  };
};

const focusedText = () => document.activeElement?.getAttribute('aria-label');

afterEach(() => {
  document.dispatchEvent(new KeyboardEvent('keyup'));
  stops.splice(0).forEach((stop) => stop());
  document.body.replaceChildren();
});

describe('entry-list: the entries of a TagField', () => {
  it('takes the text of the field with no script apart, and sends each entry with 1 name', () => {
    const { input, entries, sent, root } = bound(['Stockholm', 'Malmö']);
    expect(input.value).toBe('');
    expect(input.hasAttribute('name')).toBe(false);
    expect(entries().hidden).toBe(false);
    expect((root.querySelector('[data-part="add"]') as HTMLElement).hidden).toBe(false);
    expect(sent()).toEqual(['Stockholm', 'Malmö']);
  });

  it('gives the text field back when it stops', () => {
    const { input, entries, sent } = bound(['Stockholm', 'Malmö']);
    stops.splice(0).forEach((stop) => stop());
    expect(input.value).toBe('Stockholm, Malmö');
    expect(entries().hidden).toBe(true);
    expect(sent()).toEqual(['Stockholm, Malmö']);
  });

  it('Enter adds the trimmed text, empties the field and does not send the form', async () => {
    const { write, press, input, sent, events, says } = bound([]);
    write(' Lund ');
    expect(press('Enter').defaultPrevented).toBe(true);
    expect(sent()).toEqual(['Lund']);
    expect(input.value).toBe('');
    expect(events).toEqual([['addEntry', 'Lund']]);
    await says('Lund added.');
    expect(press('Enter', { repeat: true }).defaultPrevented).toBe(true);
    expect(press('Enter').defaultPrevented).toBe(false);
  });

  it('leaves Enter to the input method while it composes a text', () => {
    const { write, press, sent } = bound([]);
    write('ルンド');
    expect(press('Enter', { isComposing: true }).defaultPrevented).toBe(false);
    expect(press('Enter', { keyCode: 229 }).defaultPrevented).toBe(false);
    expect(sent()).toEqual([]);
  });

  it('the Button adds the text and keeps the focus in the field', () => {
    const { root, write, input, sent } = bound([]);
    write('Lund');
    (root.querySelector('[data-part="add"]') as HTMLButtonElement).click();
    expect(sent()).toEqual(['Lund']);
    expect(document.activeElement).toBe(input);
  });

  it('keeps a text that is in the list already in the field, with any capitals and accents', async () => {
    const { write, press, input, sent, events, says } = bound();
    write('MALMO');
    press('Enter');
    expect(sent()).toEqual(CITIES);
    expect(input.value).toBe('MALMO');
    expect(events).toEqual([]);
    await says('MALMO known.');
  });

  it('a pasted text with commas and line ends gives several entries, with 1 event for each', async () => {
    const { write, input, paste, sent, events, says } = bound([]);
    write('Up');
    input.setSelectionRange(2, 2);
    expect(paste('psala, Lund\r\n\nmalmö,').defaultPrevented).toBe(true);
    expect(sent()).toEqual(['Uppsala', 'Lund', 'malmö']);
    expect(events).toHaveLength(3);
    await says('Uppsala, Lund, malmö added.');
    expect(paste('Visby').defaultPrevented).toBe(false);
  });

  it('a paste with the same text 2 times gives 1 entry', () => {
    const { paste, sent } = bound([]);
    paste('Malmö, Lund, malmo');
    expect(sent()).toEqual(['Malmö', 'Lund']);
  });

  it('a text that the user did not add is the last entry when the form is sent', () => {
    const { write, form, input, sent } = bound(['Stockholm']);
    write('Lund');
    input.dispatchEvent(new Event('change', { bubbles: true }));
    expect(input.value).toBe('Lund');
    form.addEventListener('submit', (event) => event.preventDefault());
    form.dispatchEvent(new SubmitEvent('submit', { bubbles: true, cancelable: true }));
    expect(sent()).toEqual(['Stockholm', 'Lund']);
  });

  it('a press removes an entry, and the focus goes to the next, the one before, then the field', async () => {
    const { button, input, events, sent, entries, says } = bound();
    button('Malmö').click();
    expect(focusedText()).toBe('Remove Uppsala');
    button('Uppsala').click();
    expect(focusedText()).toBe('Remove Stockholm');
    await says('Uppsala removed.');
    button('Stockholm').click();
    expect(document.activeElement).toBe(input);
    expect(events).toHaveLength(3);
    expect(sent()).toEqual([]);
    expect(entries().hidden).toBe(true);
  });

  it('Backspace in an empty field goes to the last entry, and a second one removes it', () => {
    const { input, press, button, sent, write } = bound();
    write('L');
    press('Backspace');
    expect(document.activeElement).toBe(input);
    write('');
    press('Backspace', { repeat: true });
    expect(document.activeElement).toBe(input);
    press('Backspace');
    expect(focusedText()).toBe('Remove Uppsala');
    expect(sent()).toEqual(CITIES);
    press('Backspace', { repeat: true }, button('Uppsala'));
    expect(sent()).toEqual(CITIES);
    press('Backspace', {}, button('Uppsala'));
    press('Delete', {}, button('Malmö'));
    expect(sent()).toEqual(['Stockholm']);
  });

  it('the page can refuse a change and show its own list later', async () => {
    const { root, write, press, input, button, sent, says } = bound();
    const refuse = (event: Event) => event.preventDefault();
    root.addEventListener('addEntry', refuse);
    root.addEventListener('removeEntry', refuse);
    write('Lund');
    press('Enter');
    expect(sent()).toEqual(CITIES);
    expect(input.value).toBe('Lund');
    setEntries(root, [...CITIES, 'Lund']);
    expect(sent()).toEqual([...CITIES, 'Lund']);
    expect(input.value).toBe('');
    await says('Lund added.');
    button('Malmö').focus();
    button('Malmö').click();
    expect(sent()).toHaveLength(4);
    setEntries(root, ['Lund', 'Stockholm']);
    expect(sent()).toEqual(['Lund', 'Stockholm']);
    expect(focusedText()).toBe('Remove Lund');
  });

  it('needs an entry only while the list is empty', () => {
    const { input, form, write, press } = bound([], { attributes: 'data-required' });
    expect(form.checkValidity()).toBe(false);
    write('Lund');
    press('Enter');
    expect(input.required).toBe(false);
    expect(form.checkValidity()).toBe(true);
  });

  it('a reset of the form gives the first entries back', async () => {
    const { form, button, sent, input } = bound();
    button('Malmö').click();
    form.reset();
    await vi.waitFor(() => expect(sent()).toEqual(CITIES));
    expect(input.value).toBe('');
  });

  it('shows no suggestion that is an entry, and a choice adds it at once', () => {
    const { root, write, press, input, sent } = bound(['Malmö'], {
      suggestions: list(['Lund', 'Malmö', 'Umeå']),
    });
    write('m');
    const shown = [...root.querySelectorAll('[role="option"]:not([hidden])')];
    expect(shown.map(({ textContent }) => textContent)).toEqual(['Umeå']);
    press('ArrowDown');
    press('Enter');
    expect(sent()).toEqual(['Malmö', 'Umeå']);
    expect(input.value).toBe('');
    expect(input.getAttribute('aria-expanded')).toBe('false');
    write('m');
    press('Enter');
    expect(sent()).toEqual(['Malmö', 'Umeå', 'm']);
  });

  it('binds each root 1 time, puts the icon in a new entry and lists its keys', () => {
    const root = mount([]);
    stops.push(bindEntryLists(document, '<svg></svg>'), bindEntryLists(document));
    setEntries(root, ['Lund']);
    expect(root.querySelector('li')?.innerHTML).toBe(
      '<button class="ui-button" type="button" data-variant="chip" aria-label="Remove Lund"><svg></svg><span data-part="label">Lund</span></button><input type="hidden" value="Lund" name="city">',
    );
    expect(keyboard).toHaveLength(3);
  });

  it('gives the names back to the entries, not to the field, only while the script is on', () => {
    const root = mount(CITIES);
    const names = () => [...root.querySelectorAll('input')].map(({ name }) => name);
    keepNames(root);
    expect(names()).toEqual(['city', '', '', '']);
    const stop = bindEntryList(root);
    root.querySelectorAll('input').forEach((input, i) => (input.name = i === 0 ? 'city' : ''));
    keepNames(root);
    expect(names()).toEqual(['', 'city', 'city', 'city']);
    stop();
    keepNames(root);
    expect(names()).toEqual(['city', '', '', '']);
  });
});
