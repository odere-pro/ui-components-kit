import { checkbox } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import Checkbox from './Checkbox.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { mediaRuleOf } from '@odere-pro/ui-components-kit-test-kit/motion.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = checkbox.fixtures;
const boxOf = (root: HTMLElement) => firstOf<HTMLInputElement>(root, 'input');
const checkOf = (root: HTMLElement) => firstOf<SVGElement>(root, 'svg');

const look = async ({ canvasElement }: Play) => {
  const root = firstOf<HTMLElement>(canvasElement, '.ui-checkbox');
  const box = boxOf(canvasElement);
  const text = firstOf<HTMLElement>(root, '[data-part="label"]');
  await settled(box);
  const place = box.getBoundingClientRect();
  await expect([place.width, place.height]).toEqual([16, 16]);
  await expect(place.top - root.getBoundingClientRect().top).toBe(9);
  await expect(text.getBoundingClientRect().left - place.right).toBe(8);
  await expect(root.getBoundingClientRect().height).toBeGreaterThanOrEqual(34);
  await expect(getComputedStyle(box).borderTopLeftRadius).toBe('3px');
  await expect(getComputedStyle(root).fontSize).toBe('16px');
  await expect(box).toHaveAccessibleName(text.textContent ?? '');
  const ink = tokenRgb('--ui-color-text');
  const style = getComputedStyle(box);
  await expect(style.backgroundColor).toBe(box.checked ? ink : 'rgba(0, 0, 0, 0)');
  await expect(style.borderTopColor).toBe(box.checked ? ink : tokenRgb('--ui-color-subtle'));
  const check = getComputedStyle(checkOf(canvasElement));
  await expect(check.visibility).toBe(box.checked ? 'visible' : 'hidden');
  await expect(check.color).toBe(tokenRgb('--ui-color-page'));
  await expect(checkOf(canvasElement).getBoundingClientRect()).toEqual(place);
};

export default {
  title: 'Components/Forms/Checkbox',
  id: 'components-checkbox',
  component: Checkbox,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    await look(play);
    const box = boxOf(play.canvasElement);
    await userEvent.tab();
    await expect(box).toHaveFocus();
    const style = getComputedStyle(box);
    await expect(style.outlineStyle).toBe('solid');
    await expect(style.outlineWidth).toBe('2px');
    await expect(style.outlineOffset).toBe('2px');
    await expect(style.outlineColor).toBe(tokenRgb('--ui-color-focus'));
    await userEvent.keyboard(' ');
    await expect(box).toBeChecked();
    await look(play);
    await userEvent.click(firstOf(play.canvasElement, '[data-part="label"]'));
    await expect(box).not.toBeChecked();
    await look(play);
    box.blur();
  },
};

export const Checked = {
  args: fixtures.checked,
  play: async (play: Play) => {
    await expect(boxOf(play.canvasElement)).toBeChecked();
    await look(play);
    await expect(getComputedStyle(boxOf(play.canvasElement)).printColorAdjust).toBe('exact');
    const forced = mediaRuleOf('forced-colors: active', '.ui-checkbox > input');
    await expect(forced.appearance).toBe('auto');
  },
};

export const Required = {
  args: fixtures.required,
  play: async (play: Play) => {
    await look(play);
    await expect(boxOf(play.canvasElement)).toBeRequired();
  },
};

export const Disabled = {
  args: fixtures.disabled,
  play: async (play: Play) => {
    await look(play);
    await expect(boxOf(play.canvasElement)).toBeDisabled();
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
