import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bindDialog, bindDialogs, closeDialog, openDialog, setOpen } from './dialog.ts';

const body = (content = '') =>
  `<h2>Delete the branch?</h2>${content}<div data-part="actions"><button type="button" data-value="dismiss">Cancel</button><button type="button" data-value="confirm">Delete</button></div>`;

const setup = (content = '', attributes = '') => {
  document.body.innerHTML = `<button data-ui-dialog-open="ask" hidden>Open</button><dialog id="ask" data-ui-dialog ${attributes}>${body(content)}</dialog>`;
  const root = document.querySelector('dialog') as HTMLDialogElement;
  const button = (value: string) =>
    root.querySelector(`[data-value="${value}"]`) as HTMLButtonElement;
  return {
    root,
    opener: document.querySelector('[data-ui-dialog-open]') as HTMLButtonElement,
    main: button('confirm'),
    cancel: button('dismiss'),
  };
};

const heard = (root: HTMLElement) => {
  const events: string[] = [];
  for (const type of ['confirm', 'dismiss'])
    document.body.addEventListener(type, (event) => {
      if (event.target === root) events.push(type);
    });
  return events;
};

const press = (target: HTMLElement, key: string, repeat = false) => {
  const event = new KeyboardEvent('keydown', { key, repeat, bubbles: true, cancelable: true });
  target.dispatchEvent(event);
  return event;
};

