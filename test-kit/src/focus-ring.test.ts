import { beforeEach, expect, test } from 'vitest';
import { firstOf } from './computed.ts';
import { cutSides, showsEachRing, showsRing } from './focus-ring.ts';
import { addHtml, addStyle, clearPage } from './testing/page.ts';

beforeEach(clearPage);

const pageWith = (css: string) => {
  addStyle(
    `.box { overflow: auto; width: 200px; margin: 20px; } button { border: 0; height: 30px; } button:focus { outline: 2px solid; outline-offset: 2px; } ${css}`,
  );
  return addHtml(
    '<div class="box" tabindex="0"><div style="display: flex"><button>Pack</button></div></div>',
  );
};

const cutWith = (css: string) => {
  const button = firstOf<HTMLElement>(pageWith(css), 'button');
  button.focus();
  return cutSides(button);
};

test('cutSides names each side where a scroll box cuts the ring', () => {
  expect(cutWith('')).toEqual(['left', 'top', 'bottom']);
});

test('cutSides names the end side of a control at the end of the box', () => {
  expect(cutWith('button { margin: 4px 0 4px auto; }')).toEqual(['right']);
});

test('cutSides finds nothing with 4 px of room or with no scroll box', () => {
  expect(cutWith('.box { padding: 4px; }')).toEqual([]);
  clearPage();
  expect(cutWith('.box { overflow: visible; }')).toEqual([]);
});

test('cutSides stops for a control with no ring', () => {
  expect(() => cutWith('button:focus { outline: none; }')).toThrow('no ring on "Pack"');
});

test('showsEachRing passes when the box makes room and nothing moves', async () => {
  await showsEachRing(
    pageWith('.box:has(button:focus) { margin: 16px; padding: 4px; width: 200px; }'),
    '.box',
  );
});

test('showsEachRing fails for a ring that is cut', async () => {
  await expect(showsEachRing(pageWith(''), '.box')).rejects.toThrow();
});

test('showsEachRing fails when the room moves the content', async () => {
  const moves = '.box:has(button:focus) { padding: 4px; }';
  await expect(showsEachRing(pageWith(moves), '.box')).rejects.toThrow();
});

const ringOn = (css: string): Promise<void> => {
  const colour = ':root { --ui-color-focus: #a02020; }';
  const root = pageWith(`${colour} .box { padding: 4px; } button:focus { ${css} }`);
  return showsRing(firstOf<HTMLElement>(root, 'button'));
};

test('showsRing passes for a ring of 2 px in the focus colour', async () => {
  await ringOn('outline-color: #a02020;');
});

test('showsRing fails for another colour and for a thin ring', async () => {
  await expect(ringOn('outline-color: #101010;')).rejects.toThrow();
  clearPage();
  await expect(ringOn('outline: 1px solid #a02020;')).rejects.toThrow();
});
