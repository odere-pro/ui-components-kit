import { expect } from 'storybook/test';
import { colourOf, contrastOn } from './colour.ts';

const NUMBERS = 12;
const NEAR = 16;

const textBox = (element: Element): DOMRect => {
  const range = document.createRange();
  range.selectNodeContents(element);
  return range.getBoundingClientRect();
};

const stepsOf = (root: HTMLElement) =>
  [...root.querySelectorAll('[data-part="step"]')].map((step) => ({
    step,
    bar: step.querySelector('[data-part="bar"]') as Element,
    number: step.querySelector('[data-part="number"]'),
  }));

const centre = (box: DOMRect): number => box.left + box.width / 2;

export const numbersStyled = async (root: HTMLElement, ground: string): Promise<void> => {
  const on = colourOf(root, ground);
  const steps = stepsOf(root);
  const rows = root.querySelectorAll('tbody tr');
  const numbered = steps.filter(({ number }) => number !== null);
  await expect(numbered).toHaveLength(steps.length > NUMBERS ? 1 : steps.length);
  await expect(numbered.filter(({ bar }) => bar.hasAttribute('data-marked'))).toHaveLength(1);
  for (const [i, { bar, number }] of steps.entries()) {
    if (number === null) continue;
    const isMarked = bar.hasAttribute('data-marked');
    const style = getComputedStyle(number);
    const token = isMarked ? '--ui-color-text' : '--ui-color-muted';
    await expect(style.color).toBe(colourOf(root, token));
    await expect(contrastOn(style.color, on)).toBeGreaterThanOrEqual(4.5);
    await expect(style.fontWeight).toBe(isMarked ? '500' : '400');
    await expect(style.fontSize).toBe('13px');
    await expect(style.fontVariantNumeric).toBe('tabular-nums');
    await expect(
      Math.abs(centre(textBox(number)) - centre(bar.getBoundingClientRect())),
    ).toBeLessThan(1);
    const cell = rows[i]?.querySelector('td')?.textContent?.trim();
    if (isMarked) await expect(number.textContent).toBe(cell);
    else await expect(number.textContent).toMatch(/^\d+(\.\d+)?$/);
  }
};

const covers = (a: DOMRect, b: DOMRect): boolean =>
  a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

export const numbersFit = async (root: HTMLElement): Promise<void> => {
  const boxes: DOMRect[] = [];
  for (const { step, number } of stepsOf(root)) {
    if (number === null) continue;
    const column = step.getBoundingClientRect();
    const box = textBox(number);
    await expect(box.left).toBeGreaterThanOrEqual(column.left - 0.5);
    await expect(box.right).toBeLessThanOrEqual(column.right + 0.5);
    await expect(boxes.filter((other) => covers(other, box))).toHaveLength(0);
    boxes.push(box);
  }
};

export const numbersPlaced = async (root: HTMLElement): Promise<void> => {
  const line = root.querySelector('[data-part="target"]')?.getBoundingClientRect();
  const plot = root.querySelector('[data-part="plot"]') as Element;
  const height = plot.getBoundingClientRect().height - 1;
  for (const { bar, number } of stepsOf(root)) {
    if (number === null) continue;
    const box = number.getBoundingClientRect();
    const top = bar.getBoundingClientRect().top;
    let next = top;
    if (line !== undefined) {
      await expect(line.top <= box.top || line.top >= box.bottom).toBe(true);
      const above = Math.round(((top - line.top) / height) * 100);
      if (above > 0 && above < NEAR) next = line.top;
    }
    await expect(next - box.bottom).toBeCloseTo(5, 0);
  }
};
