// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from 'vitest';
import { bindPasswordShows } from './password-show.ts';

const draw = () => {
  document.body.innerHTML = `
    <form><div data-part="box">
      <input data-part="control" type="password" value="blue-lamp" />
      <button type="button" data-ui-show-password aria-pressed="false" hidden>Show password</button>
    </div></form>
    <form id="other"></form>`;
  const find = <T extends Element>(selector: string): T => {
    const found = document.querySelector<T>(selector);
    if (!found) throw new Error(selector);
    return found;
  };
  return {
    form: find<HTMLFormElement>('form'),
    other: find<HTMLFormElement>('#other'),
    control: find<HTMLInputElement>('input'),
    button: find<HTMLButtonElement>('button'),
  };
};

let stop = (): void => undefined;
afterEach(() => stop());

describe('Q-8 the button of a password shows and hides the text', () => {
  it('shows the button when the script starts, and hides it after the stop', () => {
    const { button, control } = draw();
    stop = bindPasswordShows(document);
    expect(button.hidden).toBe(false);
    button.click();
    stop();
    expect(button.hidden).toBe(true);
    expect(control.type).toBe('password');
  });

  it('turns the text on and off, and keeps the value', () => {
    const { button, control } = draw();
    stop = bindPasswordShows(document);
    button.click();
    expect([control.type, button.getAttribute('aria-pressed')]).toEqual(['text', 'true']);
    button.click();
    expect([control.type, button.getAttribute('aria-pressed')]).toEqual(['password', 'false']);
    expect(control.value).toBe('blue-lamp');
  });

  it('hides the text when its own form is sent or reset, and not for another form', () => {
    const { button, control, form, other } = draw();
    stop = bindPasswordShows(document);
    for (const type of ['submit', 'reset']) {
      button.click();
      other.dispatchEvent(new Event(type, { bubbles: true }));
      expect(control.type).toBe('text');
      form.dispatchEvent(new Event(type, { bubbles: true }));
      expect([control.type, button.getAttribute('aria-pressed')]).toEqual(['password', 'false']);
    }
  });

  it('keeps the new type when the page changes the field before the stop', () => {
    const { control } = draw();
    stop = bindPasswordShows(document);
    control.type = 'search';
    stop();
    expect(control.type).toBe('search');
  });

  it('does not repeat a held key', () => {
    const { button } = draw();
    stop = bindPasswordShows(document);
    const press = (repeat: boolean) =>
      button.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Enter', repeat, cancelable: true }),
      );
    expect([press(false), press(true)]).toEqual([true, false]);
  });

  it('binds a button 1 time', () => {
    const { button, control } = draw();
    stop = bindPasswordShows(document);
    bindPasswordShows(document);
    button.click();
    expect(control.type).toBe('text');
  });
});
