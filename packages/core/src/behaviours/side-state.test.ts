import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { bindFrame, isSideOpen, setSideOpen, type Side, type SideEnv } from './side-columns.ts';

const page = document.documentElement;
const stops: (() => void)[] = [];
let saved: Record<string, string>;
let width: number;
let seen: unknown[];

const env = (): SideEnv => ({
  root: page,
  storage: {
    getItem: (key) => saved[key] ?? null,
    setItem: (key, value) => void (saved[key] = value),
  },
});

const sideHtml = (side: Side) => `
  <div data-part="${side}-toggle" hidden><button aria-expanded="true">${side}</button></div>
  <aside data-slot="${side}" tabindex="0"><a href="#in">In</a></aside>
  <div role="separator" tabindex="0" data-part="${side}-handle" hidden></div>`;

const addFrame = (attributes = 'data-ui-right-overlay') => {
  document.body.innerHTML = `<button id="out">Out</button>
    <div data-ui-side-controls ${attributes}>${sideHtml('left')}${sideHtml('right')}</div>`;
  const get = <T extends HTMLElement>(selector: string) => document.querySelector(selector) as T;
  const frame = get('[data-ui-side-controls]');
  frame.getBoundingClientRect = () => ({ width }) as DOMRect;
  frame.addEventListener('changeSide', (event) => seen.push((event as CustomEvent).detail));
  stops.push(bindFrame(frame, env()));
  return {
    frame,
    out: get('#out'),
    toggle: (side: Side) => get(`[data-part="${side}-toggle"] > button`),
    column: (side: Side) => get(`aside[data-slot="${side}"]`),
    isOver: () => frame.hasAttribute('data-ui-right-open'),
  };
};

const press = (key: string) =>
  document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));

describe('S-6 a page opens and closes a side of the Frame', () => {
  beforeEach(() => {
    saved = {};
    seen = [];
    width = 1440;
  });

  afterEach(() => {
    stops.splice(0).forEach((stop) => stop());
    for (const side of ['left', 'right']) page.removeAttribute(`data-${side}-collapsed`);
    document.body.replaceChildren();
  });

  it('closes a side as its toggle does, saves the choice and sends 1 event', () => {
    const { toggle } = addFrame();
    expect(setSideOpen(document, 'left', false)).toBe(true);
    expect(isSideOpen(document, 'left')).toBe(false);
    expect(toggle('left').getAttribute('aria-expanded')).toBe('false');
    expect(page.hasAttribute('data-left-collapsed')).toBe(true);
    expect(saved['odere-pro-left-collapsed']).toBe('true');
    setSideOpen(document, 'left', false);
    expect(seen).toEqual([{ side: 'left', open: false }]);
    toggle('left').click();
    expect(seen).toHaveLength(2);
    expect(isSideOpen(document, 'left')).toBe(true);
  });

  it('gives the focus to the toggle when it closes the side with the focus', () => {
    const { toggle, column, out } = addFrame();
    column('left').querySelector('a')?.focus();
    setSideOpen(document, 'left', false);
    expect(document.activeElement).toBe(toggle('left'));
    out.focus();
    setSideOpen(document, 'right', false);
    expect(document.activeElement).toBe(out);
  });

  it('gives the focus of an edge to the toggle when the side closes, also for a rail', () => {
    for (const attributes of ['', 'data-ui-left-rail']) {
      const { frame, toggle } = addFrame(attributes);
      setSideOpen(document, 'left', true);
      frame.querySelector<HTMLElement>('[data-part="left-handle"]')?.focus();
      setSideOpen(document, 'left', false);
      expect(document.activeElement).toBe(toggle('left'));
    }
  });

  it('leaves the focus in a side that stays as a rail', () => {
    const { column } = addFrame('data-ui-left-rail');
    const link = column('left').querySelector('a');
    if (!link) throw new Error('a link');
    link.getClientRects = () => [{}] as unknown as DOMRectList;
    link.focus();
    setSideOpen(document, 'left', false);
    expect(document.activeElement).toBe(link);
  });

  it('gives the focus to the toggle when the rail hides the focused part', () => {
    const { column, toggle } = addFrame('data-ui-left-rail');
    const link = column('left').querySelector('a');
    if (!link) throw new Error('a link');
    link.getClientRects = () => [] as unknown as DOMRectList;
    link.focus();
    setSideOpen(document, 'left', false);
    expect(document.activeElement).toBe(toggle('left'));
  });

  it('does nothing where the side has no toggle, and with no Frame', () => {
    const { frame } = addFrame();
    const box = frame.querySelector<HTMLElement>('[data-part="left-toggle"]');
    if (box) box.style.display = 'none';
    expect(setSideOpen(document, 'left', false)).toBe(false);
    expect(isSideOpen(document, 'left')).toBeUndefined();
    expect(setSideOpen(document.createElement('div'), 'left', false)).toBe(false);
    expect(seen).toEqual([]);
  });
});

describe('S-6 the right side of a narrow Frame opens over the content', () => {
  beforeEach(() => {
    saved = {};
    seen = [];
    width = 1000;
  });

  afterEach(() => {
    stops.splice(0).forEach((stop) => stop());
    document.body.replaceChildren();
  });

  it('starts closed, opens with its toggle and saves nothing', () => {
    const { toggle, isOver } = addFrame();
    expect(toggle('right').getAttribute('aria-expanded')).toBe('false');
    toggle('right').click();
    expect([isOver(), toggle('right').getAttribute('aria-expanded')]).toEqual([true, 'true']);
    expect(page.hasAttribute('data-right-collapsed')).toBe(false);
    expect(saved).toEqual({});
  });

  it('closes on Escape, on a press outside and when the focus leaves', () => {
    const { toggle, out, isOver, column } = addFrame();
    for (const close of [
      () => press('Escape'),
      () => out.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })),
      () => out.focus(),
    ]) {
      toggle('right').focus();
      toggle('right').click();
      column('right').focus();
      expect(isOver()).toBe(true);
      close();
      expect(isOver()).toBe(false);
    }
  });

  it('stays open for Escape in a dialog or a popover of the side', () => {
    const { column, isOver } = addFrame();
    setSideOpen(document, 'right', true);
    for (const layer of ['<dialog open><input></dialog>', '<div popover><input></div>']) {
      column('right').innerHTML = layer;
      column('right').querySelector('input')?.focus();
      press('Escape');
      expect(isOver()).toBe(true);
    }
    column('right').focus();
    press('Escape');
    expect(isOver()).toBe(false);
  });

  it('moves the focus into the side and back, when the page opens it', () => {
    const { out, column, isOver } = addFrame();
    out.focus();
    setSideOpen(document, 'right', true);
    expect(document.activeElement).toBe(column('right'));
    press('Escape');
    expect([isOver(), document.activeElement === out]).toEqual([false, true]);
    setSideOpen(document, 'right', true);
    setSideOpen(document, 'right', false);
    expect(document.activeElement).toBe(out);
  });

  it('is a column again on a wide Frame, and leaves no state after the cleanup', () => {
    const { frame, toggle, isOver } = addFrame();
    toggle('right').click();
    stops.splice(0).forEach((stop) => stop());
    expect(isOver()).toBe(false);
    expect(isSideOpen(frame, 'right')).toBeUndefined();
  });
});
