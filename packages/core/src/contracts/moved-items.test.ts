import { describe, expect, it } from 'vitest';
import { movedItems } from '../index.ts';

const items = ['a', 'b', 'c', 'd', 'e'];

describe('movedItems puts 1 item at a new place', () => {
  it.each([
    [0, 4, 'bcdea'],
    [4, 0, 'eabcd'],
    [1, 2, 'acbde'],
    [3, 1, 'adbce'],
  ])('moves the item from %i to %i', (from, to, order) => {
    expect(movedItems(items, from, to).join('')).toBe(order);
    expect(items.join('')).toBe('abcde');
  });

  it('gives the same list when from and to are equal', () => {
    for (const [i] of items.entries()) expect(movedItems(items, i, i)).toEqual(items);
  });

  it('gives the same list for a place that the list does not have, and for an empty list', () => {
    expect(movedItems(items, 0, 5)).toEqual(items);
    expect(movedItems(items, -1, 2)).toEqual(items);
    expect(movedItems([], 0, 0)).toEqual([]);
  });
});
