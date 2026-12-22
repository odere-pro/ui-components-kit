import { expect, test } from 'vitest';
import { brighten, channelsOf, contrastOf, rgbOf } from './computed.ts';

test('L-21 rgbOf reads a short and a long hex colour', () => {
  expect(rgbOf('#0d0d0d')).toBe('rgb(13, 13, 13)');
  expect(rgbOf(' #328 ')).toBe('rgb(51, 34, 136)');
});

test('L-21 contrastOf gives 21 for black on white, in each order, and 1 for 1 colour', () => {
  const [black, white] = [channelsOf('rgb(0, 0, 0)'), channelsOf('rgb(255, 255, 255)')];
  expect(contrastOf(black, white)).toBeCloseTo(21);
  expect(contrastOf(white, black)).toBeCloseTo(21);
  expect(contrastOf(white, white)).toBe(1);
});

test('L-21 channelsOf drops the alpha and brighten stops at 255', () => {
  expect(channelsOf('rgba(200, 100, 50, 0.5)')).toEqual([200, 100, 50]);
  expect(brighten('rgb(200, 100, 50)', 2)).toEqual([255, 200, 100]);
});
