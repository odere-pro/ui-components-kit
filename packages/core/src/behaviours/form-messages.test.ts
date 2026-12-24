import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { bindAutocomplete } from './autocomplete.ts';
import { setMessage } from './form-messages.ts';

const MESSAGE =
  '<p data-part="message" id="message" hidden><svg></svg><span><span data-part="word">Invalid.</span> </span></p>';
const HELP = '<p data-part="help" id="help">The help text</p>';

const put = <T extends HTMLElement = HTMLElement>(html: string): T => {
  document.body.innerHTML = html;
  return document.querySelector<T>('[name], button') as T;
};

const controls = {
  Field: ['ui-field', '<input data-part="control" name="a" aria-describedby="help">'],
  TextArea: [
    'ui-text-area',
    '<textarea data-part="control" name="a" aria-describedby="help"></textarea>',
  ],
  FileField: [
    'ui-file-field',
    '<input type="file" data-part="control" name="a" aria-describedby="help">',
  ],
  Select: ['ui-select', '<select data-part="control" name="a" aria-describedby="help"></select>'],
  Autocomplete: [
    'ui-autocomplete',
    '<input data-part="control" name="a" aria-describedby="help"><div data-part="panel"></div>',
  ],
} as const;

const part = (name: string, control: string, message = MESSAGE) =>
  `<div class="${name}"><div data-part="box">${control}</div>${message}${HELP}</div>`;

const message = () => document.getElementById('message') as HTMLElement;
const described = (element: Element) => element.getAttribute('aria-describedby');

describe('setMessage shows an error of the page at a form part', () => {
  it.each(Object.entries(controls))(
    '%s: shows the word and the text, and ties them to the control',
    (_, [name, markup]) => {
      const control = put(part(name, markup));
      setMessage(control, 'Write a name.');
      expect(message().hidden).toBe(false);
      expect(message().textContent).toBe('Invalid. Write a name.');
      expect(control.getAttribute('aria-invalid')).toBe('true');
      expect(described(control)).toBe('message help');
    },
  );

  it.each([undefined, '', '  '])('takes the message away with the text %j', (text) => {
    const control = put(part(...controls.Field));
    setMessage(control, 'Write a name.');
    setMessage(control, text);
    expect(message().hidden).toBe(true);
    expect(control.hasAttribute('aria-invalid')).toBe(false);
    expect(described(control)).toBe('help');
  });

  it('puts a new text in place of the old one, and writes markup as text', () => {
    const control = put(part(...controls.Field));
    setMessage(control, 'Write a name.');
    setMessage(control, 'Use <b>1</b> word.');
    expect(message().textContent).toBe('Invalid. Use <b>1</b> word.');
    expect(message().querySelector('b')).toBeNull();
    expect(described(control)).toBe('message help');
  });

  it('keeps each other id of the control, and leaves no empty attribute', () => {
    const control = put(part(...controls.Field));
    control.setAttribute('aria-describedby', 'help hint');
    setMessage(control, 'Write a name.');
    expect(described(control)).toBe('message help hint');
    control.setAttribute('aria-describedby', 'message');
    setMessage(control);
    expect(control.hasAttribute('aria-describedby')).toBe(false);
  });

  it('takes the root of the part too', () => {
    const control = put(part(...controls.Select));
    setMessage(document.querySelector('.ui-select') as HTMLElement, 'Choose a store.');
    expect(control.getAttribute('aria-invalid')).toBe('true');
  });

  it('marks the button of a MultiSelect and describes its panel, from a box in it', () => {
    const button = put(
      part(
        'ui-multi-select',
        `<button data-part="control" aria-describedby="help"></button>
         <div data-part="panel" role="group" aria-describedby="help">
           <label class="ui-checkbox" data-part="root"><input data-part="control" type="checkbox" name="a"></label>
         </div>`,
      ),
    );
    const panel = document.querySelector('[data-part="panel"]') as HTMLElement;
    const box = panel.querySelector('input') as HTMLElement;
    setMessage(box, 'Choose 1 store or more.');
    expect(button.hasAttribute('data-invalid')).toBe(true);
    expect(button.hasAttribute('aria-invalid')).toBe(false);
    expect([described(button), described(panel)]).toEqual(['message help', 'message help']);
    expect(box.hasAttribute('aria-invalid')).toBe(false);
    setMessage(box);
    expect(button.hasAttribute('data-invalid')).toBe(false);
    expect([described(button), described(panel)]).toEqual(['help', 'help']);
  });

  it.each([
    ['ui-option-group', 'role="radiogroup"', 'true'],
    ['ui-checkbox-group', '', null],
  ])('describes the group of %s, from a box in it', (name, role, invalid) => {
    const box = put(
      `<fieldset class="${name}" ${role} aria-describedby="help"><input type="checkbox" name="a">${MESSAGE}${HELP}</fieldset>`,
    );
    const group = document.querySelector('fieldset') as HTMLElement;
    setMessage(box, 'Choose 1.');
    expect(described(group)).toBe('message help');
    expect(group.getAttribute('aria-invalid')).toBe(invalid);
    expect(box.hasAttribute('aria-invalid')).toBe(false);
  });

  it('works with a message that the server rendered, with no word', () => {
    const control = put(
      part(
        ...controls.Field,
        '<p data-part="message" id="message"><svg></svg><span>From the server</span></p>',
      ),
    );
    setMessage(control, 'Write a name.');
    expect(message().textContent).toBe('Write a name.');
    setMessage(control);
    expect(message().hidden).toBe(true);
  });

  it('stops with a cause when the part has no place for a message', () => {
    const control = put(part(...controls.Field, ''));
    expect(() => setMessage(control, 'Write a name.')).toThrow('invalidLabel');
    expect(() => setMessage(document.body, 'Write a name.')).toThrow('no form part');
    expect(() => setMessage(control)).not.toThrow();
  });
});

describe('setMessage and the own message of an Autocomplete', () => {
  let stop = (): void => undefined;
  let input: HTMLInputElement;
  const unknown = () => document.getElementById('unknown') as HTMLElement;
  const write = (value: string) => {
    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  };

  beforeEach(() => {
    input = put<HTMLInputElement>(
      `<div class="ui-autocomplete" data-ui-autocomplete data-ui-unknown="Choose a city.">
        <div data-part="box"><input data-part="control" name="city" aria-describedby="help">
          <datalist><option value="Oslo"></option></datalist>
          <div data-part="panel"><div data-part="list" id="list"></div><p data-part="empty"></p></div></div>
        <div role="status"></div>
        <p data-part="message" data-ui-unknown id="unknown" hidden>Choose a city.</p>${MESSAGE}${HELP}</div>`,
    );
    stop = bindAutocomplete(document.querySelector('.ui-autocomplete') as HTMLElement);
  });
  afterEach(() => stop());

  it('keeps an empty message hidden after an unknown text is corrected', () => {
    write('Rome');
    expect([unknown().hidden, message().hidden]).toEqual([false, true]);
    write('Oslo');
    expect([unknown().hidden, message().hidden]).toEqual([true, true]);
    expect(input.hasAttribute('aria-invalid')).toBe(false);
    expect(described(input)).toBe('help');
  });

  it('shows 1 message at a time, and the message of the page after the unknown text', () => {
    write('Rome');
    setMessage(input, 'No store is in this city.');
    expect([unknown().hidden, message().hidden]).toEqual([false, true]);
    expect(described(input)).toBe('unknown help');
    write('Oslo');
    expect([unknown().hidden, message().hidden]).toEqual([true, false]);
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(described(input)).toBe('message help');
  });
});
