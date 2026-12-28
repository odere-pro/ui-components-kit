import { expect } from 'storybook/test';
import { firstOf, tokenRgb } from './computed.ts';
import { gapBetween } from './layout.ts';

const wordsOf = (element: Element): string =>
  (element.textContent ?? '').replace(/\s+/g, ' ').trim();

const shownBefore = (line: Element): Element => {
  let before = line.previousElementSibling;
  while (before?.matches('[hidden], script, .ui-visually-hidden'))
    before = before.previousElementSibling;
  return before ?? line;
};

export const filledLook = async (canvas: HTMLElement): Promise<void> => {
  const line = firstOf<HTMLElement>(canvas, '[data-part="filled"]');
  const root = line.parentElement ?? canvas;
  const texts = [...root.children].filter(
    (child): child is HTMLElement =>
      child instanceof HTMLElement && child.matches('p:not([hidden])'),
  );
  const isGroup = root.matches('fieldset');
  const control = isGroup ? root : firstOf<HTMLElement>(root, '[data-part="control"]');
  await expect(line).toBeVisible();
  await expect(control).toHaveAccessibleDescription(texts.map(wordsOf).join(' '));
  await expect(texts.map(({ dataset }) => dataset.part)).toEqual(
    ['message', 'filled', 'help'].filter((part) =>
      texts.some((text) => text.dataset.part === part),
    ),
  );
  const [icon, words] = [firstOf<SVGElement>(line, 'svg'), firstOf<HTMLElement>(line, 'span')];
  const muted = tokenRgb('--ui-color-muted');
  await expect(getComputedStyle(line).fontSize).toBe('13px');
  for (const part of [line, icon, words]) await expect(getComputedStyle(part).color).toBe(muted);
  await expect(icon).toHaveAttribute('aria-hidden', 'true');
  await expect(icon.getBoundingClientRect().width).toBe(16);
  await expect(words.getBoundingClientRect().left - icon.getBoundingClientRect().right).toBe(5);
  const before = shownBefore(line);
  await expect(gapBetween(before, line)).toBe(isGroup && !before.matches('p') ? 0 : 5);
  for (const [index, text] of texts.slice(1).entries())
    await expect(gapBetween(texts[index] ?? text, text)).toBe(5);
};
