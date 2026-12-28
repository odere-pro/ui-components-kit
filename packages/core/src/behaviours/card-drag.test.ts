import { afterEach, describe, expect, it } from 'vitest';
import { bindCardGrid } from './card-moves.ts';

const WIDTH = 100;
const GAP = 20;
let stop: () => void = () => undefined;

const boxAt = (el: Element, left: number, top: number, width: number, height: number) =>
  (el.getBoundingClientRect = () => new DOMRect(left, top, width, height));

const setup = ({ columns = 3, wide = '', direction = 'ltr' } = {}) => {
  const values = ['a', 'b', 'c', 'd', 'e'];
  document.body.innerHTML = `<div data-ui-card-grid data-moved="{card}">
    <ul data-part="grid" style="column-gap: ${GAP}px; direction: ${direction}">${values
      .map(
        (value) => `<li data-part="cell" data-value="${value}"><div data-part="tools">
          <span>${value}</span><button data-part="later"></button></div></li>`,
      )
      .join('')}</ul>
    <div data-part="place" hidden></div><p data-part="status"></p></div>`;
  const root = document.querySelector('[data-ui-card-grid]') as HTMLElement;
  const cells = [...root.querySelectorAll('li')];
  const full = columns * WIDTH + (columns - 1) * GAP;
  let column = 0;
  let row = 0;
  for (const cell of cells) {
    const isWide = cell.dataset.value === wide;
    if (isWide && column > 0) [column, row] = [0, row + 1];
    const from = direction === 'rtl' ? columns - 1 - column : column;
    boxAt(cell, isWide ? 0 : from * (WIDTH + GAP), row * 120, isWide ? full : WIDTH, 100);
    column += isWide ? columns : 1;
    if (column >= columns) [column, row] = [0, row + 1];
  }
  for (const el of [root, root.querySelector('ul') as Element]) boxAt(el, 0, 0, full, 700);
  const events: unknown[] = [];
  root.addEventListener('moveCard', (event) => events.push((event as CustomEvent).detail));
  stop = bindCardGrid(root);
  const place = root.querySelector('[data-part="place"]') as HTMLElement;
  const later = root.querySelector('button') as HTMLButtonElement;
  return { root, cells, events, place, later };
};

const point = (target: Element, type: string, x: number, y: number, init: PointerEventInit = {}) =>
  target.dispatchEvent(
    new PointerEvent(type, { clientX: x, clientY: y, pointerId: 1, bubbles: true, ...init }),
  );
const order = () => [...document.querySelectorAll('li')].map((li) => li.dataset.value).join('');
const escape = () => {
  const event = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
  document.body.dispatchEvent(event);
  return event.defaultPrevented;
};

afterEach(() => {
  stop();
  document.body.replaceChildren();
});

describe('WCAG 2.5.7 card-drag: a pointer drags a card by its row of Buttons', () => {
  it('shows the new place, then sends 1 event at the drop', () => {
    const { cells, events, place, later } = setup();
    point(later, 'pointerdown', 50, 10);
    point(later, 'pointermove', 310, 50);
    expect(cells[0]?.dataset.drag).toBe('');
    expect(place.hidden).toBe(false);
    expect([place.dataset.axis, place.style.left, place.style.blockSize]).toEqual([
      'inline',
      '339px',
      '100px',
    ]);
    expect(events).toEqual([]);
    point(document.body, 'pointerup', 310, 50);
    expect(events).toEqual([{ value: 'a', from: 0, to: 2 }]);
    expect(order()).toBe('bcade');
    expect(place.hidden).toBe(true);
    expect(cells[0]?.dataset.drag).toBeUndefined();
  });

  it.each([
    ['before a later card', 130, 50, undefined],
    ['between the cards in the gap', 225, 50, { value: 'a', from: 0, to: 1 }],
    ['at the end', 200, 170, { value: 'a', from: 0, to: 4 }],
  ])('drops a card %s', (_, x, y, detail) => {
    const { later, events } = setup();
    point(later, 'pointerdown', 50, 10);
    point(later, 'pointermove', x, y);
    point(later, 'pointerup', x, y);
    expect(events).toEqual(detail ? [detail] : []);
  });

  it('gives the same order as the presses to the same place', () => {
    const drag = setup();
    point(drag.later, 'pointerdown', 50, 10);
    point(drag.later, 'pointermove', 310, 50);
    point(drag.later, 'pointerup', 310, 50);
    const dragged = order();
    stop();
    const press = setup();
    press.later.click();
    press.later.click();
    expect(order()).toBe(dragged);
  });

  it('shows a line over a card of the full row', () => {
    const { later, place, events } = setup({ wide: 'c' });
    point(later, 'pointerdown', 50, 10);
    point(later, 'pointermove', 60, 210);
    expect([place.dataset.axis, place.style.top, place.style.inlineSize]).toEqual([
      'block',
      '230px',
      '340px',
    ]);
    point(later, 'pointerup', 60, 210);
    expect(events).toEqual([{ value: 'a', from: 0, to: 2 }]);
  });

  it('uses the other side from right to left', () => {
    const { later, events } = setup({ direction: 'rtl' });
    point(later, 'pointerdown', 290, 10);
    point(later, 'pointermove', 30, 50);
    point(later, 'pointerup', 30, 50);
    expect(events).toEqual([{ value: 'a', from: 0, to: 2 }]);
  });

  it('takes a move of 3 px or less as a press, and a longer one as no press', () => {
    const { later, events, cells } = setup();
    const click = () => later.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1 }));
    point(later, 'pointerdown', 50, 10);
    point(later, 'pointermove', 53, 10);
    expect(cells[0]?.dataset.drag).toBeUndefined();
    point(later, 'pointerup', 53, 10);
    click();
    expect(events).toEqual([{ value: 'a', from: 0, to: 1 }]);
    point(later, 'pointerdown', 50, 10);
    point(later, 'pointermove', 60, 10);
    point(later, 'pointerup', 50, 10);
    click();
    expect(events).toHaveLength(1);
  });

  it('sends no event after Escape, a cancel, or a drop outside the grid', () => {
    const { later, events, place, cells } = setup();
    const drag = () => {
      point(later, 'pointerdown', 50, 10);
      point(later, 'pointermove', 310, 50);
    };
    expect(escape()).toBe(false);
    drag();
    expect(escape()).toBe(true);
    expect(place.hidden).toBe(true);
    expect(cells[0]?.dataset.drag).toBeUndefined();
    point(later, 'pointerup', 310, 50);
    drag();
    point(later, 'pointercancel', 310, 50);
    point(later, 'pointerup', 310, 50);
    drag();
    point(later, 'pointermove', 900, 50);
    expect(place.hidden).toBe(true);
    point(later, 'pointerup', 900, 50);
    expect(events).toEqual([]);
    expect(order()).toBe('abcde');
  });

  it('starts no drag with another button of the mouse, and ends one at the cleanup', () => {
    const { later, cells } = setup();
    point(later, 'pointerdown', 50, 10, { button: 2 });
    point(later, 'pointermove', 310, 50);
    expect(cells[0]?.dataset.drag).toBeUndefined();
    point(later, 'pointerdown', 50, 10);
    point(later, 'pointermove', 310, 50);
    stop();
    expect(cells[0]?.dataset.drag).toBeUndefined();
  });
});
