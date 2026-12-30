import { expect, userEvent } from 'storybook/test';
import { firstOf, tokenRgb } from './computed.ts';
import { showsRing } from './focus-ring.ts';

const barOf = (canvas: HTMLElement) => firstOf<HTMLProgressElement>(canvas, 'progress');

const middleOf = (element: Element): number => {
  const { top, bottom } = element.getBoundingClientRect();
  return (top + bottom) / 2;
};

export const over = (rgba: string, ground: number[]): number[] => {
  const [r = 0, g = 0, b = 0, alpha = 1] = (rgba.match(/[\d.]+/g) ?? []).map(Number);
  return [r, g, b].map((value, index) => alpha * value + (1 - alpha) * (ground[index] ?? 0));
};

export const barWords = async (canvas: HTMLElement): Promise<void> => {
  const label = firstOf<HTMLLabelElement>(canvas, 'label');
  const labelStyle = getComputedStyle(label);
  await expect(labelStyle.fontSize).toBe('13px');
  await expect(labelStyle.lineHeight).toBe('21px');
  await expect(labelStyle.color).toBe(tokenRgb('--ui-color-muted'));
  const track = barOf(canvas).getBoundingClientRect();
  await expect(track.top - label.getBoundingClientRect().bottom).toBe(8);
  const out = firstOf<HTMLElement>(canvas, '[data-ui-progress-text]');
  const outStyle = getComputedStyle(out);
  await expect(outStyle.fontSize).toBe('13px');
  await expect(outStyle.color).toBe(tokenRgb('--ui-color-text'));
  await expect(outStyle.fontVariantNumeric).toBe('tabular-nums');
  await expect(out).toHaveAttribute('aria-hidden', 'true');
  await expect(getComputedStyle(barOf(canvas)).borderTopLeftRadius).toBe('0px');
  await expect(barOf(canvas)).toHaveAccessibleName(label.textContent ?? '');
};

export const noKnownEnd = async (canvas: HTMLElement, height: number): Promise<void> => {
  const bar = barOf(canvas);
  await expect(bar.position).toBe(-1);
  await expect(bar.getBoundingClientRect().height).toBe(height);
  const style = getComputedStyle(bar);
  await expect(style.backgroundImage).toContain(tokenRgb('--ui-color-text'));
  await expect(style.backgroundSize).toBe('24px 100%');
  await expect(style.animationIterationCount).toBe('1');
  await expect(bar).toHaveAttribute('aria-valuetext', 'Reading');
};

export const stopsWork = async (canvas: HTMLElement): Promise<void> => {
  const button = firstOf<HTMLButtonElement>(canvas, 'button');
  const text = firstOf<HTMLElement>(canvas, '[data-ui-progress-text]');
  const box = button.getBoundingClientRect();
  await expect(Math.abs(middleOf(button) - middleOf(barOf(canvas)))).toBeLessThanOrEqual(0.5);
  await expect(box.height).toBe(34);
  await expect(box.left - text.getBoundingClientRect().right).toBe(8);
  await expect(button).toHaveAccessibleDescription(
    firstOf<HTMLElement>(canvas, 'label').textContent ?? '',
  );
  await showsRing(button);
  const heard: string[] = [];
  const hear = (event: Event) => heard.push(event.type);
  canvas.addEventListener('stop', hear);
  await userEvent.click(button);
  canvas.removeEventListener('stop', hear);
  await expect(heard).toEqual(['stop']);
  button.blur();
};
