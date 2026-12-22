import { field } from '@odere-pro/core';
import { expect, userEvent } from 'storybook/test';
import Field from './Field.astro';
import { firstOf, tokenRgb } from '@odere-pro/test-kit/computed.ts';
import { gapBetween, reflowsAt } from '@odere-pro/test-kit/layout.ts';

type Play = { canvasElement: HTMLElement };
type Control = HTMLInputElement | HTMLSelectElement;

const fixtures = field.fixtures;
const partOf = (root: HTMLElement, part: string) =>
  firstOf<HTMLElement>(root, `[data-part="${part}"]`);
const controlOf = (root: HTMLElement) => partOf(root, 'control') as Control;

const look = async ({ canvasElement }: Play, edge = '--ui-color-subtle') => {
  const control = controlOf(canvasElement);
  const label = firstOf<HTMLLabelElement>(canvasElement, 'label');
  const style = getComputedStyle(control);
  await expect(control.getBoundingClientRect().height).toBe(34);
  await expect(style.paddingLeft).toBe('12px');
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
  await expect(control).toHaveAccessibleName(label.textContent ?? '');
};

const focused = async ({ canvasElement }: Play) => {
  const control = controlOf(canvasElement);
  await userEvent.click(firstOf(canvasElement, 'label'));
  await expect(control).toHaveFocus();
  control.blur();
  await userEvent.tab();
  await expect(control).toHaveFocus();
  const style = getComputedStyle(control);
  await expect(style.outlineStyle).toBe('solid');
  await expect(style.outlineWidth).toBe('2px');
  await expect(style.outlineOffset).toBe('2px');
  await expect(style.outlineColor).toBe(tokenRgb('--ui-color-focus'));
  control.blur();
};

const invalid = async (play: Play) => {
  await look(play, '--ui-color-agent-error');
  const control = controlOf(play.canvasElement);
  const message = partOf(play.canvasElement, 'message');
  await expect(control).toBeInvalid();
  await expect(gapBetween(control, message)).toBe(5);
  await expect(getComputedStyle(message).color).toBe(tokenRgb('--ui-color-text'));
  await expect(getComputedStyle(partOf(message, 'word')).fontWeight).toBe('500');
  const icon = firstOf<SVGElement>(message, 'svg');
  await expect(icon).toHaveAttribute('aria-hidden', 'true');
  await expect(icon.getBoundingClientRect().width).toBe(16);
  await expect(getComputedStyle(icon).color).toBe(tokenRgb('--ui-color-agent-error'));
};

export default {
  title: 'Components/Field',
  component: Field,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    await look(play);
    await focused(play);
    const help = partOf(play.canvasElement, 'help');
    await expect(gapBetween(controlOf(play.canvasElement), help)).toBe(5);
    await expect(getComputedStyle(help).color).toBe(tokenRgb('--ui-color-muted'));
    await expect(getComputedStyle(help).fontSize).toBe('13px');
    await expect(controlOf(play.canvasElement)).toHaveAccessibleDescription(
      'Shows on each message and change.',
    );
  },
};

export const Invalid = {
  args: fixtures.invalid,
  play: async (play: Play) => {
    await invalid(play);
    await expect(controlOf(play.canvasElement)).toHaveAccessibleDescription(
      'Invalid. A branch name has no spaces. Use a hyphen. Letters, numbers and hyphens',
    );
  },
};

export const Select = {
  args: fixtures.select,
  play: async (play: Play) => {
    await look(play);
    await focused(play);
    const control = controlOf(play.canvasElement);
    const chevron = firstOf<SVGElement>(partOf(play.canvasElement, 'chevron'), 'svg');
    const place = chevron.getBoundingClientRect();
    await expect(place.width).toBe(16);
    await expect(control.getBoundingClientRect().right - place.right).toBe(13);
    await expect(getComputedStyle(control).paddingRight).toBe('36px');
    await userEvent.selectOptions(control, 'small');
    await expect(control).toHaveValue('small');
    await userEvent.selectOptions(control, 'default');
    control.blur();
  },
};

export const Text = { args: fixtures.text, play: look };

export const Email = { args: fixtures.email, play: look };

export const Url = { args: fixtures.url, play: look };

export const Tel = { args: fixtures.tel, play: look };

export const Password = {
  args: fixtures.password,
  play: async ({ canvasElement }: Play) => {
    const control = controlOf(canvasElement);
    await expect(control).toHaveAttribute('type', 'password');
    await expect(control.getBoundingClientRect().height).toBe(34);
  },
};

export const Required = {
  args: fixtures.required,
  play: async (play: Play) => {
    await look(play);
    await expect(controlOf(play.canvasElement)).toBeRequired();
  },
};

export const Disabled = {
  args: fixtures.disabled,
  play: async (play: Play) => {
    await look(play);
    await expect(controlOf(play.canvasElement)).toBeDisabled();
    for (const part of ['label', '[data-part="box"]'])
      await expect(getComputedStyle(firstOf(play.canvasElement, part)).opacity).toBe('0.4');
  },
};

export const Long = {
  args: fixtures.long,
  play: async (play: Play) => {
    await reflowsAt(play.canvasElement, 320);
    await invalid(play);
  },
};
