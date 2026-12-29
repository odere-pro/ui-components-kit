import { cardGrid, cardMoves, type CardGridProps } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor } from 'storybook/test';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { mediaRuleOf } from '@odere-pro/ui-components-kit-test-kit/motion.ts';
import { focusRing } from '@odere-pro/ui-components-kit-test-kit/nav-page.ts';
import Card from '../Card/Card.svelte';
import CardGrid from './stories/StoryCards.svelte';

type Play = { canvasElement: HTMLElement };
type Point = readonly [x: number, y: number];

const { fixtures } = cardGrid;
const TEXTS: Record<string, string> = {
  sales: 'The stores sold 412 products.',
  orders: '18 orders wait for a driver.',
  stock: '6 products have less than 10 pieces left.',
  stores: '9 of 12 stores are open.',
  returns: '4 products came back.',
};
const slotsOf = (items: readonly { value: string; label: string }[] = []) =>
  Object.fromEntries(
    items.map(({ value, label }) => [
      value,
      { component: Card, props: { title: label, text: TEXTS[value] } },
    ]),
  );
const argsOf = (fixture: CardGridProps | undefined) => ({
  ...fixture,
  slots: slotsOf(fixture?.items),
});

const cellsOf = (canvas: HTMLElement) => [
  ...canvas.querySelectorAll<HTMLElement>('[data-part="cell"]'),
];
const orderOf = (canvas: HTMLElement) => cellsOf(canvas).map(({ dataset }) => dataset.value);
const buttonOf = (canvas: HTMLElement, card: string, part: string) =>
  firstOf<HTMLElement>(canvas, `[data-value="${card}"] [data-part="${part}"]`);
const lefts = (canvas: HTMLElement) =>
  new Set(cellsOf(canvas).map((cell) => Math.round(cell.getBoundingClientRect().left)));
const heard = (canvas: HTMLElement) => {
  const events: unknown[] = [];
  for (const type of ['moveCard', 'removeCard'])
    canvas.addEventListener(type, (event) => events.push((event as CustomEvent).detail));
  return events;
};
const bound = (canvas: HTMLElement) => cardMoves.bindCardGrids(canvas);

const send = (target: EventTarget, type: string, [x, y]: Point, pointerType: string) =>
  target.dispatchEvent(
    new PointerEvent(type, {
      bubbles: true,
      cancelable: true,
      button: 0,
      pointerId: 1,
      pointerType,
      clientX: x,
      clientY: y,
    }),
  );
const nameOf = (canvas: HTMLElement, card: string) =>
  firstOf<HTMLElement>(canvas, `[data-value="${card}"] [data-part="tools"] > span`);
const dragTo = (canvas: HTMLElement, card: string, end: Point, pointerType = 'mouse') => {
  const name = nameOf(canvas, card);
  const { left, top } = name.getBoundingClientRect();
  send(name, 'pointerdown', [left + 1, top + 1], pointerType);
  send(name, 'pointermove', end, pointerType);
  return () => send(name, 'pointerup', end, pointerType);
};
const endOf = (canvas: HTMLElement, card: string): Point => {
  const { right, bottom } = firstOf(canvas, `[data-value="${card}"]`).getBoundingClientRect();
  return [right - 2, bottom - 2];
};

export default {
  title: 'Compositions/Content/CardGrid',
  id: 'components-card-grid',
  component: CardGrid,
};

export const Default = {
  args: argsOf(fixtures.default),
  play: async ({ canvasElement: canvas }: Play) => {
    await expect(firstOf(canvas, 'ul')).toHaveAccessibleName('Overview');
    await expect(canvas.querySelectorAll('button')).toHaveLength(0);
    await reflowsAt(canvas, 900);
    const widths = cellsOf(canvas).map((cell) => cell.getBoundingClientRect().width);
    await expect(lefts(canvas).size).toBe(2);
    await expect(Math.max(...widths) - Math.min(...widths)).toBeLessThan(1);
    await expect(Math.min(...widths)).toBeGreaterThanOrEqual(288);
    const style = getComputedStyle(firstOf(canvas, '[data-part="grid"]'));
    await expect([style.rowGap, style.columnGap]).toEqual(['21px', '21px']);
    const [cell, card] = ['[data-part="cell"]', '.ui-card'].map((part) =>
      firstOf(canvas, part).getBoundingClientRect(),
    );
    await expect(card?.height).toBe(cell?.height);
    canvas.style.removeProperty('inline-size');
  },
};