describe('K-8 dialog', () => {
  let stop = () => undefined as void;
  beforeEach(() => {
    stop = () => undefined;
  });
  afterEach(() => {
    stop();
    vi.restoreAllMocks();
    document.body.replaceChildren();
  });

  it('shows its control when it binds, and hides it again when it stops', () => {
    const { root, opener } = setup();
    const end = bindDialog(root);
    expect(opener.hidden).toBe(false);
    end();
    expect(opener.hidden).toBe(true);
  });

  it('binds nothing when no button closes it', () => {
    const { root, cancel, opener } = setup();
    cancel.remove();
    stop = bindDialog(root);
    expect(root.dataset.uiBound).toBeUndefined();
    expect(opener.hidden).toBe(true);
  });

  it('Q-8 with only a close button, Enter sends nothing and the button sends dismiss', () => {
    const { root, main, cancel, opener } = setup('<input>');
    main.remove();
    root.prepend(cancel);
    const events = heard(root);
    stop = bindDialog(root);
    opener.click();
    const field = root.querySelector('input') as HTMLInputElement;
    expect(press(field, 'Enter').defaultPrevented).toBe(false);
    expect([root.open, events]).toEqual([true, []]);
    cancel.click();
    expect([root.open, events]).toEqual([false, ['dismiss']]);
  });

  it('Q-8 puts the first focus on the close button when there is no field', () => {
    const { root, main, cancel, opener } = setup();
    main.remove();
    stop = bindDialog(root);
    opener.click();
    expect(document.activeElement).toBe(cancel);
  });

  it('Q-9 opens at the start with data-ui-open, and setOpen closes it with no event', () => {
    const { root } = setup('', 'data-ui-open');
    const events = heard(root);
    stop = bindDialog(root);
    expect(root.open).toBe(true);
    setOpen(root, false);
    expect([root.open, events]).toEqual([false, []]);
    setOpen(root, true);
    expect(root.open).toBe(true);
  });

  it('opens as a modal with the focus on the main button', () => {
    const { root, opener, main } = setup();
    stop = bindDialogs(document);
    const modal = vi.spyOn(root, 'showModal');
    opener.click();
    expect(modal).toHaveBeenCalledOnce();
    expect(document.activeElement).toBe(main);
  });

  it('puts the first focus on the cancel button when the user cannot undo the action', () => {
    const { root, opener, cancel } = setup('<input>', 'data-destructive');
    stop = bindDialog(root);
    opener.click();
    expect(document.activeElement).toBe(cancel);
  });

  it('puts the first focus on the first field that the user can fill', () => {
    const { root, opener } = setup('<input type="hidden"><input disabled><input id="name">');
    stop = bindDialog(root);
    opener.click();
    expect(document.activeElement?.id).toBe('name');
  });

  it.each([
    ['confirm', 'main'],
    ['dismiss', 'cancel'],
  ] as const)('sends %s one time, closes and gives the focus back', (type, part) => {
    const parts = setup();
    const events = heard(parts.root);
    stop = bindDialog(parts.root);
    parts.opener.click();
    parts[part].click();
    expect(events).toEqual([type]);
    expect(parts.root.open).toBe(false);
    expect(document.activeElement).toBe(parts.opener);
  });

  it('stays open when the page stops confirm, and the page can close it', () => {
    const { root, opener, main } = setup();
    stop = bindDialog(root);
    root.addEventListener('confirm', (event) => event.preventDefault());
    opener.click();
    main.click();
    expect(root.open).toBe(true);
    closeDialog(root);
    expect(root.open).toBe(false);
    expect(document.activeElement).toBe(opener);
    closeDialog(root);
  });

  it('sends dismiss and closes on the cancel event of the browser, and not on that of a file field', () => {
    const { root, opener } = setup('<input type="file">');
    const events = heard(root);
    stop = bindDialog(root);
    opener.click();
    const file = root.querySelector('input') as HTMLInputElement;
    file.dispatchEvent(new Event('cancel', { bubbles: true, cancelable: true }));
    expect(root.open).toBe(true);
    const escape = new Event('cancel', { cancelable: true });
    root.dispatchEvent(escape);
    expect(escape.defaultPrevented).toBe(true);
    expect(events).toEqual(['dismiss']);
    expect(root.open).toBe(false);
  });

  it('sends confirm on Enter in a one-line field only', () => {
    const { root, opener } = setup('<input id="name"><input type="checkbox"><textarea></textarea>');
    const events = heard(root);
    stop = bindDialog(root);
    opener.click();
    press(root.querySelector('textarea') as HTMLElement, 'Enter');
    press(root.querySelector('[type="checkbox"]') as HTMLElement, 'Enter');
    press(root.querySelector('#name') as HTMLElement, 'a');
    press(root.querySelector('#name') as HTMLElement, 'Enter', true);
    expect(events).toEqual([]);
    press(root.querySelector('#name') as HTMLElement, 'Enter');
    expect(events).toEqual(['confirm']);
  });

  it('leaves Enter in a field of a Popover inside it to the Popover', () => {
    const { root } = setup('<div popover="manual"><input></div>');
    const events = heard(root);
    stop = bindDialog(root);
    openDialog(root);
    const field = root.querySelector('input') as HTMLElement;
    expect(press(field, 'Enter').defaultPrevented).toBe(false);
    expect(events).toEqual([]);
    expect(root.open).toBe(true);
  });

  it('sends confirm on Enter when the Dialog itself is inside a popover', () => {
    const { root } = setup('<input>');
    const around = document.createElement('div');
    around.setAttribute('popover', 'manual');
    root.replaceWith(around);
    around.append(root);
    const events = heard(root);
    stop = bindDialog(root);
    openDialog(root);
    press(root.querySelector('input') as HTMLElement, 'Enter');
    expect(events).toEqual(['confirm']);
  });

  it('stops a held Enter on a button', () => {
    const { root, main } = setup();
    stop = bindDialog(root);
    openDialog(root);
    expect(press(main, 'Enter', true).defaultPrevented).toBe(true);
    expect(press(main, 'Enter').defaultPrevented).toBe(false);
  });

  it('never opens a second dialog over the first one', () => {
    const { root } = setup();
    document.body.insertAdjacentHTML('beforeend', `<dialog id="two">${body()}</dialog>`);
    const second = document.querySelector('#two') as HTMLDialogElement;
    stop = bindDialog(root);
    openDialog(root);
    openDialog(second);
    expect(second.open).toBe(false);
  });

  it('sends dismiss and gives the focus back when the browser closes it with no cancel event', () => {
    const { root, opener } = setup();
    stop = bindDialogs(document);
    const events = heard(root);
    opener.click();
    root.close();
    if (events.length === 0) root.dispatchEvent(new Event('close'));
    root.dispatchEvent(new Event('close'));
    expect(events).toEqual(['dismiss']);
    expect(document.activeElement).toBe(opener);
  });

  it('keeps a held Enter from the control that gets the focus back', () => {
    const { root, opener, cancel } = setup();
    stop = bindDialogs(document);
    opener.click();
    cancel.click();
    expect(root.open).toBe(false);
    expect(press(opener, 'Enter', true).defaultPrevented).toBe(true);
    expect(press(opener, 'Enter').defaultPrevented).toBe(false);
    expect(press(opener, 'Enter', true).defaultPrevented).toBe(false);
  });

  it('closes when it stops', () => {
    const { root } = setup();
    const end = bindDialog(root);
    openDialog(root);
    end();
    expect(root.open).toBe(false);
  });
});
