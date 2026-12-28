import { expect, waitFor } from 'storybook/test';
import { tokenRgb } from './computed.ts';

const fillOf = (element: Element): string => getComputedStyle(element).backgroundColor;

const quietFillBeside = (button: HTMLElement): string => {
  const probe = document.createElement('i');
  probe.style.background = 'var(--ui-color-fill-quiet)';
  button.after(probe);
  const fill = fillOf(probe);
  probe.remove();
  return fill;
};

export const fillsWithInk = (button: HTMLElement): Promise<void> =>
  waitFor(async () => {
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(fillOf(button)).toBe(tokenRgb('--ui-color-text'));
    await expect(getComputedStyle(button).color).toBe(tokenRgb('--ui-color-page'));
  });

export const looksQuiet = (button: HTMLElement): boolean =>
  fillOf(button) === quietFillBeside(button);

export const fillsQuiet = async (button: HTMLElement): Promise<void> => {
  await waitFor(() => expect(button).toHaveAttribute('aria-expanded', 'false'));
  const quiet = quietFillBeside(button);
  await waitFor(() => expect(fillOf(button)).toBe(quiet));
};
