import { expect } from 'storybook/test';

export const paragraphs = [
  'The first paragraph of the section. It holds enough words to show the measure of a line of body text on a wide screen.',
  'The second paragraph of the section.',
];

export const longText = 'The store sends each order on the day that the customer pays for it. '
  .repeat(6)
  .trim();

export const gapBetween = (upper: Element, lower: Element): number =>
  Math.round(lower.getBoundingClientRect().top - upper.getBoundingClientRect().bottom);

export const textNodesOf = (element: Element): string[] =>
  [...element.childNodes]
    .filter((node) => node.nodeType === Node.TEXT_NODE)
    .map((node) => node.nodeValue ?? '')
    .filter((text) => text !== '');

export const reflowsAt = async (root: HTMLElement, width: number): Promise<void> => {
  root.style.inlineSize = `${String(width)}px`;
  await expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
  for (const element of root.querySelectorAll('*'))
    await expect(element.getBoundingClientRect().right).toBeLessThanOrEqual(
      root.getBoundingClientRect().right + 0.5,
    );
};

export const takesTextWidth = async (
  canvas: HTMLElement,
  root: string,
  blocks: readonly string[] = ['p:not(.ui-kicker)', 'ul', 'blockquote'],
): Promise<void> => {
  canvas.style.inlineSize = '1280px';
  const box = canvas.querySelector<HTMLElement>(root);
  if (box === null) throw new Error(`no ${root}`);
  const widths = (): (number | undefined)[] =>
    blocks.map((block) => box.querySelector(`:scope > ${block}`)?.getBoundingClientRect().width);
  const full = box.getBoundingClientRect().width;
  await expect(full).toBeGreaterThan(672);
  await expect(widths()).toEqual(blocks.map(() => full));
  canvas.style.setProperty('--ui-width-text', 'var(--ui-width-measure)');
  await expect(widths()).toEqual(blocks.map(() => 672));
  canvas.style.removeProperty('--ui-width-text');
};
