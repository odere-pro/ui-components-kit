import { beforeEach, expect, test } from 'vitest';
import { addHtml, addStyle, clearPage } from './testing/page.ts';
import { fillsQuiet, fillsWithInk, looksQuiet } from './toggle.ts';

beforeEach(clearPage);

const style = `
  :root { --ui-color-text: #000000; --ui-color-page: #ffffff; --ui-color-fill-quiet: #dddddd; --ui-color-side: #eeeeee; }
  button { background: var(--ui-color-fill-quiet); color: var(--ui-color-text); }
  .inked[aria-expanded='true'] { background: var(--ui-color-text); color: var(--ui-color-page); }
  .on-side { background: linear-gradient(var(--ui-color-fill-quiet) 0 0) var(--ui-color-side); }
  .on-ink { background: linear-gradient(var(--ui-color-fill-quiet) 0 0) var(--ui-color-text); }
  .stuck { background: var(--ui-color-text); color: var(--ui-color-page); }
`;

const button = (name: string, expanded: boolean): HTMLElement => {
  addStyle(style);
  return addHtml(`<button class="${name}" aria-expanded="${String(expanded)}">Pages</button>`)
    .firstElementChild as HTMLElement;
};

test('fillsWithInk passes for an open button with the ink fill', async () => {
  await fillsWithInk(button('inked', true));
});

test('fillsWithInk fails for an open button with the quiet fill', async () => {
  await expect(fillsWithInk(button('plain', true))).rejects.toThrow();
});

test('fillsWithInk fails for a closed button, also with the ink fill', async () => {
  await expect(fillsWithInk(button('stuck', false))).rejects.toThrow();
});

test('fillsQuiet passes for a closed button with the quiet fill', async () => {
  await fillsQuiet(button('inked', false));
});

test('fillsQuiet fails for a closed button that keeps the ink fill', async () => {
  await expect(fillsQuiet(button('stuck', false))).rejects.toThrow();
});

test('fillsQuiet fails for an open button', async () => {
  await expect(fillsQuiet(button('plain', true))).rejects.toThrow();
});

test('looksQuiet reads the fill alone, also of an open button', () => {
  expect(looksQuiet(button('plain', true))).toBe(true);
  expect(looksQuiet(button('inked', true))).toBe(false);
});

test('looksQuiet takes the quiet fill over the side ground, as in the top bar of a phone', () => {
  expect(looksQuiet(button('on-side', false))).toBe(true);
  expect(looksQuiet(button('on-ink', false))).toBe(false);
});
