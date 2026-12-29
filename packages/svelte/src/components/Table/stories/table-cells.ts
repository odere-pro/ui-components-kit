import { expect } from 'storybook/test';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';

export type Play = { canvasElement: HTMLElement };

export const checks = {
  caption: 'Checks of each rule',
  head: ['Rule', 'Result', 'Note'],
  rows: [
    ['R-M10', 'Not checked', 'A note of 32 characters is short'],
    ['R-M11', 'Pass', 'A note of 33 characters can wrap.'],
  ],
};

export const textOf = (cell: Element) => {
  const texts = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  const tops = new Set<number>();
  while (texts.nextNode()) {
    range.selectNodeContents(texts.currentNode);
    for (const { top, width } of range.getClientRects()) {
      if (width > 1) tops.add(Math.round(top));
    }
  }
  return { lines: tops.size, top: [...tops][0] };
};

export const cellsOf = (root: HTMLElement, row: number) => [
  ...firstOf(root, `tbody tr:nth-child(${String(row)})`).children,
];

export const linesOf = (cells: Element[]) => cells.map((cell) => textOf(cell).lines);

export const shortCellsStay = async ({ canvasElement }: Play) => {
  canvasElement.style.inlineSize = '390px';
  await expect(linesOf(cellsOf(canvasElement, 1))).toEqual([1, 1, 1]);
  await expect(linesOf(cellsOf(canvasElement, 2))).toEqual([1, 1, 2]);
  await expect(canvasElement.querySelectorAll('tbody [data-short]')).toHaveLength(5);
  canvasElement.style.inlineSize = '320px';
  const scroll = firstOf<HTMLElement>(canvasElement, '.ui-table');
  await expect(scroll.scrollWidth).toBeGreaterThan(scroll.clientWidth);
  await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(320);
  canvasElement.style.inlineSize = '390px';
};
