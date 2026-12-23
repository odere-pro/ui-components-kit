import { afterEach, describe, expect, it, vi } from 'vitest';
import { bindTooltip, bindTooltips, keyboard } from './tooltip.ts';

const tooltip = (id: string, attributes = '') =>
  `<span data-ui-tooltip><button ${attributes}>Copy</button><span role="tooltip" id="${id}" popover="manual">Copies the link</span></span>`;

const setup = (html = tooltip('hint')) => {
  document.body.innerHTML = html;
  const roots = [...document.querySelectorAll<HTMLElement>('[data-ui-tooltip]')];
  const parts = roots.map((root) => {
    const hint = root.querySelector('[role="tooltip"]') as HTMLElement;
    let open = false;
    hint.showPopover = () => void (open = true);
    hint.hidePopover = () => void (open = false);
    const control = root.querySelector('button') as HTMLButtonElement;
    return { root, hint, control, isOpen: () => open };
  });
  return parts as [(typeof parts)[0], ...typeof parts];
};

const point = (target: HTMLElement, type: string, pointerType = 'mouse') =>
  target.dispatchEvent(new PointerEvent(type, { pointerType }));

const escape = (options: KeyboardEventInit = {}) => {
  const event = new KeyboardEvent('keydown', {
    key: 'Escape',
    bubbles: true,
    cancelable: true,
    ...options,
  });
  document.body.dispatchEvent(event);
  return event;
};

const focusBy = (control: HTMLElement, how: 'keyboard' | 'mouse') => {
  vi.spyOn(control, 'matches').mockImplementation(() => how === 'keyboard');
  control.focus();
};

describe('WCAG 1.4.13 Tooltip: a hint on hover and on focus', () => {
  let stop = () => undefined as void;
  afterEach(() => {
    stop();
    stop = () => undefined;
    vi.restoreAllMocks();
    document.body.replaceChildren();
  });

  it('describes the control while it is bound, and keeps an id of the page', () => {
    const [{ control }] = setup(tooltip('hint', 'aria-describedby="help"'));
    const end = bindTooltips(document);
    expect(control.getAttribute('aria-describedby')).toBe('help hint');
    end();
    expect(control.getAttribute('aria-describedby')).toBe('help');
    const [plain] = setup();
    bindTooltip(plain.root)();
    expect(plain.control.hasAttribute('aria-describedby')).toBe(false);
  });

  it('leaves Escape to the page after its part is gone', () => {
    const [{ root, control }] = setup();
    stop = bindTooltip(root);
    focusBy(control, 'keyboard');
    root.remove();
    expect(escape().defaultPrevented).toBe(false);
  });

  it('binds nothing with no control', () => {
    const [{ root, control }] = setup();
    control.remove();
    stop = bindTooltip(root);
    expect(root.dataset.uiBound).toBeUndefined();
  });

  it('shows while the pointer is over the control or the hint', () => {
    const [{ root, isOpen }] = setup();
    stop = bindTooltip(root);
    point(root, 'pointerenter');
    expect(isOpen()).toBe(true);
    point(root, 'pointerleave');
    expect(isOpen()).toBe(false);
  });

  it('does not show on a touch', () => {
    const [{ root, isOpen }] = setup();
    stop = bindTooltip(root);
    point(root, 'pointerenter', 'touch');
    expect(isOpen()).toBe(false);
  });

  it('shows on keyboard focus and closes when the focus leaves', () => {
    const [{ root, control, isOpen }] = setup();
    stop = bindTooltip(root);
    focusBy(control, 'keyboard');
    expect(isOpen()).toBe(true);
    control.blur();
    expect(isOpen()).toBe(false);
  });

  it('does not show on the focus of a click', () => {
    const [{ root, control, isOpen }] = setup();
    stop = bindTooltip(root);
    focusBy(control, 'mouse');
    expect(isOpen()).toBe(false);
  });

  it('stays until the pointer and the focus are both gone', () => {
    const [{ root, control, isOpen }] = setup();
    stop = bindTooltip(root);
    focusBy(control, 'keyboard');
    point(root, 'pointerenter');
    point(root, 'pointerleave');
    expect(isOpen()).toBe(true);
    point(root, 'pointerenter');
    control.blur();
    expect(isOpen()).toBe(true);
    point(root, 'pointerleave');
    expect(isOpen()).toBe(false);
  });

  it('closes on Escape, keeps the key from the part around it, and shows on the next hover', () => {
    const [{ root, isOpen }] = setup();
    stop = bindTooltip(root);
    const outer = vi.fn();
    document.addEventListener('keydown', outer);
    point(root, 'pointerenter');
    expect(escape({ isComposing: true }).defaultPrevented).toBe(false);
    expect(isOpen()).toBe(true);
    outer.mockClear();
    expect(escape().defaultPrevented).toBe(true);
    expect(isOpen()).toBe(false);
    expect(outer).not.toHaveBeenCalled();
    expect(escape().defaultPrevented).toBe(false);
    expect(outer).toHaveBeenCalledOnce();
    point(root, 'pointerleave');
    point(root, 'pointerenter');
    expect(isOpen()).toBe(true);
    document.removeEventListener('keydown', outer);
  });

  it('shows one hint at a time', () => {
    const [first, second] = setup(tooltip('one') + tooltip('two'));
    if (!second) throw new Error('no second tooltip');
    stop = bindTooltips(document);
    focusBy(first.control, 'keyboard');
    point(second.root, 'pointerenter');
    expect([first.isOpen(), second.isOpen()]).toEqual([false, true]);
  });

  it('closes the hint when it stops', () => {
    const [{ root, isOpen }] = setup();
    const end = bindTooltip(root);
    point(root, 'pointerenter');
    end();
    expect(isOpen()).toBe(false);
  });

  it('gives its keys for the documents', () => {
    expect(keyboard.map(({ key }) => key)).toEqual(['Tab', 'Escape']);
  });
});
