import { afterEach, describe, expect, it, vi } from 'vitest';
import { bindPopover, bindPopovers, closePopover, keyboard } from './popover.ts';

const form = '<p>Text</p><input id="name" /><button id="save">Save</button>';

const setup = (content = form) => {
  document.body.innerHTML = `<div data-ui-popover><button hidden aria-expanded="false">Name the run</button><div data-part="panel" role="dialog" popover="manual" tabindex="-1">${content}</div></div><button id="after">After</button>`;
  const root = document.querySelector('[data-ui-popover]') as HTMLElement;
  const panel = root.querySelector('[data-part="panel"]') as HTMLElement;
  panel.showPopover = vi.fn();
  panel.hidePopover = vi.fn();
  const trigger = root.querySelector(':scope > button') as HTMLButtonElement;
  return { root, panel, trigger, isOpen: () => trigger.getAttribute('aria-expanded') === 'true' };
};

const press = (key: string, options: KeyboardEventInit = {}) => {
  const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...options });
  (document.activeElement ?? document.body).dispatchEvent(event);
  return event;
};

const pressOn = (target: Element | null) =>
  target?.dispatchEvent(new Event('pointerdown', { bubbles: true }));

describe('Popover: a panel that opens at its button', () => {
  let stop = () => undefined as void;
  afterEach(() => {
    stop();
    stop = () => undefined;
    vi.restoreAllMocks();
    document.body.replaceChildren();
  });

  it('shows the button when it binds, and closes and hides it when it stops', () => {
    const { root, trigger, panel } = setup();
    const end = bindPopover(root);
    expect(trigger.hidden).toBe(false);
    trigger.click();
    end();
    expect(trigger.hidden).toBe(true);
    expect(panel.hidePopover).toHaveBeenCalledOnce();
  });

  it('binds nothing with no panel', () => {
    const { root, trigger, panel } = setup();
    panel.remove();
    stop = bindPopovers(document);
    expect(root.dataset.uiBound).toBeUndefined();
    expect(trigger.hidden).toBe(true);
  });

  it('opens on the first form field, and the next click closes it and gives the focus back', () => {
    const { root, trigger, panel, isOpen } = setup();
    stop = bindPopover(root);
    trigger.click();
    expect(panel.showPopover).toHaveBeenCalledOnce();
    expect(isOpen()).toBe(true);
    expect(document.activeElement?.id).toBe('name');
    trigger.click();
    expect(isOpen()).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });

  it('puts the focus on the panel when it has no form field that works', () => {
    const { root, trigger, panel } = setup('<p>Text</p><input disabled /><a href="/">Log</a>');
    stop = bindPopover(root);
    trigger.click();
    expect(document.activeElement).toBe(panel);
  });

  it.each([
    ['only text', '<p>Text</p>', 0],
    ['a control', '<p>Text</p><a href="/">Log</a>', -1],
  ])('the panel with %s is a Tab stop only if it has no control', (_, content, order) => {
    const { root, trigger, panel } = setup(content);
    stop = bindPopover(root);
    trigger.click();
    expect(panel.tabIndex).toBe(order);
  });

  it('closes on Escape from each place, and keeps the key from a Dialog around it', () => {
    const { root, trigger, isOpen } = setup();
    stop = bindPopover(root);
    trigger.click();
    expect(press('Escape').defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(trigger);
    trigger.click();
    (document.activeElement as HTMLElement).blur();
    press('Escape');
    expect(isOpen()).toBe(false);
    expect(document.activeElement).toBe(trigger);
    expect(press('Escape').defaultPrevented).toBe(false);
  });

  it('leaves Escape to a part inside that used it, and to an input method', () => {
    const { root, trigger, panel, isOpen } = setup();
    stop = bindPopover(root);
    trigger.click();
    press('Escape', { isComposing: true });
    expect(isOpen()).toBe(true);
    panel.addEventListener('keydown', (event) => event.preventDefault(), { once: true });
    press('Escape');
    expect(isOpen()).toBe(true);
  });

  it('leaves Escape to the page after its part is gone', () => {
    const { root, trigger } = setup();
    stop = bindPopover(root);
    trigger.click();
    root.remove();
    expect(press('Escape').defaultPrevented).toBe(false);
  });

  it('closes on a press outside, and not on a press inside or on its button', () => {
    const { root, trigger, isOpen } = setup();
    stop = bindPopover(root);
    trigger.click();
    pressOn(document.querySelector('#save'));
    pressOn(trigger);
    expect(isOpen()).toBe(true);
    pressOn(document.querySelector('#after'));
    expect(isOpen()).toBe(false);
  });

  it('stays open while the focus moves inside, and closes when it goes to the page', () => {
    const { root, trigger, isOpen } = setup();
    stop = bindPopover(root);
    trigger.click();
    (document.querySelector('#save') as HTMLElement).focus();
    trigger.focus();
    expect(isOpen()).toBe(true);
    const after = document.querySelector('#after') as HTMLElement;
    (document.querySelector('#save') as HTMLElement).focus();
    root.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: after }));
    expect(isOpen()).toBe(false);
    expect(document.activeElement).not.toBe(trigger);
  });

  it('closes from the code of the page, and does nothing when it is closed', () => {
    const { root, trigger, isOpen } = setup();
    stop = bindPopover(root);
    closePopover(root);
    expect(document.activeElement).not.toBe(trigger);
    trigger.click();
    closePopover(root);
    expect(isOpen()).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });

  it('follows the button when the page scrolls, and stays when the panel scrolls', () => {
    const { root, trigger, panel } = setup();
    stop = bindPopover(root);
    vi.spyOn(document.documentElement, 'offsetWidth', 'get').mockReturnValue(390);
    trigger.click();
    trigger.getBoundingClientRect = () => new DOMRect(40, 60, 80, 34);
    panel.dispatchEvent(new Event('scroll'));
    expect(panel.style.left).toBe('0px');
    document.dispatchEvent(new Event('scroll'));
    expect(panel.style.left).toBe('40px');
    expect(panel.dataset.side).toBeDefined();
  });

  it('a held Enter does not close it again and does not send its form', () => {
    const { root, trigger } = setup();
    stop = bindPopover(root);
    trigger.focus();
    expect(press('Enter', { repeat: true }).defaultPrevented).toBe(true);
    trigger.click();
    expect(document.activeElement?.id).toBe('name');
    expect(press('Enter', { repeat: true }).defaultPrevented).toBe(true);
    document.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter' }));
    expect(press('Enter').defaultPrevented).toBe(false);
  });

  it('gives its keys for the documents', () => {
    expect(keyboard.map(({ key }) => key)).toContain('Escape');
  });
});
