import { option } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import Option from './Option.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { mediaRuleOf } from '@odere-pro/ui-components-kit-test-kit/motion.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = option.fixtures;
const controlOf = (root: HTMLElement) => firstOf<HTMLInputElement>(root, 'input');

const look = async ({ canvasElement }: Play) => {
  const root = firstOf<HTMLElement>(canvasElement, '.ui-option');
  const control = controlOf(canvasElement);
  const text = firstOf<HTMLElement>(root, '[data-part="label"]');
  await settled(control);
  const place = control.getBoundingClientRect();
  await expect([place.width, place.height]).toEqual([16, 16]);
  await expect(place.top - root.getBoundingClientRect().top).toBe(9);
  await expect(text.getBoundingClientRect().left - place.right).toBe(8);
  await expect(root.getBoundingClientRect().height).toBeGreaterThanOrEqual(34);
  await expect(getComputedStyle(root).fontSize).toBe('16px');
  await expect(control).toHaveAccessibleName(text.textContent ?? '');
  const style = getComputedStyle(control);
  await expect(style.borderTopLeftRadius).toBe('50%');
  await expect(style.borderTopWidth).toBe(control.checked ? '4px' : '1px');
  await expect(style.borderTopColor).toBe(
    tokenRgb(control.checked ? '--ui-color-text' : '--ui-color-subtle'),
  );
  await expect(style.backgroundColor).toBe(
    control.checked ? tokenRgb('--ui-color-page') : 'rgba(0, 0, 0, 0)',
  );
};

export default {
  title: 'Components/Forms/Option',
  id: 'components-option',
  component: Option,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    await look(play);
    const control = controlOf(play.canvasElement);
    await userEvent.tab();
    await expect(control).toHaveFocus();
    const style = getComputedStyle(control);
    await expect(style.outlineStyle).toBe('solid');
    await expect(style.outlineWidth).toBe('2px');
    await expect(style.outlineOffset).toBe('2px');
    await expect(style.outlineColor).toBe(tokenRgb('--ui-color-focus'));
    control.blur();
  },
};

export const Checked = {
  args: fixtures.checked,
  play: async (play: Play) => {
    await expect(controlOf(play.canvasElement)).toBeChecked();
    await look(play);
    await expect(getComputedStyle(controlOf(play.canvasElement)).printColorAdjust).toBe('exact');
    const forced = mediaRuleOf('forced-colors: active', '.ui-option > input');
    await expect(forced.appearance).toBe('auto');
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
    await expect(getComputedStyle(firstOf(play.canvasElement, 'label')).opacity).toBe('0.4');
  },
};

export const Long = {
  args: fixtures.long,
  play: async (play: Play) => {
    await reflowsAt(play.canvasElement, 320);
    await look(play);
    const height = firstOf(play.canvasElement, 'label').getBoundingClientRect().height;
    await expect(height).toBeGreaterThan(34);
  },
};
