import { describe, expect, it } from 'vitest';
import { pagerItems } from './index.ts';

describe('Pager: the numbers that show', () => {
  it.each([
    [5, 12, [1, 'gap', 4, 5, 6, 'gap', 12]],
    [3, 12, [1, 2, 3, 4, 'gap', 12]],
    [10, 12, [1, 'gap', 9, 10, 11, 12]],
    [4, 5, [1, 2, 3, 4, 5]],
    [1, 12, [1, 2, 'gap', 12]],
    [12, 12, [1, 'gap', 11, 12]],
    [1, 4, [1, 2, 3, 4]],
    [1, 2, [1, 2]],
    [1, 1, [1]],
  ])('page %i of %i', (page, pages, items) => {
    expect(pagerItems(page, pages)).toEqual(items);
  });

  it('keeps the page from 1 to the last page', () => {
    expect(pagerItems(9, 4)).toEqual(pagerItems(4, 4));
    expect(pagerItems(0, 4)).toEqual(pagerItems(1, 4));
  });
});
