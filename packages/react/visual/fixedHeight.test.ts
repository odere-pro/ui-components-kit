import { expect, test } from 'vitest';
import { withFixedHeight } from './fixedHeight.ts';

test('VR-10 a height of the viewport becomes a height of 900 px', () => {
  expect(withFixedHeight('100dvh')).toBe('900px');
  expect(withFixedHeight('calc(50vh - 1.5svh)')).toBe('calc(450px - 13.5px)');
});

test('VR-10 each other value stays the same', () => {
  for (const value of ['100%', '3rem', 'var(--ui-space-7)', '100vhx', 'repeat(13, minmax(0, 1fr))'])
    expect(withFixedHeight(value)).toBe(value);
});
