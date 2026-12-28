import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { repoFile } from '../test/repo-file.ts';
import {
  bindFrame,
  bindFrames,
  restoreSides,
  sideStart,
  type Side,
  type SideEnv,
} from './side-columns.ts';

type Tokens = {
  primitive: { ratio: Record<string, { $value: number }> };
  semantic: { side: Record<Side, { $value: string }> };
};

const LEAST = 178;
const RANGE = 199;
const page = document.documentElement;
const stops: (() => void)[] = [];

const share = (side: Side): string => page.style.getPropertyValue(`--ui-side-now-${side}`);

const fakeEnv = (saved: Record<string, string> = {}): SideEnv & { saved: typeof saved } => ({
  root: page,
  saved,
  storage: {
    getItem: (key) => saved[key] ?? null,
    setItem: (key, value) => void (saved[key] = value),
  },
});

const sideHtml = (side: Side) => `
  <div data-part="${side}-toggle" hidden><button aria-expanded="true">${side}</button></div>
  <aside data-slot="${side}"></aside>
  <div role="separator" tabindex="0" data-part="${side}-handle" aria-valuenow="0" hidden></div>`;

const addFrame = (sides: readonly Side[] = ['left', 'right']) => {
  const root = document.createElement('div');
  root.dataset.uiSideControls = '';
  root.innerHTML = sides.map(sideHtml).join('');
  document.body.append(root);
  const part = <T extends HTMLElement>(selector: string) => root.querySelector(selector) as T;
  for (const side of sides)
    part(`aside[data-slot="${side}"]`).getBoundingClientRect = () =>
      ({ width: LEAST + RANGE * Number(share(side)) }) as DOMRect;
  return {
    root,
    box: (side: Side) => part(`[data-part="${side}-toggle"]`),
    toggle: (side: Side) => part<HTMLButtonElement>(`[data-part="${side}-toggle"] > button`),
    handle: (side: Side) => part(`[data-part="${side}-handle"]`),
    now: (side: Side) => part(`[data-part="${side}-handle"]`).getAttribute('aria-valuenow'),
  };
};

const bound = (env: SideEnv = fakeEnv(), sides?: readonly Side[]) => {
  const frame = addFrame(sides);
  stops.push(bindFrame(frame.root, env));
  return frame;
};

const press = (handle: HTMLElement, key: string, init: KeyboardEventInit = {}) => {
  const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...init });
  handle.dispatchEvent(event);
  return event;
};

const point = (handle: HTMLElement, type: string, clientX: number, button = 0) =>
  handle.dispatchEvent(
    new PointerEvent(type, { clientX, button, pointerId: 1, bubbles: true, cancelable: true }),
  );

beforeEach(() => {
  page.style.setProperty('--ui-side-now-left', '0.35');
  page.style.setProperty('--ui-side-now-right', '0.1');
  HTMLElement.prototype.setPointerCapture = vi.fn();
});

afterEach(() => {
  stops.splice(0).forEach((stop) => stop());
  document.body.replaceChildren();
  page.removeAttribute('style');
  page.removeAttribute('dir');
  for (const side of ['left', 'right']) page.removeAttribute(`data-${side}-collapsed`);
  localStorage.clear();
});

describe('S-1 side-columns: the controls of the side columns', () => {
  it('shows the controls only while it is bound', () => {
    const frame = addFrame();
    const stop = bindFrame(frame.root, fakeEnv());
    for (const side of ['left', 'right'] as const) {
      expect(frame.box(side).hidden).toBe(false);
      expect(frame.handle(side).hidden).toBe(false);
    }
    stop();
    for (const side of ['left', 'right'] as const) {
      expect(frame.box(side).hidden).toBe(true);
      expect(frame.handle(side).hidden).toBe(true);
    }
    press(frame.handle('left'), 'End');
    frame.toggle('left').click();
    expect(share('left')).toBe('0.35');
    expect(page.hasAttribute('data-left-collapsed')).toBe(false);
  });

  it('binds a Frame with 1 side column, and leaves a Frame with no controls alone', () => {
    const one = bound(fakeEnv(), ['left']);
    expect(one.box('left').hidden).toBe(false);
    const none = document.createElement('div');
    document.body.append(none);
    bindFrame(none, fakeEnv());
    expect(none.dataset.uiBound).toBeUndefined();
  });

  it('starts at the widths of the tokens', () => {
    const tokens = JSON.parse(repoFile('packages/tokens/tokens.json')) as Tokens;
    const valueOf = (side: Side): number => {
      const ratio = /\{ratio\.(\d+)\}/.exec(tokens.semantic.side[side].$value)?.[1] ?? '';
      return tokens.primitive.ratio[ratio]?.$value ?? Number.NaN;
    };
    expect(sideStart).toEqual({ left: valueOf('left') * 100, right: valueOf('right') * 100 });
    const frame = bound();
    expect(frame.now('left')).toBe('35');
    expect(frame.now('right')).toBe('10');
  });
});

