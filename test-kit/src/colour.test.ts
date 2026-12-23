import { beforeEach, expect, test } from 'vitest';
import { colourOf, contrastOn, printOn, solid } from './colour.ts';
import { addHtml, addStyle, clearPage } from './testing/page.ts';

const white = 'rgb(255, 255, 255)';
const black = 'rgb(0, 0, 0)';

beforeEach(() => {
  clearPage();
  addStyle(`
    [data-mode='light'] { --ui-color-page: #ffffff; }
    [data-mode='dark'] { --ui-color-page: #000000; }
    [data-mode='print'] { --ui-color-page: #c8c8c8; }
  `);
});

test('colourOf reads the token in the mode of the element and leaves no element', () => {
  const light = addHtml('');
  light.dataset.mode = 'light';
  const dark = addHtml('');
  dark.dataset.mode = 'dark';
  expect(colourOf(light, '--ui-color-page')).toBe(white);
  expect(colourOf(dark, '--ui-color-page')).toBe(black);
  expect(light.childElementCount + dark.childElementCount).toBe(0);
});

test('colourOf refuses a token that does not exist, and a token that is not a colour', () => {
  addStyle(':root { color: #328; --ui-space-3: 8px; }');
  const root = addHtml('');
  root.dataset.mode = 'light';
  expect(() => colourOf(root, '--ui-color-pgae')).toThrow('no token "--ui-color-pgae"');
  expect(() => colourOf(root, '')).toThrow('no token ""');
  expect(() => colourOf(root, '--ui-space-3')).toThrow('"--ui-space-3" is not a colour: 8px');
  expect(root.childElementCount).toBe(0);
});

test('solid puts a colour with alpha on its ground, and keeps an opaque colour', () => {
  expect(solid('rgba(0, 0, 0, 0.2)', white)).toEqual([204, 204, 204]);
  expect(solid('rgba(200, 100, 50, 0)', white)).toEqual([255, 255, 255]);
  expect(solid('rgb(200, 100, 50)', white)).toEqual([200, 100, 50]);
});

test('contrastOn gives 21 for black on white', () => {
  expect(contrastOn(black, white)).toBeCloseTo(21);
});

test('contrastOn fails the 3 to 1 need of a pale colour and of black at a low alpha', () => {
  expect(contrastOn('rgb(200, 200, 200)', white)).toBeLessThan(3);
  expect(contrastOn('rgba(0, 0, 0, 0.1)', white)).toBeLessThan(3);
});

test('printOn gives the root the print mode and its page colour', () => {
  const root = addHtml('');
  root.dataset.mode = 'dark';
  root.style.background = 'var(--ui-color-page)';
  expect(getComputedStyle(root).backgroundColor).toBe(black);
  printOn(root);
  expect(getComputedStyle(root).backgroundColor).toBe('rgb(200, 200, 200)');
});
