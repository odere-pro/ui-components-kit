import { expect, userEvent } from 'storybook/test';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { gapBetween } from '@odere-pro/ui-components-kit-test-kit/layout.ts';

export type Play = { canvasElement: HTMLElement };
export type Control =
  HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | HTMLButtonElement;

type Size = { height?: number; padding?: string };

export const partOf = (root: HTMLElement, part: string) =>
  firstOf<HTMLElement>(root, `[data-part="${part}"]`);
export const controlOf = (root: HTMLElement) => partOf(root, 'control') as Control;

export const look = async (
  { canvasElement }: Play,
  edge = '--ui-color-subtle',
  { height = 34, padding = '12px' }: Size = {},
) => {
  const control = controlOf(canvasElement);
  const label = firstOf<HTMLLabelElement>(canvasElement, 'label');
  const style = getComputedStyle(control);
  await expect(control.getBoundingClientRect().height).toBe(height);
  await expect(style.paddingLeft).toBe(padding);
  await expect(style.borderTopWidth).toBe('1px');
  await expect(style.borderTopColor).toBe(tokenRgb(edge));
  await expect(style.borderTopLeftRadius).toBe('8px');
  await expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)');
  await expect(style.color).toBe(tokenRgb('--ui-color-text'));
  await expect(style.fontSize).toBe('16px');
  await expect(style.fontFamily).toMatch(/^Geist\b/);
  await expect(gapBetween(label, control)).toBe(8);
  await expect(getComputedStyle(label).textTransform).toBe('uppercase');
  await expect(getComputedStyle(label).fontWeight).toBe('500');
  await expect(control).toHaveAccessibleName(
    new RegExp(`^${label.textContent ?? ''}`.replace(/[()]/g, '\\$&')),
  );
};

export const focused = async ({ canvasElement }: Play) => {
  const control = controlOf(canvasElement);
  await userEvent.click(firstOf(canvasElement, 'label'));
  await expect(control).toHaveFocus();
  control.blur();
  await tabbed({ canvasElement });
};

export const tabbed = async ({ canvasElement }: Play) => {
  const control = controlOf(canvasElement);
  await userEvent.tab();
  await expect(control).toHaveFocus();
  const style = getComputedStyle(control);
  await expect(style.outlineStyle).toBe('solid');
  await expect(style.outlineWidth).toBe('2px');
  await expect(style.outlineOffset).toBe('2px');
  await expect(style.outlineColor).toBe(tokenRgb('--ui-color-focus'));
  control.blur();
};

export const invalidLook = async (play: Play, size: Size = {}) => {
  await look(play, '--ui-color-agent-error', size);
  const control = controlOf(play.canvasElement);
  const message = partOf(play.canvasElement, 'message');
  await expect(gapBetween(control, message)).toBe(5);
  await expect(getComputedStyle(message).color).toBe(tokenRgb('--ui-color-text'));
  await expect(getComputedStyle(partOf(message, 'word')).fontWeight).toBe('500');
  const icon = firstOf<SVGElement>(message, 'svg');
  await expect(icon).toHaveAttribute('aria-hidden', 'true');
  await expect(icon.getBoundingClientRect().width).toBe(16);
  await expect(getComputedStyle(icon).color).toBe(tokenRgb('--ui-color-agent-error'));
};

export const disabledLook = async ({ canvasElement }: Play) => {
  await expect(controlOf(canvasElement)).toBeDisabled();
  for (const part of ['label', '[data-part="box"]'])
    await expect(getComputedStyle(firstOf(canvasElement, part)).opacity).toBe('0.4');
};

export const chevronLook = async ({ canvasElement }: Play) => {
  const control = controlOf(canvasElement);
  const place = firstOf<SVGElement>(
    partOf(canvasElement, 'chevron'),
    'svg',
  ).getBoundingClientRect();
  await expect(place.width).toBe(16);
  await expect(control.getBoundingClientRect().right - place.right).toBe(13);
  await expect(getComputedStyle(control).paddingRight).toBe('36px');
};
