import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  bindOptionList,
  foldText,
  matchesText,
  type OptionList,
  type OptionListSetup,
} from './option-list.ts';

const plain =
  '<div role="option">Malmö</div><div role="option">Oslo</div><div role="option">Åre</div>';
const grouped = `
  <div role="group" aria-label="Pages"><a role="option" href="#home">Home</a><a role="option" href="#runs" data-ui-words="history log">Runs</a></div>
  <div role="group" aria-label="Actions"><div role="option" aria-disabled="true">Delete the run</div><div role="option">Stop the run</div></div>`;

let bound: OptionList | undefined;

const setup = (content = plain, options: Partial<OptionListSetup> = {}) => {
  document.body.innerHTML = `<input value="" /><div id="places" role="listbox">${content}</div>`;
  const input = document.querySelector('input') as HTMLInputElement;
  const list = document.querySelector('#places') as HTMLElement;
  const choose = vi.fn();
  bound = bindOptionList({ input, list, choose, ...options });
  input.focus();
  const press = (key: string, init: KeyboardEventInit = {}) => {
    const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...init });
    input.dispatchEvent(event);
    return event;
  };
  const textsOf = (selector: string) =>
    [...list.querySelectorAll<HTMLElement>(selector)].map((option) => option.textContent);
  return {
    input,
    list,
    choose,
    press,
    option: bound,
    shown: () => textsOf('[role="option"]:not([hidden])'),
    picked: () => textsOf('[aria-selected="true"]'),
    named: () =>
      document.getElementById(input.getAttribute('aria-activedescendant') ?? '')?.textContent,
  };
};

afterEach(() => {
  bound?.stop();
  bound = undefined;
  document.body.replaceChildren();
});

describe('the text of an option matches with no case and no accent', () => {
  it('folds the case, the accents and the spaces', () => {
    expect(foldText('  ÅRE   Östra ')).toBe('are ostra');
  });

  it.each([
    ['Malmö', 'malmo', true],
    ['Malmo', 'MALMÖ', true],
    ['Store 1 in Malmö', 'mal sto', true],
    ['Malmö', '  ', true],
    ['Malmö', 'oslo', false],
  ])('%s with "%s": %s', (text, query, result) => {
    expect(matchesText(text, query)).toBe(result);
  });
});

