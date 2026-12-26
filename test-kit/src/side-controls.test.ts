import { afterEach, expect, test } from 'vitest';
import { keepSides, sideWidth, startSideControls } from './side-controls.ts';

const page = document.documentElement;

afterEach(() => {
  document.body.replaceChildren();
  page.removeAttribute('style');
});

test('sideWidth gives the least, the largest and the start width of S-6', () => {
  expect([0, 1].map(sideWidth)).toEqual([178, 377]);
  expect(sideWidth(0.35)).toBeCloseTo(247.65);
});

test('keepSides puts the page back and stops the controls of the story', () => {
  page.setAttribute('style', 'color: red;');
  document.body.innerHTML = `<div data-ui-side-controls>
    <div data-part="left-toggle" hidden><button>Site</button></div><aside data-slot="left"></aside>
    <div data-part="left-handle" hidden></div></div>`;
  const putBack = keepSides();
  const saved = startSideControls(document.body);
  const button = document.querySelector('button') as HTMLButtonElement;
  button.click();
  page.style.setProperty('--ui-side-now-left', '1');
  expect(page.hasAttribute('data-left-collapsed')).toBe(true);
  expect([...saved]).toEqual([['odere-pro-left-collapsed', 'true']]);
  putBack();
  expect(page.hasAttribute('data-left-collapsed')).toBe(false);
  expect(page.getAttribute('style')).toBe('color: red;');
  button.click();
  expect(page.hasAttribute('data-left-collapsed')).toBe(false);
});
