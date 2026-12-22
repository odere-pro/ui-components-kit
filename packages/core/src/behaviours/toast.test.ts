import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bindToast, bindToasts, closeToast, showToast } from './toast.ts';

const setup = (message = '', action = '') => {
  document.body.innerHTML = `<button id="before">Before</button><div data-ui-toast style="position: fixed; bottom: 21px"><div role="status">${message}</div><div><button data-value="action" hidden><span data-ui-toast-label>${action}</span></button><button data-value="dismiss" hidden>Close</button></div></div>`;
  const root = document.querySelector('[data-ui-toast]') as HTMLElement;
  Object.defineProperty(root, 'offsetHeight', { value: 52, configurable: true });
  const button = (value: string) =>
    root.querySelector(`[data-value="${value}"]`) as HTMLButtonElement;
  return {
    root,
    status: root.querySelector('[role="status"]') as HTMLElement,
    action: button('action'),
    close: button('dismiss'),
    before: document.querySelector('#before') as HTMLButtonElement,
  };
};

const frames: FrameRequestCallback[] = [];
const nextFrame = () => frames.splice(0).forEach((run) => run(0));

describe('K-4 toast', () => {
  let stop = () => undefined as void;
  beforeEach(() => {
    stop = () => undefined;
    frames.length = 0;
    vi.stubGlobal('requestAnimationFrame', (run: FrameRequestCallback) => frames.push(run));
  });
  afterEach(() => {
    stop();
    vi.unstubAllGlobals();
    document.body.replaceChildren();
  });

  it('shows a message and its action, and the region reads the message in the next frame', () => {
    const { root, status, action, close, before } = setup();
    stop = bindToasts(document);
    before.focus();
    showToast(root, { message: 'Run stopped', actionLabel: 'Undo' });
    expect(status.textContent).toBe('');
    nextFrame();
    expect(status.textContent).toBe('Run stopped');
    expect(root.dataset.open).toBe('');
    expect(action.textContent).toBe('Undo');
    expect([action.hidden, close.hidden]).toEqual([false, false]);
    expect(document.activeElement).toBe(before);
  });

  it('replaces the message, also with the same text, and hides an action that is gone', () => {
    const { root, status, action } = setup();
    stop = bindToast(root);
    showToast(root, { message: 'Run stopped', actionLabel: 'Undo' });
    showToast(root, { message: 'Link copied' });
    nextFrame();
    expect(status.textContent).toBe('Link copied');
    expect(action.hidden).toBe(true);
    showToast(root, { message: 'Link copied' });
    expect(status.textContent).toBe('');
    nextFrame();
    expect(status.textContent).toBe('Link copied');
  });

  it('refuses an empty message', () => {
    const { root } = setup();
    showToast(root, { message: ' ' });
    expect(root.dataset.open).toBeUndefined();
  });

  it('announces a message that the page has at the start', () => {
    const { root, status, action } = setup('Run stopped', 'Undo');
    stop = bindToast(root);
    nextFrame();
    expect(status.textContent).toBe('Run stopped');
    expect(action.hidden).toBe(false);
  });

  it('announces a message with no action that the page has at the start', () => {
    const { root, action, close } = setup('Link copied');
    stop = bindToast(root);
    expect([action.hidden, close.hidden]).toEqual([true, false]);
  });

  it.each([
    ['action', 'action'],
    ['dismiss', 'close'],
  ] as const)('sends %s after it closes, with the focus back where it was', (type, part) => {
    const parts = setup();
    stop = bindToast(parts.root);
    parts.before.focus();
    showToast(parts.root, { message: 'Run stopped', actionLabel: 'Undo' });
    const seen: unknown[] = [];
    parts.root.addEventListener(type, () =>
      seen.push(parts.root.dataset.open, document.activeElement === parts.before),
    );
    parts[part].dispatchEvent(
      new FocusEvent('focusin', { bubbles: true, relatedTarget: parts.before }),
    );
    parts[part].focus();
    parts[part].click();
    expect(seen).toEqual([undefined, true]);
    nextFrame();
    expect(parts.status.textContent).toBe('');
  });

  it('leaves the focus when it was not in the toast', () => {
    const { root, close, before } = setup();
    stop = bindToast(root);
    showToast(root, { message: 'Run stopped' });
    before.focus();
    close.click();
    expect(document.activeElement).toBe(before);
  });

  it('shows the message that the page sends from the action', () => {
    const { root, status, action } = setup();
    stop = bindToast(root);
    root.addEventListener('action', () => showToast(root, { message: 'Run started again' }));
    showToast(root, { message: 'Run stopped', actionLabel: 'Undo' });
    action.click();
    nextFrame();
    expect(status.textContent).toBe('Run started again');
  });

  it('keeps a held Enter from the control that gets the focus back', () => {
    const { root, action, before } = setup();
    stop = bindToast(root);
    before.focus();
    showToast(root, { message: 'Run stopped', actionLabel: 'Undo' });
    action.focus();
    action.click();
    expect(document.activeElement).toBe(before);
    const held = { key: 'Enter', bubbles: true, cancelable: true };
    const repeat = new KeyboardEvent('keydown', { ...held, repeat: true });
    before.dispatchEvent(repeat);
    expect(repeat.defaultPrevented).toBe(true);
    before.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter', bubbles: true }));
    const next = new KeyboardEvent('keydown', { ...held, repeat: true });
    before.dispatchEvent(next);
    expect(next.defaultPrevented).toBe(false);
  });

  it('keeps the focus when the action goes away or the page closes the toast', () => {
    const { root, action, close, before } = setup();
    stop = bindToast(root);
    before.focus();
    showToast(root, { message: 'Run stopped', actionLabel: 'Undo' });
    action.focus();
    showToast(root, { message: 'Link copied' });
    expect(document.activeElement).toBe(close);
    closeToast(root);
    expect(document.activeElement).toBe(before);
  });

  it('scrolls the control that has the focus out from behind the card', () => {
    const { root, before } = setup();
    stop = bindToast(root);
    const card = new DOMRect(21, 500, 300, 52);
    root.getBoundingClientRect = () => card;
    before.scrollIntoView = vi.fn();
    before.focus();
    for (const [box, times] of [
      [new DOMRect(21, 100, 80, 34), 0],
      [new DOMRect(400, 510, 80, 34), 0],
      [new DOMRect(21, 490, 80, 34), 1],
    ] as const) {
      before.getBoundingClientRect = () => box;
      showToast(root, { message: 'Run stopped' });
      expect(before.scrollIntoView).toHaveBeenCalledTimes(times);
    }
  });

  it('keeps free space at the end of the page while it shows, and gives it back', () => {
    const { root } = setup();
    document.body.style.paddingBottom = '8px';
    stop = bindToast(root);
    showToast(root, { message: 'Run stopped' });
    window.dispatchEvent(new Event('resize'));
    expect(document.documentElement.style.scrollPaddingBottom).toBe('94px');
    expect(document.body.style.paddingBottom).toBe('102px');
    closeToast(root);
    expect(document.documentElement.style.scrollPaddingBottom).toBe('');
    expect(document.body.style.paddingBottom).toBe('8px');
    window.dispatchEvent(new Event('resize'));
    expect(document.body.style.paddingBottom).toBe('8px');
    document.body.style.paddingBottom = '';
  });

  it('gives the space back while the page prints, because no toast prints', () => {
    const { root } = setup();
    stop = bindToast(root);
    window.dispatchEvent(new Event('afterprint'));
    expect(document.body.style.paddingBottom).toBe('');
    showToast(root, { message: 'Run stopped' });
    const kept = document.body.style.paddingBottom;
    expect(kept).not.toBe('');
    window.dispatchEvent(new Event('beforeprint'));
    expect(document.body.style.paddingBottom).toBe('');
    expect(document.documentElement.style.scrollPaddingBottom).toBe('');
    window.dispatchEvent(new Event('afterprint'));
    expect(document.body.style.paddingBottom).toBe(kept);
  });

  it('keeps no space when the page puts the toast in the flow', () => {
    const { root } = setup();
    root.style.position = 'static';
    showToast(root, { message: 'Run stopped' });
    expect(document.body.style.paddingBottom).toBe('');
  });

  it('does nothing when a part is missing', () => {
    const { root, close } = setup();
    close.remove();
    stop = bindToast(root);
    showToast(root, { message: 'Run stopped' });
    closeToast(root);
    expect(root.dataset.uiBound).toBeUndefined();
    expect(root.dataset.open).toBeUndefined();
  });
});