export const Wide = {
  args: argsOf(fixtures.wide),
  play: async ({ canvasElement: canvas }: Play) => {
    await reflowsAt(canvas, 900);
    const boxes = cellsOf(canvas).map((cell) => cell.getBoundingClientRect());
    const grid = firstOf(canvas, '[data-part="grid"]').getBoundingClientRect();
    await expect(Math.round(boxes[2]?.width ?? 0)).toBe(Math.round(grid.width));
    await expect(boxes[3]?.top).toBeGreaterThan(boxes[2]?.bottom ?? 0);
    canvas.style.removeProperty('inline-size');
  },
};

export const Arrange = {
  tags: ['visual-print'],
  args: argsOf(fixtures.arrange),
  play: async ({ canvasElement: canvas }: Play) => {
    bound(canvas);
    const tools = firstOf(canvas, '[data-part="tools"]');
    await expect(tools).toHaveAccessibleName('Sales of the day');
    await expect(getComputedStyle(tools).columnGap).toBe('8px');
    await expect(getComputedStyle(nameOf(canvas, 'sales')).color).toBe(
      tokenRgb('--ui-color-muted'),
    );
    const earlier = buttonOf(canvas, 'sales', 'earlier');
    await expect(earlier).toHaveAccessibleName('Move Sales of the day earlier');
    await expect(earlier).toHaveAttribute('aria-disabled', 'true');
    await expect(getComputedStyle(earlier).opacity).toBe('1');
    await expect(getComputedStyle(firstOf(earlier, 'svg')).opacity).toBe('0.4');
    await expect(earlier.getBoundingClientRect().width).toBe(34);
    const touch = mediaRuleOf('pointer: coarse', '.ui-card-grid [data-part="tools"] > .ui-button');
    await expect(touch.getPropertyValue('inline-size')).toBe('var(--ui-height-large)');
    for (const width of [320, 900, 1440]) {
      canvas.style.inlineSize = `${String(width)}px`;
      const buttons = [...canvas.querySelectorAll<HTMLElement>('button')];
      const spot = (button: HTMLElement) => {
        const cell = (button.closest('[data-part="cell"]') as HTMLElement).getBoundingClientRect();
        return [Math.round(cell.top), button.getBoundingClientRect().left] as const;
      };
      const seen = [...buttons].sort((a, b) => {
        const [first, second] = [spot(a), spot(b)];
        return first[0] - second[0] || first[1] - second[1];
      });
      (document.activeElement as HTMLElement | null)?.blur();
      for (const button of seen) {
        await userEvent.tab();
        await expect(button).toHaveFocus();
      }
    }
    (document.activeElement as HTMLElement | null)?.blur();
    canvas.style.removeProperty('inline-size');
  },
};

export const One = {
  args: argsOf(fixtures.one),
  play: async ({ canvasElement: canvas }: Play) => {
    bound(canvas);
    const events = heard(canvas);
    for (const part of ['earlier', 'later']) {
      await expect(buttonOf(canvas, 'sales', part)).toHaveAttribute('aria-disabled', 'true');
      await userEvent.click(buttonOf(canvas, 'sales', part));
    }
    await expect(events).toEqual([]);
    (document.activeElement as HTMLElement | null)?.blur();
  },
};

export const Long = {
  tags: ['visual-narrow'],
  args: argsOf(fixtures.long),
  play: async ({ canvasElement: canvas }: Play) => {
    bound(canvas);
    await reflowsAt(canvas, 320);
    await expect(lefts(canvas).size).toBe(1);
    canvas.style.removeProperty('inline-size');
  },
};