describe('WCAG 2.1.1 side-columns: the keyboard changes the width', () => {
  it.each([
    ['left', 'ArrowRight', '40'],
    ['left', 'ArrowLeft', '30'],
    ['right', 'ArrowLeft', '15'],
    ['right', 'ArrowRight', '5'],
    ['left', 'Home', '0'],
    ['left', 'End', '100'],
    ['right', 'End', '100'],
  ] as const)('the %s column takes %s to %s', (side, key, value) => {
    const env = fakeEnv();
    const frame = bound(env);
    expect(press(frame.handle(side), key).defaultPrevented).toBe(true);
    expect(frame.now(side)).toBe(value);
    expect(share(side)).toBe(String(Number(value) / 100));
    expect(env.saved).toEqual({ [`odere-pro-${side}-width`]: value });
  });

  it('stops at each end', () => {
    const frame = bound();
    for (let i = 0; i < 25; i += 1) press(frame.handle('left'), 'ArrowRight');
    expect(frame.now('left')).toBe('100');
    for (let i = 0; i < 25; i += 1) press(frame.handle('left'), 'ArrowLeft');
    expect(frame.now('left')).toBe('0');
  });

  it('moves the edge the way of the arrow in a page from right to left', () => {
    page.setAttribute('dir', 'rtl');
    page.style.direction = 'rtl';
    const frame = bound();
    press(frame.handle('left'), 'ArrowLeft');
    expect(frame.now('left')).toBe('40');
  });

  it('leaves other keys and the shortcuts of the browser alone', () => {
    const frame = bound();
    expect(press(frame.handle('left'), 'ArrowDown').defaultPrevented).toBe(false);
    for (const held of [{ altKey: true }, { ctrlKey: true }, { metaKey: true }])
      expect(press(frame.handle('left'), 'ArrowLeft', held).defaultPrevented).toBe(false);
    expect(frame.now('left')).toBe('35');
  });
});

describe('WCAG 2.5.7 side-columns: the pointer changes the width', () => {
  it.each([
    ['left', 199 / 2, '85'],
    ['left', -1000, '0'],
    ['right', -199 / 2, '60'],
    ['right', 1000, '0'],
  ] as const)('a drag of the %s edge by %d px gives %s', (side, moved, value) => {
    const env = fakeEnv();
    const frame = bound(env);
    point(frame.handle(side), 'pointerdown', 500);
    point(frame.handle(side), 'pointermove', 500 + moved);
    expect(frame.now(side)).toBe(value);
    expect(env.saved).toEqual({});
    point(frame.handle(side), 'pointerup', 500 + moved);
    expect(env.saved).toEqual({ [`odere-pro-${side}-width`]: value });
    point(frame.handle(side), 'pointermove', 900);
    expect(frame.now(side)).toBe(value);
  });

  it('a press with no drag goes to the next of 3 widths, and starts again after the last', () => {
    const frame = bound();
    const widths = [1, 2, 3].map(() => {
      point(frame.handle('left'), 'pointerdown', 500);
      point(frame.handle('left'), 'pointermove', 502);
      point(frame.handle('left'), 'pointerup', 502);
      return frame.now('left');
    });
    expect(widths).toEqual(['50', '100', '0']);
  });

  it('a cancelled drag gives the first width back and saves nothing', () => {
    const env = fakeEnv();
    const frame = bound(env);
    point(frame.handle('left'), 'pointerdown', 500);
    point(frame.handle('left'), 'pointermove', 600);
    point(frame.handle('left'), 'pointercancel', 600);
    expect(frame.now('left')).toBe('35');
    expect(env.saved).toEqual({});
  });

  it('takes only the first button of a mouse, and no drag of a column with no width', () => {
    const frame = bound();
    point(frame.handle('left'), 'pointerdown', 500, 2);
    point(frame.handle('left'), 'pointerup', 500, 2);
    expect(frame.handle('left').hasAttribute('data-pointer')).toBe(false);
    expect(frame.now('left')).toBe('35');
    const column = frame.root.querySelector('aside') as HTMLElement;
    column.getBoundingClientRect = () => ({ width: 0 }) as DOMRect;
    point(frame.handle('left'), 'pointerdown', 500);
    point(frame.handle('left'), 'pointermove', 600);
    expect(frame.now('left')).toBe('35');
  });

  it('stops a drag when it is no longer bound', () => {
    const frame = addFrame();
    const stop = bindFrame(frame.root, fakeEnv());
    point(frame.handle('left'), 'pointerdown', 500);
    stop();
    point(frame.handle('left'), 'pointermove', 600);
    expect(share('left')).toBe('0.35');
  });
});

