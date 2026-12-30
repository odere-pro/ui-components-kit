import { describe, expect, it } from 'vitest';
import { menu, menuParts, menuProblems } from './index.ts';

const newest = { value: 'newest', label: 'Newest first', set: 'Order' };
const total = { value: 'total', label: 'By total', set: 'Order' };
const copy = { value: 'copy', label: 'Copy the list' };
const problems = (items: object[]) => menuProblems({ label: 'View', items } as never);

describe('Q-10 the sets of a Menu', () => {
  it('puts the entries of a set in 1 part, and each other entry in a part of its own', () => {
    const parts = menuParts(menu.fixtures.sets.items);
    expect(parts.map(({ set, hasLine, entries }) => [set, hasLine, entries.length])).toEqual([
      ['Order', false, 2],
      ['Stores', true, 2],
      [undefined, true, 1],
    ]);
  });

  it('gives a choice aria-checked, and an action aria-current', () => {
    const [set, action] = menuParts([
      { ...newest, current: true },
      total,
      { ...copy, current: true },
    ]);
    expect(set?.entries.map(({ attributes }) => attributes)).toMatchObject([
      { role: 'menuitemradio', 'aria-checked': 'true', 'aria-current': undefined },
      { role: 'menuitemradio', 'aria-checked': 'false', 'aria-current': undefined },
    ]);
    expect(action?.entries[0]?.attributes).toMatchObject({
      role: 'menuitem',
      'aria-checked': undefined,
      'aria-current': 'true',
    });
  });

  it('gives no part for no entry, and no line above the first one', () => {
    expect(menuParts([])).toEqual([]);
    expect(menuParts([{ ...copy, divider: true }])[0]?.hasLine).toBe(false);
  });

  it('takes 1 current entry in each set and 1 outside the sets', () => {
    expect(problems([{ ...newest, current: true }, total, { ...copy, current: true }])).toEqual([]);
  });

  it('refuses a set with 2 current entries, in 2 places or with a line in it', () => {
    expect(
      problems([
        { ...newest, current: true },
        { ...total, current: true },
      ]),
    ).toEqual(['items: the set "Order" has 1 current entry']);
    expect(problems([newest, copy])).toEqual([]);
    expect(problems([newest, copy, total])).toEqual([
      'items: the entries of the set "Order" are not next to each other',
    ]);
    expect(problems([newest, { ...total, divider: true }])).toEqual([
      'items: a line goes above the set "Order", not into it',
    ]);
  });
});