describe('the list of options under an input or in a dialog', () => {
  it('shows the options that match, and gives their number', () => {
    const { option, shown } = setup();
    expect(option.filter('o')).toBe(2);
    expect(shown()).toEqual(['Malmö', 'Oslo']);
    expect(option.filter('x')).toBe(0);
    expect(option.filter('')).toBe(3);
  });

  it('hides a group with no match, and also finds the other words of an option', () => {
    const { option, list, shown } = setup(grouped);
    const groups = () =>
      [...list.querySelectorAll<HTMLElement>('[role="group"]')].map((group) => group.hidden);
    expect(option.filter('history')).toBe(1);
    expect(shown()).toEqual(['Runs']);
    expect(groups()).toEqual([false, true]);
    option.filter('run');
    expect(groups()).toEqual([false, false]);
    expect(option.filter('run', (one) => one.matches('a'))).toBe(1);
    expect(groups()).toEqual([false, true]);
  });

  it('names the marked option on the input, and goes around at each end', () => {
    const { press, named, picked, input } = setup();
    expect(input.hasAttribute('aria-activedescendant')).toBe(false);
    expect(press('ArrowDown').defaultPrevented).toBe(true);
    expect(named()).toBe('Malmö');
    expect(picked()).toEqual(['Malmö']);
    press('ArrowUp');
    expect(named()).toBe('Åre');
    press('ArrowDown');
    expect(named()).toBe('Malmö');
    expect(document.activeElement).toBe(input);
  });

  it('goes from group to group, and only over the options that show', () => {
    const { option, press, named } = setup(grouped);
    option.filter('run');
    press('ArrowDown');
    press('ArrowDown');
    expect(named()).toBe('Delete the run');
    press('ArrowUp');
    expect(named()).toBe('Runs');
  });

  it('has no marked option after a new filter, or with no match', () => {
    const { option, press, input, picked } = setup();
    press('ArrowDown');
    option.filter('o');
    expect(input.hasAttribute('aria-activedescendant')).toBe(false);
    expect(picked()).toEqual([]);
    option.filter('x');
    press('ArrowDown');
    expect(option.marked()).toBeUndefined();
    option.filter('');
    option.move('last');
    expect(option.marked()?.textContent).toBe('Åre');
    option.move('first');
    expect(option.marked()?.textContent).toBe('Malmö');
  });

  it('Home and End go back to the text, and each other time they are keys of the input', () => {
    const { press, input, option } = setup();
    input.value = 'abc';
    expect(press('Home').defaultPrevented).toBe(false);
    press('ArrowDown');
    expect(press('Home').defaultPrevented).toBe(true);
    expect(input.selectionStart).toBe(0);
    expect(option.marked()).toBeUndefined();
    press('ArrowDown');
    press('End');
    expect(input.selectionStart).toBe(3);
    press('ArrowDown');
    expect(press('ArrowLeft').defaultPrevented).toBe(false);
    expect(option.marked()).toBeUndefined();
  });

  it('Enter chooses the marked option 1 time, and else sends the form', () => {
    const { press, choose } = setup();
    expect(press('Enter').defaultPrevented).toBe(false);
    press('ArrowDown');
    expect(press('Enter', { repeat: true }).defaultPrevented).toBe(true);
    expect(choose).not.toHaveBeenCalled();
    expect(press('Enter').defaultPrevented).toBe(true);
    expect(choose).toHaveBeenCalledOnce();
    expect(choose).toHaveBeenCalledWith(
      document.querySelector('[role="option"]'),
      expect.any(MouseEvent),
    );
  });

  it('a press chooses an option and keeps the focus in the input, but not a disabled one', () => {
    const { list, choose } = setup(grouped);
    const [home, , remove] = list.querySelectorAll<HTMLElement>('[role="option"]');
    const down = new MouseEvent('mousedown', { bubbles: true, cancelable: true });
    home?.dispatchEvent(down);
    expect(down.defaultPrevented).toBe(true);
    home?.click();
    expect(choose).toHaveBeenCalledOnce();
    expect(choose).toHaveBeenCalledWith(home, expect.any(MouseEvent));
    remove?.click();
    list.click();
    expect(choose).toHaveBeenCalledOnce();
  });

  it('an arrow opens a closed list, and no other key acts on it', () => {
    let isOpen = false;
    const open = vi.fn(() => {
      isOpen = true;
    });
    const { press, named } = setup(plain, { isOpen: () => isOpen, open });
    expect(press('Enter').defaultPrevented).toBe(false);
    press('ArrowUp');
    expect(open).toHaveBeenCalledOnce();
    expect(named()).toBe('Åre');
    press('ArrowUp');
    expect(open).toHaveBeenCalledOnce();
    isOpen = false;
    expect(press('Enter').defaultPrevented).toBe(false);
  });

  it('leaves the keys to an input method and to the selection of text', () => {
    const { press, option } = setup();
    press('ArrowDown', { isComposing: true });
    press('ArrowDown', { keyCode: 229 } as KeyboardEventInit);
    press('ArrowDown', { shiftKey: true });
    press('ArrowDown', { metaKey: true });
    expect(option.marked()).toBeUndefined();
  });

  it('gives an id to an option that the page adds later, and keeps an id of the page', () => {
    const { list, option, press, named } = setup();
    list.innerHTML = '<div role="option" id="mine">Bergen</div><div role="option">Bergamo</div>';
    expect(option.filter('berg')).toBe(2);
    list.insertAdjacentHTML('afterbegin', '<div role="option">Berga</div>');
    option.filter('berg');
    const ids = [...list.children].map(({ id }) => id);
    expect(ids[1]).toBe('mine');
    expect(new Set(ids).size).toBe(3);
    expect(ids).not.toContain('');
    press('ArrowDown');
    press('ArrowDown');
    expect(named()).toBe('Bergen');
  });

  it('shows each option again and listens no more after it stops', () => {
    const { option, press, shown, input, choose, list } = setup();
    option.filter('o');
    press('ArrowDown');
    option.stop();
    expect(shown()).toHaveLength(3);
    expect(input.hasAttribute('aria-activedescendant')).toBe(false);
    expect(press('ArrowDown').defaultPrevented).toBe(false);
    list.querySelector<HTMLElement>('[role="option"]')?.click();
    expect(choose).not.toHaveBeenCalled();
  });
});