export const Keyboard = {
  tags: ['visual-none'],
  args: argsOf(fixtures.arrange),
  play: async ({ canvasElement: canvas }: Play) => {
    bound(canvas);
    const events = heard(canvas);
    const later = buttonOf(canvas, 'sales', 'later');
    later.focus();
    for (const to of [1, 2, 3, 4]) {
      await userEvent.keyboard('{Enter}');
      await expect(events.at(-1)).toEqual({ value: 'sales', from: to - 1, to });
      await expect(buttonOf(canvas, 'sales', 'later')).toBe(later);
      await expect(later).toHaveFocus();
    }
    await focusRing(later);
    await expect(later).toHaveAttribute('aria-disabled', 'true');
    await userEvent.keyboard('{Enter}');
    await expect(events).toHaveLength(4);
    await expect(orderOf(canvas)).toEqual(['orders', 'stock', 'stores', 'returns', 'sales']);
    await waitFor(() =>
      expect(firstOf(canvas, '[role="status"]')).toHaveTextContent(
        'Sales of the day is now 5 of 5',
      ),
    );
    buttonOf(canvas, 'orders', 'remove').focus();
    await userEvent.keyboard(' ');
    await expect(events.at(-1)).toEqual({ value: 'orders' });
    await expect(buttonOf(canvas, 'stock', 'remove')).toHaveFocus();
    await expect(orderOf(canvas)).toEqual(['stock', 'stores', 'returns', 'sales']);
    await expect(buttonOf(canvas, 'stock', 'earlier')).toHaveAttribute('aria-disabled', 'true');
  },
};

export const Drag = {
  tags: ['visual-none'],
  args: argsOf(fixtures.arrange),
  play: async ({ canvasElement: canvas }: Play) => {
    bound(canvas);
    canvas.style.inlineSize = '900px';
    const events = heard(canvas);
    const place = firstOf<HTMLElement>(canvas, '[data-part="place"]');
    const cell = firstOf<HTMLElement>(canvas, '[data-value="sales"]');
    await expect(getComputedStyle(firstOf(cell, '[data-part="tools"]')).touchAction).toBe('none');
    dragTo(canvas, 'sales', endOf(canvas, 'returns'));
    await expect(place).toBeVisible();
    await expect(getComputedStyle(cell).opacity).toBe('0.4');
    await expect(getComputedStyle(place).borderInlineStartColor).toBe(
      tokenRgb('--ui-color-strong'),
    );
    await userEvent.keyboard('{Escape}');
    await expect(place).not.toBeVisible();
    send(cell, 'pointerup', endOf(canvas, 'returns'), 'mouse');
    await expect(events).toEqual([]);
    dragTo(canvas, 'sales', endOf(canvas, 'returns'))();
    await expect(events).toEqual([{ value: 'sales', from: 0, to: 4 }]);
    await expect(orderOf(canvas)).toEqual(['orders', 'stock', 'stores', 'returns', 'sales']);
    dragTo(canvas, 'orders', endOf(canvas, 'stock'), 'touch')();
    await expect(events.at(-1)).toEqual({ value: 'orders', from: 0, to: 1 });
    dragTo(canvas, 'stock', [-10, -10])();
    await expect(events).toHaveLength(2);
    canvas.style.removeProperty('inline-size');
  },
};

export const Refused = {
  tags: ['visual-none'],
  args: argsOf(fixtures.arrange),
  play: async ({ canvasElement: canvas }: Play) => {
    bound(canvas);
    const before = orderOf(canvas);
    const refuse = (event: Event) => event.preventDefault();
    for (const type of ['moveCard', 'removeCard']) canvas.addEventListener(type, refuse);
    await userEvent.click(buttonOf(canvas, 'sales', 'later'));
    await userEvent.click(buttonOf(canvas, 'sales', 'remove'));
    await expect(orderOf(canvas)).toEqual(before);
    await expect(firstOf(canvas, '[role="status"]')).toBeEmptyDOMElement();
    for (const type of ['moveCard', 'removeCard']) canvas.removeEventListener(type, refuse);
  },
};

export const RightToLeft = {
  tags: ['visual-none'],
  args: argsOf(fixtures.arrange),
  play: async ({ canvasElement: canvas }: Play) => {
    bound(canvas);
    canvas.dir = 'rtl';
    for (const part of ['earlier', 'later'])
      await expect(getComputedStyle(firstOf(buttonOf(canvas, 'orders', part), 'svg')).scale).toBe(
        '-1 1',
      );
    canvas.removeAttribute('dir');
  },
};
