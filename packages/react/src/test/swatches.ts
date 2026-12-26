import { expect } from 'storybook/test';
import { colourOf, contrastOn } from '@odere-pro/ui-components-kit-test-kit/colour.ts';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';

const all = (root: Element, selector: string) => [...root.querySelectorAll<HTMLElement>(selector)];

const copied = (line: Element): string => {
  const selection = getSelection();
  selection?.selectAllChildren(line);
  const text = selection?.toString() ?? '';
  selection?.removeAllRanges();
  return text;
};

const groundOf = (line: Element, root: HTMLElement): string => {
  const own = getComputedStyle(line).backgroundColor;
  if (own !== 'rgba(0, 0, 0, 0)') return own;
  const box = line.parentElement;
  return box === null ? colourOf(root, '--ui-color-page') : getComputedStyle(box).backgroundColor;
};

export const swatchFills = (root: Element): (string | null)[] =>
  all(root, '[data-ui-swatch] > rect').map((rect) => rect.getAttribute('fill'));

export const swatchLook = async (root: HTMLElement, texts: string[]) => {
  const lines = all(root, 'li');
  await expect(lines.map((line) => copied(firstOf(line, 'code')))).toEqual(texts);
  for (const line of lines) await expect(line.getBoundingClientRect().height).toBe(26);
  const swatches = all(root, '[data-ui-swatch]');
  await expect(swatches.length).toBeGreaterThan(0);
  for (const swatch of swatches) {
    const box = swatch.getBoundingClientRect();
    await expect([box.width, box.height]).toEqual([13, 13]);
    await expect(swatch).toHaveAttribute('aria-hidden', 'true');
    const line = swatch.closest('li');
    if (line === null) throw new Error('a swatch is not in a line');
    const lineBox = line.getBoundingClientRect();
    await expect(box.top - lineBox.top).toBeGreaterThanOrEqual(5);
    await expect(lineBox.bottom - box.bottom).toBeGreaterThanOrEqual(5);
    const style = getComputedStyle(swatch);
    await expect(style.borderTopWidth).toBe('1px');
    await expect(contrastOn(style.borderTopColor, groundOf(line, root))).toBeGreaterThanOrEqual(3);
  }
};

const textBoxAfter = (swatch: Element): DOMRect | undefined => {
  const range = document.createRange();
  if (swatch.nextSibling === null) return undefined;
  range.selectNodeContents(swatch.nextSibling);
  return range.getClientRects()[0];
};

export const swatchesStayWithTheirValue = async (root: HTMLElement) => {
  for (const width of [200, 230, 260, 290, 320]) {
    root.style.inlineSize = `${String(width)}px`;
    for (const swatch of all(root, '[data-ui-swatch]')) {
      const value = textBoxAfter(swatch);
      const box = swatch.getBoundingClientRect();
      await expect(value?.left).toBeCloseTo(box.right + 5, 0);
      await expect(value?.top).toBeLessThan(box.bottom);
    }
    for (const list of all(root, 'ol')) {
      await expect(list.scrollWidth).toBeLessThanOrEqual(list.clientWidth);
    }
  }
  root.style.removeProperty('inline-size');
};
