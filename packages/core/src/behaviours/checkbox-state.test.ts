import { afterEach, describe, expect, it } from 'vitest';
import { bindCheckbox, bindCheckboxes } from './checkbox-state.ts';

const setup = (some = ' data-ui-indeterminate') => {
  document.body.innerHTML = `<form><label class="ui-checkbox"${some}><input type="checkbox"></label></form>`;
  return {
    root: document.querySelector('label') as HTMLElement,
    box: document.querySelector('input') as HTMLInputElement,
    form: document.querySelector('form') as HTMLFormElement,
  };
};

let stop = () => undefined as void;
afterEach(() => {
  stop();
  stop = () => undefined;
  document.body.replaceChildren();
});

describe('Checkbox: the box says that some of a group are chosen', () => {
  it('sets the native state that a screen reader reads as mixed', () => {
    const { box } = setup();
    stop = bindCheckboxes(document);
    expect(box.indeterminate).toBe(true);
    expect(box.checked).toBe(false);
  });

  it('leaves the state that a page script gave before', () => {
    const { box } = setup('');
    box.indeterminate = true;
    stop = bindCheckboxes(document);
    expect(box.indeterminate).toBe(true);
  });

  it('takes the state away when the mark of the root goes', () => {
    const { root, box } = setup();
    bindCheckbox(root)();
    delete root.dataset.uiIndeterminate;
    stop = bindCheckbox(root);
    expect(box.indeterminate).toBe(false);
  });

  it('gives the first state back after a reset of its own form only', () => {
    const { box, form } = setup();
    stop = bindCheckboxes(document);
    box.indeterminate = false;
    document.body.append(document.createElement('form'));
    document.querySelectorAll('form')[1]?.dispatchEvent(new Event('reset', { bubbles: true }));
    expect(box.indeterminate).toBe(false);
    form.reset();
    expect(box.indeterminate).toBe(true);
  });

  it('takes the state of a page script away after a reset, because the box started without it', () => {
    const { box, form } = setup('');
    stop = bindCheckboxes(document);
    box.indeterminate = true;
    form.reset();
    expect(box.indeterminate).toBe(false);
  });

  it('leaves the box when the page stops the reset', () => {
    const { box, form } = setup();
    stop = bindCheckboxes(document);
    box.indeterminate = false;
    form.addEventListener('reset', (event) => event.preventDefault());
    form.reset();
    expect(box.indeterminate).toBe(false);
  });
});