describe('S-6 side-columns: an edge knows a press from a key', () => {
  it('marks the edge from the press until the next key', () => {
    const { handle } = bound();
    point(handle('left'), 'pointerdown', 500);
    expect(document.activeElement).toBe(handle('left'));
    point(handle('left'), 'pointerup', 600);
    expect(handle('left').hasAttribute('data-pointer')).toBe(true);
    expect(handle('right').hasAttribute('data-pointer')).toBe(false);
    press(handle('left'), 'ArrowRight');
    expect(handle('left').hasAttribute('data-pointer')).toBe(false);
  });

  it('removes the mark when the focus leaves, and when it is no longer bound', () => {
    const { root, handle, toggle } = addFrame();
    const stop = bindFrame(root, fakeEnv());
    for (const leave of [() => toggle('left').focus(), stop]) {
      point(handle('left'), 'pointerdown', 500);
      expect(handle('left').hasAttribute('data-pointer')).toBe(true);
      leave();
      expect(handle('left').hasAttribute('data-pointer')).toBe(false);
    }
  });
});

describe('WCAG 4.1.2 side-columns: the button collapses the column', () => {
  it('sets the state on the page, says it, and saves it', () => {
    const env = fakeEnv();
    const frame = bound(env);
    frame.toggle('right').click();
    expect(page.hasAttribute('data-right-collapsed')).toBe(true);
    expect(page.hasAttribute('data-left-collapsed')).toBe(false);
    expect(frame.toggle('right').getAttribute('aria-expanded')).toBe('false');
    expect(env.saved).toEqual({ 'odere-pro-right-collapsed': 'true' });
    frame.toggle('right').click();
    expect(page.hasAttribute('data-right-collapsed')).toBe(false);
    expect(frame.toggle('right').getAttribute('aria-expanded')).toBe('true');
    expect(env.saved).toEqual({ 'odere-pro-right-collapsed': 'false' });
  });

  it('works when the browser refuses the storage', () => {
    const refuse = () => {
      throw new Error('refused');
    };
    const frame = bound({ root: page, storage: { getItem: refuse, setItem: refuse } });
    frame.toggle('left').click();
    press(frame.handle('left'), 'End');
    expect(frame.toggle('left').getAttribute('aria-expanded')).toBe('false');
    expect(frame.now('left')).toBe('100');
    expect(() =>
      restoreSides({ root: page, storage: { getItem: refuse, setItem: refuse } }),
    ).not.toThrow();
  });

  it('keeps a second Frame on the page in step', async () => {
    const [first, second] = [addFrame(), addFrame()];
    stops.push(bindFrames(document, fakeEnv()));
    first.toggle('left').click();
    press(first.handle('left'), 'Home');
    await vi.waitFor(() => {
      expect(second.toggle('left').getAttribute('aria-expanded')).toBe('false');
      expect(second.now('left')).toBe('0');
    });
  });
});
