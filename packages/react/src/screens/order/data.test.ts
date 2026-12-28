import { describe, expect, it } from 'vitest';
import { kronor, orders } from '../shared/orders.ts';
import { messageOf, rowsOf, totalOf } from './data.ts';
import { catalogue, itemsOf } from './items.ts';
import { stagesOf } from './stages.ts';

const sum = (values: number[]): number => values.reduce((all, value) => all + value, 0);

describe('the data of each order', () => {
  it.each(orders)('the items of $number add up to its pieces and its total', (order) => {
    const items = itemsOf(order.number);
    expect(sum(items.map(([, pieces]) => pieces))).toBe(order.items);
    expect(sum(items.map(([product, pieces]) => catalogue[product].price * pieces))).toBe(
      order.total,
    );
    expect(rowsOf(order)).toHaveLength(items.length);
    expect(totalOf(order).slice(1)).toEqual([String(order.items), kronor(order.total)]);
  });

  it('sells each product of the catalogue, so a test reads each price', () => {
    const sold = new Set(orders.flatMap(({ number }) => itemsOf(number).map(([name]) => name)));
    expect([...sold].sort()).toEqual(Object.keys(catalogue).sort());
  });

  it.each(orders)('$number starts in its own state, with 1 step or more done', (order) => {
    const [first] = stagesOf(order);
    expect(first?.names.split(' ')[0]).toBe(order.state);
    expect(first?.steps.every(({ checked }) => checked)).toBe(order.state === 'sent');
  });

  it('gives a sent order no action', () => {
    const sent = orders.filter(({ state }) => state === 'sent').flatMap(stagesOf);
    expect(sent.filter(({ card }) => card?.action !== undefined)).toEqual([]);
  });

  it('has a message for 3 orders', () => {
    expect(orders.filter((order) => messageOf(order) !== undefined)).toHaveLength(3);
  });
});
