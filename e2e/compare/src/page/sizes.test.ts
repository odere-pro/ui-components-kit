import { expect, test } from 'vitest';
import { fit, WIDE_WINDOW } from './sizes.ts';

const room = { width: 720, height: 600 };

test('a story fills its side, or has the width of the choice', () => {
  expect(fit('fill', room)).toEqual({ width: 720, height: 600, scale: 1 });
  expect(fit('390', room)).toEqual({ width: 390, height: 600, scale: 1 });
});

test('a story that is wider than its side gets smaller until it fits', () => {
  expect(fit('1440', room)).toEqual({ width: 1440, height: 1200, scale: 0.5 });
});

test('3 sides need a window of 2936 px', () => {
  expect(WIDE_WINDOW).toBe(2936);
});
