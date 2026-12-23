import { afterEach, describe, expect, it, vi } from 'vitest';
import { openDialog } from './dialog.ts';
import { bindMultiSelect, bindMultiSelects, keyboard } from './multi-select.ts';
import { bindPopover } from './popover.ts';

const part = (
  required = '',
) => `<div data-ui-multi-select data-ui-none="No store" data-ui-count="{count} stores"${required}>
  <label data-part="label" for="trigger">Stores</label>
  <button type="button" id="trigger" data-part="control" popovertarget="panel"><span data-part="summary"></span></button>
  <div id="panel" data-part="panel" role="group" popover="auto">
    <label><input type="checkbox" name="store" value="n" checked /><span>North</span></label>
    <label><input type="checkbox" name="store" value="s" /><span>South</span></label>
  </div></div>`;

const setup = (html = `<form>${part()}</form><button id="after">After</button>`) => {
  document.body.innerHTML = html;
  const root = document.querySelector('[data-ui-multi-select]') as HTMLElement;
  const panel = root.querySelector('#panel') as HTMLElement;
  panel.showPopover = vi.fn();
  panel.hidePopover = vi.fn();
  const trigger = root.querySelector('button') as HTMLButtonElement;
  const [north, south] = [...panel.querySelectorAll('input')] as [
    HTMLInputElement,
    HTMLInputElement,
  ];
  return {
    root,
    panel,
    trigger,
    north,
    south,
    isOpen: () => trigger.getAttribute('aria-expanded') === 'true',
    summary: () => trigger.textContent?.trim(),
  };
};

const press = (key: string) => {
  const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
  document.activeElement?.dispatchEvent(event);
  return event;
};

const frame = () => new Promise((done) => requestAnimationFrame(done));

let stop = () => undefined as void;
afterEach(() => {
  stop();
  stop = () => undefined;
  vi.restoreAllMocks();
  document.body.replaceChildren();
});

describe('MultiSelect: a panel of check boxes with a summary', () => {
  it('takes the place of the native button of the panel, and gives it back', () => {
    const { root, trigger, panel } = setup();
    expect(trigger.hasAttribute('aria-expanded')).toBe(false);
    const end = bindMultiSelect(root);
    expect(panel.getAttribute('popover')).toBe('manual');
    expect(trigger.hasAttribute('popovertarget')).toBe(false);
    end();
    expect(panel.getAttribute('popover')).toBe('auto');
    expect(trigger.getAttribute('popovertarget')).toBe('panel');
    expect(trigger.hasAttribute('aria-expanded')).toBe(false);
  });

  it('binds nothing with no panel', () => {
    const { root, panel } = setup();
    panel.remove();
    stop = bindMultiSelects(document);
    expect(root.dataset.uiBound).toBeUndefined();
  });

  it('writes the choice when a box changes, and after a reset of the form', async () => {
    const { root, north, south, summary, trigger } = setup();
    stop = bindMultiSelect(root);
    expect(summary()).toBe('North');
    south.click();
    expect(summary()).toBe('2 stores');
    north.click();
    south.click();
    expect(summary()).toBe('No store');
    trigger.form?.reset();
    await frame();
    expect(summary()).toBe('North');
  });

  it('opens on the first box, and Escape gives the focus back', () => {
    const { root, trigger, north, isOpen } = setup();
    stop = bindMultiSelect(root);
    trigger.click();
    expect(isOpen()).toBe(true);
    expect(document.activeElement).toBe(north);
    expect(press('Escape').defaultPrevented).toBe(true);
    expect(isOpen()).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });

  it('opens when the browser refuses an empty choice, and then permits 1 choice', async () => {
    const { root, north, isOpen } = setup(part(' data-ui-required="Choose 1."'));
    stop = bindMultiSelect(root);
    expect(north.validationMessage).toBe('');
    north.click();
    expect(north.validationMessage).toBe('Choose 1.');
    north.dispatchEvent(new Event('invalid'));
    expect(isOpen()).toBe(true);
    north.focus();
    await frame();
    expect(isOpen()).toBe(true);
    north.click();
    expect(north.validationMessage).toBe('');
  });

  it('closes again when the browser gives no box the focus, as after checkValidity', async () => {
    const { root, trigger, north, isOpen } = setup(part(' data-ui-required="Choose 1."'));
    stop = bindMultiSelect(root);
    north.click();
    trigger.focus();
    north.dispatchEvent(new Event('invalid'));
    expect(document.activeElement).toBe(trigger);
    await frame();
    expect(isOpen()).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });

  it('leaves the message to the browser when the page gives none', () => {
    const { root, north } = setup(part(' data-ui-required=""'));
    stop = bindMultiSelect(root);
    expect(north.required).toBe(false);
    north.click();
    expect(north.required).toBe(true);
    expect(north.checkValidity()).toBe(false);
    north.click();
    expect(north.required).toBe(false);
  });

  it('a press on the label moves the focus to the button and does not open the panel', () => {
    const { root, trigger, isOpen } = setup();
    stop = bindMultiSelect(root);
    root.querySelector('label')?.click();
    expect(isOpen()).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });

  it('gives its keys for the documents', () => {
    expect(keyboard.map(({ key }) => key)).toContain('Escape');
  });
});

describe('a MultiSelect in a Popover or a Dialog', () => {
  it('closes first on Escape, and the Popover around it next', () => {
    const { root, trigger, isOpen } = setup(
      `<div data-ui-popover><button hidden>Filter</button><div data-part="panel" popover="manual" tabindex="-1">${part()}</div></div>`,
    );
    const popover = document.querySelector('[data-ui-popover]') as HTMLElement;
    const outer = popover.querySelector(':scope > [data-part="panel"]') as HTMLElement;
    outer.showPopover = vi.fn();
    outer.hidePopover = vi.fn();
    const ends = [bindPopover(popover), bindMultiSelect(root)];
    stop = () => ends.forEach((end) => end());
    popover.querySelector('button')?.click();
    expect(document.activeElement).toBe(trigger);
    trigger.click();
    press('Escape');
    expect(isOpen()).toBe(false);
    expect(outer.hidePopover).not.toHaveBeenCalled();
    press('Escape');
    expect(outer.hidePopover).toHaveBeenCalledOnce();
  });

  it('a Dialog puts its first focus on the button, not on a box that does not show', () => {
    const { trigger } = setup(`<dialog>${part()}<input name="note" /></dialog>`);
    const dialog = document.querySelector('dialog') as HTMLDialogElement;
    openDialog(dialog);
    expect(document.activeElement).toBe(trigger);
    dialog.close();
  });
});
