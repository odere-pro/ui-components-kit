import { describe, expect, it } from 'vitest';
import { faultsOf, spaceIn, type Values } from './checks.ts';

const good: Values = {
  from: ['Malmö'],
  to: ['Lund'],
  day: ['2026-12-18'],
  time: ['08:00'],
  item: ['Box M'],
  boxes: ['4'],
  orders: [],
  care: [],
  van: ['small'],
  free: ['100'],
  note: [''],
};

describe('the checks of a new delivery', () => {
  it('finds no fault in a good plan', () => {
    expect(faultsOf(good)).toEqual([]);
    expect(faultsOf(good, { name: 'List.PDF', size: 10 })).toEqual([]);
  });

  it.each<[string, Partial<Values>, string]>([
    ['no store', { from: [''] }, 'from'],
    ['the same store', { to: ['Malmö'] }, 'to'],
    ['a day that is over', { day: ['2026-12-17'] }, 'day'],
    ['no day', { day: [''] }, 'day'],
    ['no item and no order', { item: [' '] }, 'item'],
    ['a part of a box', { boxes: ['1.5'] }, 'boxes'],
    ['more boxes than the van takes', { free: ['30'] }, 'boxes'],
    ['cold goods in a warm van', { care: ['cold'] }, 'van'],
  ])('refuses %s', (_, change, name) => {
    expect(faultsOf({ ...good, ...change }).map((fault) => fault.name)).toEqual([name]);
  });

  it('takes an order in place of an item', () => {
    expect(faultsOf({ ...good, item: [''], orders: ['2184'] })).toEqual([]);
  });

  it.each([[{ name: 'list.exe', size: 10 }], [{ name: 'list.pdf', size: 6 * 1024 * 1024 }]])(
    'refuses the file %o',
    (list) => {
      expect(faultsOf(good, list).map(({ name }) => name)).toEqual(['list']);
    },
  );

  it('counts the space that is free', () => {
    expect(spaceIn({ van: ['large'], free: ['40'] })).toBe(16);
  });
});
