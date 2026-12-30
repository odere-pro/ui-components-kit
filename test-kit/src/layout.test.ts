import { beforeEach, expect, test } from 'vitest';
import { gapBetween, reflowsAt, textNodesOf } from './layout.ts';
import { firstOf } from './computed.ts';
import { addHtml, clearPage } from './testing/page.ts';

beforeEach(clearPage);

const gapWith = (margin: number) => {
  const root = addHtml(
    `<p style="margin: 0">a</p><p style="margin: ${String(margin)}px 0 0">b</p>`,
  );
  return gapBetween(firstOf(root, 'p:first-child'), firstOf(root, 'p:last-child'));
};

test('gapBetween gives the space between 2 boxes, and a negative number for an overlap', () => {
  expect(gapWith(21)).toBe(21);
  expect(gapWith(0)).toBe(0);
  expect(gapWith(-8)).toBe(-8);
});

test('reflowsAt passes for a text that wraps at the width', async () => {
  const root = addHtml('<p>A line of text that is much wider than the width of the root</p>');
  await reflowsAt(root, 120);
  expect(root.getBoundingClientRect().width).toBe(120);
});

test('reflowsAt fails for a line that does not wrap', async () => {
  const root = addHtml('<p style="white-space: nowrap">A line that is wider than its root</p>');
  await expect(reflowsAt(root, 120)).rejects.toThrow();
});

test('reflowsAt fails for a box that is out of the root and adds no scroll width', async () => {
  const root = addHtml('<i style="position: absolute; left: 0; width: 200px">a</i>');
  await expect(reflowsAt(root, 120)).rejects.toThrow();
  await reflowsAt(root, 200);
});

test('textNodesOf gives each text of an element, and leaves out an empty one and a child', () => {
  const heading = document.createElement('h2');
  heading.append(document.createElement('span'), ' ', 'Start', '');
  expect(textNodesOf(heading)).toEqual([' ', 'Start']);
  heading.normalize();
  expect(textNodesOf(heading)).toEqual([' Start']);
});
