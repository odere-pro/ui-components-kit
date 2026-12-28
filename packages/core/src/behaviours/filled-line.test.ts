import { afterEach, describe, expect, it } from 'vitest';
import { bindFilledLines, followLine, setFilled } from './filled-line.ts';
import { setMessage } from './form-messages.ts';

const LINE = '<p data-part="filled" id="filled"><svg></svg><span>Filled by agent-2</span></p>';
const EMPTY = '<p data-part="filled" id="filled" hidden><svg></svg><span></span></p>';
const MESSAGE =
  '<p data-part="message" id="message" hidden><svg></svg><span><span data-part="word">Invalid.</span> </span></p>';
const HELP = '<p data-part="help" id="help">The help text</p>';

const parts = {
  Field: ['ui-field', '<input data-part="control" value="7">'],
  TextArea: ['ui-text-area', '<textarea data-part="control">7</textarea>'],
  Slider: ['ui-slider', '<input type="range" data-part="control" value="7">'],
  Select: ['ui-select', '<select data-part="control"><option>7</option></select>'],
  Autocomplete: ['ui-autocomplete', '<input data-part="control" value="7">'],
} as const;

const put = (name: string, control: string, line = LINE, described = 'filled help') => {
  const marked = control.replace('data-part', `aria-describedby="${described}" data-part`);
  document.body.innerHTML = `<form><div class="${name}"><div data-part="box">${marked}</div>${MESSAGE}${line}${HELP}</div></form>`;
  return document.querySelector('[data-part="control"]') as HTMLInputElement;
};

const line = () => document.getElementById('filled') as HTMLElement;
const described = (element: Element) => element.getAttribute('aria-describedby');
const send = (element: Element, type: string) =>
  element.dispatchEvent(new Event(type, { bubbles: true }));
const frame = () => new Promise((done) => requestAnimationFrame(done));

let stop = () => undefined as void;
afterEach(() => {
  stop();
  stop = () => undefined;
  document.body.replaceChildren();
});

describe('the line that says who filled the field', () => {
  it.each(Object.entries(parts))(
    '%s: goes away for the eye and for a screen reader when the user changes the value',
    (_, [name, markup]) => {
      const control = put(name, markup);
      stop = bindFilledLines(document);
      expect(line().hidden).toBe(false);
      send(control, name === 'ui-select' ? 'change' : 'input');
      expect(line().hidden).toBe(true);
      expect(described(control)).toBe('help');
    },
  );

  it.each(['ui-checkbox-group', 'ui-option-group'])('%s: goes away with a box', (name) => {
    document.body.innerHTML = `<fieldset class="${name}" aria-describedby="filled help"><input type="checkbox">${LINE}${HELP}</fieldset>`;
    stop = bindFilledLines(document);
    send(document.querySelector('input') as Element, 'change');
    expect(line().hidden).toBe(true);
    expect(described(document.querySelector('fieldset') as Element)).toBe('help');
  });

  it('MultiSelect: a box of the panel takes the line from the button and the panel', () => {
    put(
      'ui-multi-select',
      `<button data-part="control"></button><div data-part="panel" role="group" aria-describedby="filled help"><input type="checkbox"></div>`,
    );
    stop = bindFilledLines(document);
    send(document.querySelector('input') as Element, 'change');
    for (const part of ['control', 'panel'])
      expect(described(document.querySelector(`[data-part="${part}"]`) as Element)).toBe('help');
  });

  it('comes back after a reset, because the first value comes back too', async () => {
    const control = put(...parts.Field);
    stop = bindFilledLines(document);
    send(control, 'input');
    document.querySelector('form')?.reset();
    await frame();
    expect(line().hidden).toBe(false);
    expect(line().textContent).toBe('Filled by agent-2');
    expect(described(control)).toBe('filled help');
  });

  it('stays away when the page stops the reset, because the value of the user stays', async () => {
    const control = put(...parts.Field);
    stop = bindFilledLines(document);
    send(control, 'input');
    const form = document.querySelector('form');
    form?.addEventListener('reset', (event) => event.preventDefault());
    form?.reset();
    await frame();
    expect(line().hidden).toBe(true);
  });

  it('stays after the cleanup', () => {
    const control = put(...parts.Field);
    bindFilledLines(document)();
    send(control, 'input');
    expect(line().hidden).toBe(false);
  });
});

describe('followLine: a library that draws the line itself', () => {
  it('names the texts that show, tells of a change and of a reset, and writes nothing', async () => {
    const control = put(...parts.Field, LINE, 'help');
    setMessage(control, 'Write a smaller number.');
    control.setAttribute('aria-describedby', 'help');
    const told: string[] = [];
    stop = followLine(line(), {
      take: () => told.push('take'),
      giveBack: () => told.push('giveBack'),
    });
    expect(described(control)).toBe('message filled help');
    send(control, 'input');
    document.querySelector('form')?.reset();
    await frame();
    expect(told).toEqual(['take', 'giveBack']);
    expect(line().hidden).toBe(false);
  });
});

describe('setFilled', () => {
  it('shows the line between the message and the help text', () => {
    const control = put(...parts.Field, EMPTY, 'help');
    setFilled(control, 'Filled by <b>agent-2</b>');
    expect(line().hidden).toBe(false);
    expect(line().textContent).toBe('Filled by <b>agent-2</b>');
    expect(described(control)).toBe('filled help');
    setMessage(control, 'Write a smaller number.');
    expect(described(control)).toBe('message filled help');
    setFilled(control);
    expect(line().hidden).toBe(true);
    expect(described(control)).toBe('message help');
  });

  it('goes away after a reset when the script showed it', async () => {
    const control = put(...parts.Field, EMPTY, 'help');
    stop = bindFilledLines(document);
    setFilled(control, 'Filled by agent-2');
    document.querySelector('form')?.reset();
    await frame();
    expect(line().hidden).toBe(true);
    expect(described(control)).toBe('help');
  });

  it('stops with a cause when the part has no place for the line', () => {
    const control = put(...parts.Field, '', 'help');
    expect(() => setFilled(control, 'Filled by agent-2')).toThrow('filledLabel');
    expect(() => setFilled(document.body, 'Filled by agent-2')).toThrow('no form part');
    expect(() => setFilled(control)).not.toThrow();
  });
});
