import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { hrefOf, orderHref, pagesFor, screens } from './app.ts';
import { kronor, orders, stateOf } from './orders.ts';

const pageStories = readFileSync(
  new URL('../order/OrderPages.stories.ts', import.meta.url),
  'utf8',
);

describe('the data of the store app', () => {
  it.each([
    [97, '97 kr'],
    [1240, '1 240 kr'],
    [1234567, '1 234 567 kr'],
  ])('writes %d as a sum on 1 line', (sum, text) => {
    expect(kronor(sum)).toBe(text.replaceAll(' ', '\u00a0'));
  });

  it('gives each order its own number and a known state', () => {
    expect(new Set(orders.map(({ number }) => number)).size).toBe(orders.length);
    expect(orders.map(({ state }) => stateOf(state).label)).not.toContain('');
  });

  it('marks 1 page as current and links each page to its story', () => {
    const pages = pagesFor('orders');
    expect(pages.filter(({ current }) => current === true).map(({ label }) => label)).toEqual([
      'Orders',
    ]);
    expect(pages.map(({ href }) => href)).toEqual(screens.map(({ name }) => hrefOf(name)));
  });

  it('gives each order its own address', () => {
    expect(orderHref('2184')).toBe('./?path=/story/examples-order-pages--order-2184');
    expect(new Set(orders.map(({ number }) => orderHref(number))).size).toBe(orders.length);
    for (const { number } of orders)
      expect(pageStories).toContain(`export const Order${number} = page('${number}');`);
  });
});
