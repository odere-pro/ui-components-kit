import { afterEach, describe, expect, it, vi } from 'vitest';
import { bindLargeFigure, bindLargeFigures } from './large-figure.ts';

const setup = (content = '<svg><title id="steps">The 3 steps</title></svg>') => {
  document.body.innerHTML = `<figure data-ui-figure><div data-part="place">${content}</div><figcaption>Figure 3</figcaption><button data-part="open" hidden>Open large</button><dialog data-part="window"><button data-value="dismiss">Close</button><div data-part="view"></div></dialog></figure>`;
  const root = document.querySelector('figure') as HTMLElement;
  const element = <T extends HTMLElement>(selector: string) => root.querySelector(selector) as T;
  const layer = element<HTMLDialogElement>('dialog');
  layer.getBoundingClientRect = () => new DOMRect(13, 13, 974, 974);
  return {
    root,
    layer,
    trigger: element<HTMLButtonElement>('[data-part="open"]'),
    dismiss: element<HTMLButtonElement>('[data-value="dismiss"]'),
    place: element('[data-part="place"]'),
    view: element('[data-part="view"]'),
  };
};

const press = (layer: HTMLElement, x: number, y: number) => {
  const at = { bubbles: true, clientX: x, clientY: y };
  layer.dispatchEvent(new PointerEvent('pointerdown', at));
  layer.dispatchEvent(new MouseEvent('click', at));
};

let stop = () => undefined as void;

afterEach(() => {
  stop();
  stop = () => undefined;
  vi.restoreAllMocks();
  document.body.replaceChildren();
});

describe('Q-9 the drawing of a Figure opens in a window', () => {
  it('shows its button when it binds, and hides it again when it stops', () => {
    const { root, trigger } = setup();
    const end = bindLargeFigure(root);
    expect(trigger.hidden).toBe(false);
    end();
    expect(trigger.hidden).toBe(true);
  });

  it('binds nothing in a Figure with no window', () => {
    const { root, layer, trigger } = setup();
    layer.remove();
    stop = bindLargeFigure(root);
    expect(root.dataset.uiBound).toBeUndefined();
    expect(trigger.hidden).toBe(true);
  });

  it('moves the same drawing to the window and back, so each id is in the page 1 time', () => {
    const { root, layer, trigger, dismiss, place, view } = setup();
    const drawing = place.firstElementChild;
    stop = bindLargeFigures(document);
    trigger.click();
    expect(layer.open).toBe(true);
    expect(view.firstElementChild).toBe(drawing);
    expect(root.querySelectorAll('#steps')).toHaveLength(1);
    dismiss.click();
    expect(layer.open).toBe(false);
    expect(place.firstElementChild).toBe(drawing);
    expect(view.childNodes).toHaveLength(0);
    expect(root.querySelectorAll('#steps')).toHaveLength(1);
  });

  it('keeps the height of the drawing in the page while the window is open', () => {
    const { root, trigger, dismiss, place } = setup();
    place.getBoundingClientRect = () => new DOMRect(0, 0, 300, 180);
    stop = bindLargeFigure(root);
    trigger.click();
    expect(place.style.blockSize).toBe('180px');
    dismiss.click();
    expect(place.hasAttribute('style')).toBe(false);
  });

  it('gives the focus back to its button', () => {
    const { root, trigger, dismiss } = setup();
    stop = bindLargeFigure(root);
    trigger.click();
    dismiss.focus();
    dismiss.click();
    expect(document.activeElement).toBe(trigger);
  });

  it('closes on Escape, which sends cancel, and puts the drawing back', () => {
    const { root, layer, trigger, place } = setup();
    stop = bindLargeFigure(root);
    trigger.click();
    const cancel = new Event('cancel', { cancelable: true });
    layer.dispatchEvent(cancel);
    expect(cancel.defaultPrevented).toBe(true);
    expect(layer.open).toBe(false);
    expect(place.childElementCount).toBe(1);
  });

  it('closes on a press next to the window, and not on its padding', () => {
    const { root, layer, trigger } = setup();
    stop = bindLargeFigure(root);
    trigger.click();
    press(layer, 20, 20);
    expect(layer.open).toBe(true);
    press(layer, 5, 500);
    expect(layer.open).toBe(false);
  });

  it('stays open when a press starts in the window and ends next to it', () => {
    const { root, layer, trigger } = setup();
    stop = bindLargeFigure(root);
    trigger.click();
    layer.dispatchEvent(new PointerEvent('pointerdown', { clientX: 500, clientY: 500 }));
    layer.dispatchEvent(new MouseEvent('click', { clientX: 5, clientY: 500 }));
    expect(layer.open).toBe(true);
  });

  it('puts the drawing back when a script closes the window', () => {
    const { root, layer, trigger, place } = setup();
    stop = bindLargeFigure(root);
    trigger.click();
    layer.close();
    layer.dispatchEvent(new Event('close'));
    expect(place.childElementCount).toBe(1);
  });

  it('closes before the page prints, so the drawing prints at its place', () => {
    const { root, layer, trigger, place } = setup();
    stop = bindLargeFigure(root);
    trigger.click();
    window.dispatchEvent(new Event('beforeprint'));
    expect(layer.open).toBe(false);
    expect(place.childNodes).toHaveLength(1);
  });

  it('does not close again while the user holds Enter on the button', () => {
    const { root, trigger, dismiss } = setup();
    stop = bindLargeFigure(root);
    trigger.click();
    const held = new KeyboardEvent('keydown', { key: 'Enter', repeat: true, cancelable: true });
    dismiss.dispatchEvent(held);
    expect(held.defaultPrevented).toBe(true);
  });

  it('closes the window and puts the drawing back when it stops', () => {
    const { root, layer, trigger, place } = setup();
    const end = bindLargeFigure(root);
    trigger.click();
    end();
    expect(layer.open).toBe(false);
    expect(place.childElementCount).toBe(1);
  });

  it('asks the library to draw, and moves nothing itself', () => {
    const { root, trigger, dismiss, place } = setup();
    const draw = vi.fn();
    stop = bindLargeFigure(root, draw);
    trigger.click();
    expect(draw).toHaveBeenLastCalledWith(true);
    expect(place.childElementCount).toBe(1);
    dismiss.click();
    expect(draw).toHaveBeenLastCalledWith(false);
    expect(draw).toHaveBeenCalledTimes(2);
  });
});
