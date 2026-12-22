import { expect } from 'storybook/test';

export const paragraphs = [
  'The first paragraph of the section. It holds enough words to show the measure of a line of body text on a wide screen.',
  'The second paragraph of the section.',
];

export const gapBetween = (upper: Element, lower: Element): number =>
  Math.round(lower.getBoundingClientRect().top - upper.getBoundingClientRect().bottom);

export const reflowsAt = async (root: HTMLElement, width: number): Promise<void> => {
  root.style.inlineSize = `${String(width)}px`;
  await expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
  for (const element of root.querySelectorAll('*'))
    await expect(element.getBoundingClientRect().right).toBeLessThanOrEqual(
      root.getBoundingClientRect().right + 0.5,
    );
};
