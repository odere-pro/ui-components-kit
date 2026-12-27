import { expect } from 'storybook/test';
import { firstOf, ruleOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';

type Play = { canvasElement: HTMLElement };

export const box = (root: HTMLElement) => firstOf<HTMLButtonElement>(root, 'button');

export const control = async ({ canvasElement }: Play) => {
  const style = getComputedStyle(box(canvasElement));
  await expect(style.minHeight).toBe('34px');
  await expect(style.borderTopLeftRadius).toBe('8px');
  await expect(style.borderTopWidth).toBe('1px');
  await expect(style.paddingLeft).toBe('12px');
  await expect(style.fontSize).toBe('16px');
  await expect(style.fontWeight).toBe('450');
  await expect(style.lineHeight).toBe('26px');
  await expect(style.fontFamily).toMatch(/^Geist\b/);
  await expect(box(canvasElement).getBoundingClientRect().height).toBeGreaterThanOrEqual(34);
};

export const quiet = async (play: Play) => {
  await control(play);
  const style = getComputedStyle(box(play.canvasElement));
  await expect(style.color).toBe(tokenRgb('--ui-color-text'));
  await expect(style.backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
  await expect(style.borderTopColor).toBe('rgba(0, 0, 0, 0)');
};

export const inkFill = async (play: Play) => {
  await control(play);
  const style = getComputedStyle(box(play.canvasElement));
  await expect(style.backgroundColor).toBe(tokenRgb('--ui-color-text'));
  await expect(style.color).toBe(tokenRgb('--ui-color-page'));
  await expect(style.printColorAdjust).toBe('exact');
  for (const selector of [
    '.ui-button[aria-pressed="true"]:hover:not(:disabled)',
    '.ui-button[aria-pressed="true"]:active:not(:disabled)',
  ]) {
    const rule = ruleOf(selector);
    await expect(rule.background).toBe('var(--ui-color-text)');
    await expect(rule.color).toBe('var(--ui-color-page)');
    await expect(rule.filter).toBe('');
  }
};

export const seal = async (play: Play) => {
  const style = getComputedStyle(box(play.canvasElement));
  await expect(style.backgroundColor).toBe(tokenRgb('--ui-color-seal'));
  await expect(style.color).toBe(tokenRgb('--ui-color-on-seal'));
  await expect(style.printColorAdjust).toBe('exact');
};

export const large = async ({ canvasElement }: Play) => {
  const style = getComputedStyle(box(canvasElement));
  await expect(style.minHeight).toBe('55px');
  await expect(style.borderTopLeftRadius).toBe('13px');
  await expect(style.paddingLeft).toBe('20px');
  await expect(style.columnGap).toBe('13px');
};

export const square = async ({ canvasElement }: Play, size: number, icon: number) => {
  const root = box(canvasElement).getBoundingClientRect();
  await expect([root.width, root.height]).toEqual([size, size]);
  const drawing = firstOf<SVGElement>(canvasElement, 'button > svg').getBoundingClientRect();
  await expect(drawing.width).toBe(icon);
  await expect(drawing.x - root.x).toBe((size - icon) / 2);
  await expect(drawing.y - root.y).toBe((size - icon) / 2);
  const label = firstOf(canvasElement, 'button > span');
  await expect(getComputedStyle(label).clipPath).toBe('inset(50%)');
  await expect(box(canvasElement)).toHaveAccessibleName(label.textContent);
};
