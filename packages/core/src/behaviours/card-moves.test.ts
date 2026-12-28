import { afterEach, describe, expect, it, vi } from 'vitest';
import { bindCardGrid, bindCardGrids, type ShowOrder } from './card-moves.ts';

const NAMES = ['a', 'b', 'c', 'd', 'e'];
const stops: (() => void)[] = [];

const cell = (value: string, i: number, all: readonly string[]) => `
  <li data-part="cell" data-value="${value}">
    <div data-part="tools" role="group"><span>Card ${value}</span>
      <button data-part="earlier"${i === 0 ? ' aria-disabled="true"' : ''}></button>
      <button data-part="later"${i === all.length - 1 ? ' aria-disabled="true"' : ''}></button>
      <button data-part="remove"></button>
    </div>
    <div data-part="content"><button>Open ${value}</button></div>
  </li>`;

const mount = (names: readonly string[] = NAMES): HTMLElement => {
  document.body.innerHTML = `<div data-ui-card-grid data-moved="{card}: {place} of {total}" data-removed="{card} gone">
    <ul data-part="grid">${names.map(cell).join('')}</ul>
    <div data-part="place" aria-hidden="true" hidden></div>
    <p role="status" data-part="status"></p></div>`;
  return document.querySelector('[data-ui-card-grid]') as HTMLElement;
};

const bound = (names?: readonly string[], show?: ShowOrder): HTMLElement => {
  const root = mount(names);
  stops.push(bindCardGrid(root, show));
  return root;
};

const cellsOf = (root: HTMLElement) => [
  ...root.querySelectorAll<HTMLElement>('[data-part="cell"]'),
];
const order = (root: HTMLElement) => cellsOf(root).map(({ dataset }) => dataset.value);
const button = (root: HTMLElement, value: string, part: string) =>
  root.querySelector(`[data-value="${value}"] [data-part="${part}"]`) as HTMLButtonElement;
const says = (root: HTMLElement, text: string) =>
  vi.waitFor(() => expect(root.querySelector('[role="status"]')?.textContent).toBe(text));
const disabled = (root: HTMLElement) =>
  [...root.querySelectorAll('[aria-disabled="true"]')].map(
    (each) =>
      `${each.closest<HTMLElement>('li')?.dataset.value ?? ''} ${each.getAttribute('data-part') ?? ''}`,
  );

const heard = (root: HTMLElement) => {
  const events: unknown[] = [];
  for (const type of ['moveCard', 'removeCard'])
    root.addEventListener(type, (event) => events.push([type, (event as CustomEvent).detail]));
  return events;
};

afterEach(() => {
  document.dispatchEvent(new KeyboardEvent('keyup'));
  stops.splice(0).forEach((stop) => stop());
  document.body.replaceChildren();
});

describe('WCAG 2.5.7 card-moves: single presses move and remove a card', () => {
  it('4 presses on later move the first card to the end, and a fifth one does nothing', async () => {
    const root = bound();
    const events = heard(root);
    const later = button(root, 'a', 'later');
    for (let i = 1; i <= 4; i += 1) {
      later.click();
      expect(document.activeElement).toBe(later);
      expect(order(root).indexOf('a')).toBe(i);
    }
    await says(root, 'Card a: 5 of 5');
    later.click();
    expect(document.activeElement).toBe(later);
    expect(events).toEqual(
      [0, 1, 2, 3].map((from) => ['moveCard', { value: 'a', from, to: from + 1 }]),
    );
    expect(order(root).join('')).toBe('bcdea');
    expect(disabled(root)).toEqual(['b earlier', 'a later']);
  });

  it('earlier moves a card back, and does nothing on the first card', () => {
    const root = bound();
    button(root, 'b', 'earlier').click();
    expect(order(root).join('')).toBe('bacde');
    button(root, 'b', 'earlier').click();
    expect(order(root).join('')).toBe('bacde');
    expect(disabled(root)).toEqual(['b earlier', 'e later']);
  });

  it('remove gives the focus to the next card, then to the one before, then to no card', async () => {
    const root = bound(['a', 'b', 'c']);
    const events = heard(root);
    button(root, 'b', 'remove').click();
    expect(document.activeElement).toBe(button(root, 'c', 'remove'));
    await says(root, 'Card b gone');
    button(root, 'c', 'remove').click();
    expect(document.activeElement).toBe(button(root, 'a', 'remove'));
    expect(disabled(root)).toEqual(['a earlier', 'a later']);
    button(root, 'a', 'remove').click();
    expect(order(root)).toEqual([]);
    expect(events).toEqual(['b', 'c', 'a'].map((value) => ['removeCard', { value }]));
  });

  it('a page that calls preventDefault keeps the order, and no text is read', () => {
    const root = bound();
    for (const type of ['moveCard', 'removeCard'])
      root.addEventListener(type, (event) => event.preventDefault());
    button(root, 'a', 'later').click();
    button(root, 'a', 'remove').click();
    expect(order(root).join('')).toBe('abcde');
    expect(root.querySelector('[role="status"]')?.textContent).toBe('');
  });

  it('gives the new order to the library and moves no element itself', () => {
    const shown: string[] = [];
    const root = bound(NAMES, (values) => shown.push(values.join('')));
    button(root, 'a', 'later').click();
    button(root, 'c', 'remove').click();
    expect(shown).toEqual(['bacde', 'abde']);
    expect(order(root).join('')).toBe('abcde');
  });

  it('leaves the buttons and the keys in the content of a card alone', () => {
    const root = bound();
    const events = heard(root);
    const inside = root.querySelector('[data-part="content"] > button') as HTMLButtonElement;
    inside.click();
    const held = (target: HTMLElement) => {
      const init = { key: 'Enter', repeat: true, bubbles: true, cancelable: true };
      const event = new KeyboardEvent('keydown', init);
      target.dispatchEvent(event);
      return event.defaultPrevented;
    };
    expect(events).toEqual([]);
    expect(held(inside)).toBe(false);
    expect(held(button(root, 'a', 'later'))).toBe(true);
  });

  it('binds each grid of a scope 1 time, and stops at the cleanup', () => {
    const root = mount();
    const events = heard(root);
    const stop = bindCardGrids(document);
    bindCardGrids(document)();
    button(root, 'a', 'later').click();
    expect(events).toHaveLength(1);
    stop();
    button(root, 'a', 'later').click();
    expect(events).toHaveLength(1);
    expect(root.dataset.uiBound).toBeUndefined();
  });
});
