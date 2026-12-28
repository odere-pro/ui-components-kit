import { beforeEach, describe, expect, it, vi } from 'vitest';
import { setSending } from './button-sending.ts';

const page = (name = 'Saving the order'): { button: HTMLButtonElement; form: HTMLFormElement } => {
  const words = `<span data-part="label"><span>Save the order</span>${name && `<span data-part="sending">${name}</span>`}</span>`;
  document.body.innerHTML = `<form><input name="note"><button class="ui-button" type="submit">${words}</button></form>`;
  return {
    button: document.querySelector('button') as HTMLButtonElement,
    form: document.querySelector('form') as HTMLFormElement,
  };
};

describe('C-3 setSending shows that the app sends', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('sets the state on the Button, keeps the focus and changes no text', () => {
    const { button } = page();
    const before = button.innerHTML;
    button.focus();
    setSending(button, true);
    expect(button.dataset.sending).toBe('');
    expect(button.getAttribute('aria-disabled')).toBe('true');
    expect(button.disabled).toBe(false);
    expect(document.activeElement).toBe(button);
    setSending(button, false);
    expect(button.hasAttribute('data-sending')).toBe(false);
    expect(button.hasAttribute('aria-disabled')).toBe(false);
    expect(button.innerHTML).toBe(before);
  });

  it('sends the form once while the app sends, and again after it', () => {
    const { button, form } = page();
    const sent = vi.fn((event: Event) => {
      event.preventDefault();
      setSending(button, true);
    });
    const pressed = vi.fn();
    form.addEventListener('submit', sent);
    button.addEventListener('click', pressed);
    button.click();
    button.click();
    expect(sent).toHaveBeenCalledTimes(1);
    expect(pressed).toHaveBeenCalledTimes(1);
    setSending(button, true);
    setSending(button, false);
    button.click();
    expect(sent).toHaveBeenCalledTimes(2);
  });

  it('refuses an element that is no Button, and a Button with no words for it', () => {
    const { form } = page();
    expect(() => setSending(form, true)).toThrow('setSending: the element is not a Button');
    const { button } = page('');
    expect(() => setSending(button, true)).toThrow('setSending: the Button has no sendingLabel');
    expect(button.hasAttribute('data-sending')).toBe(false);
  });
});
