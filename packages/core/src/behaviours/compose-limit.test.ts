import { afterEach, describe, expect, it } from 'vitest';
import { bindComposer } from './compose.ts';

const mount = (): HTMLElement => {
  document.body.innerHTML = `
    <form data-ui-composer>
      <textarea></textarea>
      <button type="button" data-value="send" hidden></button>
    </form>`;
  return document.querySelector('form') as HTMLElement;
};
const field = (root: HTMLElement) => root.querySelector('textarea') as HTMLTextAreaElement;
const press = (target: HTMLElement): void => {
  target.dispatchEvent(
    new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }),
  );
};

afterEach(() => document.body.replaceChildren());

describe('Q-10 the text limit', () => {
  const withLimit = (text = ''): [HTMLElement, () => string | null | undefined] => {
    const root = mount();
    field(root).maxLength = 5;
    field(root).value = text;
    root.insertAdjacentHTML(
      'beforeend',
      '<p data-part="limit" role="status" data-text="5 characters or less"></p>',
    );
    return [root, () => root.querySelector('[data-part="limit"]')?.textContent];
  };
  const write = (root: HTMLElement, text: string): void => {
    field(root).value = text;
    field(root).dispatchEvent(new Event('input', { bubbles: true }));
  };

  it('says why the text stops at the limit, and is quiet under it', () => {
    const [root, line] = withLimit();
    bindComposer(root);
    expect(line()).toBe('');
    write(root, 'abcd');
    expect(line()).toBe('');
    write(root, 'abcde');
    expect(line()).toBe('5 characters or less');
    write(root, 'abc');
    expect(line()).toBe('');
  });

  const tries = (root: HTMLElement, data: string | null): void => {
    field(root).dispatchEvent(new InputEvent('beforeinput', { data, bubbles: true }));
  };

  it('says why the browser takes no character of 2 units when 1 unit is left', () => {
    const [root, line] = withLimit('abcd');
    bindComposer(root);
    tries(root, '\u{1F33F}');
    expect(line()).toBe('5 characters or less');
    tries(root, null);
    write(root, 'abc');
    expect(line()).toBe('');
  });

  it('is quiet after the message goes out, also when the browser took no character before it', () => {
    const [root, line] = withLimit('abcd');
    bindComposer(root);
    tries(root, '\u{1F33F}');
    press(field(root));
    expect(field(root).value).toBe('');
    expect(line()).toBe('');
  });

  it('is quiet for a text that takes the place of the selected text', () => {
    const [root, line] = withLimit('abcd');
    bindComposer(root);
    field(root).setSelectionRange(0, 4);
    tries(root, 'efgh');
    expect(line()).toBe('');
  });

  it('is quiet again after the message goes out', () => {
    const [root, line] = withLimit();
    bindComposer(root);
    write(root, 'abcde');
    press(field(root));
    expect(line()).toBe('');
  });

  it('reads a text that the browser kept from before', () => {
    const [root, line] = withLimit('abcde');
    bindComposer(root);
    expect(line()).toBe('5 characters or less');
  });
});
