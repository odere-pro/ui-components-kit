import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bindMenu, bindMenus, keyboard } from './menu.ts';

const entry = (value: string, label: string, attributes = '') =>
  `<button role="menuitem" tabindex="-1" data-value="${value}" ${attributes}>${label}</button>`;

const setup = () => {
  document.body.innerHTML = `<div data-ui-menu><button hidden aria-expanded="false">More</button><div role="menu" popover="manual">${entry('copy', 'Copy the link')}${entry('pin', 'Pin the run', 'aria-disabled="true"')}${entry('clear', 'Clear the log')}</div></div><button id="after">After</button>`;
  const root = document.querySelector('[data-ui-menu]') as HTMLElement;
  const list = root.querySelector('[role="menu"]') as HTMLElement;
  list.showPopover = vi.fn();
  list.hidePopover = vi.fn();
  return {
    root,
    list,
    trigger: root.querySelector(':scope > button') as HTMLButtonElement,
    entries: [...list.querySelectorAll('button')],
  };
};

const press = (key: string, options: KeyboardEventInit = {}) => {
  const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...options });
  document.activeElement?.dispatchEvent(event);
  return event;
};

const focused = () => (document.activeElement as HTMLElement).dataset.value;

describe('K-4 menu', () => {
  let stop = () => undefined as void;
  beforeEach(() => {
    stop = () => undefined;
  });
  afterEach(() => {
    stop();
    vi.restoreAllMocks();
    document.body.replaceChildren();
  });

  it('shows the button when it binds, and hides it again when it stops', () => {
    const { root, trigger, list } = setup();
    const end = bindMenu(root);
    expect(trigger.hidden).toBe(false);
    trigger.click();
    end();
    expect(trigger.hidden).toBe(true);
    expect(list.hidePopover).toHaveBeenCalledOnce();
  });

  it('binds nothing with no list', () => {
    const { root, trigger, list } = setup();
    list.remove();
    stop = bindMenus(document);
    expect(root.dataset.uiBound).toBeUndefined();
    expect(trigger.hidden).toBe(true);
  });

  it('opens on the first entry with a click, and closes with the next click', () => {
    const { root, trigger, list } = setup();
    stop = bindMenu(root);
    trigger.click();
    expect(list.showPopover).toHaveBeenCalledOnce();
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(focused()).toBe('copy');
    trigger.click();
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(trigger);
  });

  it.each([
    ['ArrowDown', 'copy'],
    ['ArrowUp', 'clear'],
  ])('opens with %s on the entry %s', (key, value) => {
    const { root, trigger } = setup();
    stop = bindMenu(root);
    trigger.focus();
    expect(press('a').defaultPrevented).toBe(false);
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(press(key).defaultPrevented).toBe(true);
    expect(focused()).toBe(value);
  });

  it('moves with the arrows, Home, End and a letter, and goes round', () => {
    const { root, trigger } = setup();
    stop = bindMenu(root);
    trigger.click();
    const path = [
      'ArrowDown',
      'ArrowDown',
      'ArrowDown',
      'ArrowUp',
      'Home',
      'End',
      'ArrowUp',
      'c',
      'c',
      'C',
      'x',
    ];
    const seen = path.map((key) => {
      press(key);
      return focused();
    });
    expect(seen).toEqual([
      'pin',
      'clear',
      'copy',
      'clear',
      'copy',
      'clear',
      'pin',
      'clear',
      'copy',
      'clear',
      'clear',
    ]);
  });

  it('leaves a key with a modifier to the browser', () => {
    const { root, trigger } = setup();
    stop = bindMenu(root);
    trigger.click();
    for (const modifier of ['ctrlKey', 'metaKey', 'altKey'])
      expect(press('c', { [modifier]: true }).defaultPrevented).toBe(false);
    expect(focused()).toBe('copy');
  });

  it('closes on Escape, gives the focus back and keeps the key from a Dialog around it', () => {
    const { root, trigger } = setup();
    stop = bindMenu(root);
    const outer = vi.fn();
    document.body.addEventListener('keydown', outer);
    trigger.click();
    expect(press('Escape').defaultPrevented).toBe(true);
    expect(outer).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(trigger);
    document.body.removeEventListener('keydown', outer);
  });

  it('closes on Tab and lets the browser move on from the button', () => {
    const { root, trigger } = setup();
    stop = bindMenu(root);
    trigger.click();
    expect(press('Tab').defaultPrevented).toBe(false);
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(trigger);
  });

  it('gives the focus back before it sends choose', () => {
    const { root, trigger, entries } = setup();
    stop = bindMenu(root);
    const seen: unknown[] = [];
    root.addEventListener('choose', (event) =>
      seen.push((event as CustomEvent).detail, document.activeElement === trigger),
    );
    trigger.click();
    entries[2]?.click();
    expect(seen).toEqual([{ value: 'clear' }, true]);
  });

  it('does nothing on a disabled entry or between the entries', () => {
    const { root, trigger, list, entries } = setup();
    stop = bindMenu(root);
    const choose = vi.fn();
    root.addEventListener('choose', choose);
    trigger.click();
    entries[1]?.click();
    list.click();
    expect(choose).not.toHaveBeenCalled();
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
  });

  it('closes on a press outside, and not on a press inside', () => {
    const { root, trigger, entries } = setup();
    stop = bindMenu(root);
    trigger.click();
    entries[0]?.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    document.querySelector('#after')?.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
  });

  it('follows the button when the page scrolls, and stays when the list scrolls', () => {
    const { root, trigger, list } = setup();
    stop = bindMenu(root);
    trigger.click();
    vi.spyOn(document.documentElement, 'offsetWidth', 'get').mockReturnValue(390);
    trigger.getBoundingClientRect = () => new DOMRect(40, 60, 80, 34);
    list.dispatchEvent(new Event('scroll'));
    expect(list.style.left).toBe('0px');
    document.dispatchEvent(new Event('scroll'));
    expect(list.style.left).toBe('40px');
  });

  it('closes when the focus goes to another part, and leaves the focus there', () => {
    const { root, trigger, list } = setup();
    stop = bindMenu(root);
    const after = document.querySelector('#after') as HTMLElement;
    trigger.click();
    list.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    list.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: after }));
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).not.toBe(trigger);
  });

  it('stops a held Enter', () => {
    const { root, trigger } = setup();
    stop = bindMenu(root);
    trigger.focus();
    expect(press('Enter', { repeat: true }).defaultPrevented).toBe(true);
  });

  it('gives its keys for the documents', () => {
    expect(keyboard.map(({ key }) => key)).toContain('Escape');
  });
});
