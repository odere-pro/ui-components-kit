import { expect, test } from 'vitest';
import { spaceRows, timeOf } from './part-data.ts';

test('a time reads as ms below 1 second and as s from there', () => {
  expect(timeOf('duration.hover')).toBe('150 ms');
  expect(timeOf('duration.working')).toBe('2 s');
});

test('the space gets smaller with each step inward, in each part', () => {
  for (const [part, ...cells] of spaceRows) {
    const sizes = cells.filter((cell) => cell !== 'None').map((cell) => Number.parseFloat(cell));
    expect(sizes.length, part).toBeGreaterThan(1);
    expect(sizes, part).toEqual([...new Set(sizes)].sort((a, b) => b - a));
  }
});
