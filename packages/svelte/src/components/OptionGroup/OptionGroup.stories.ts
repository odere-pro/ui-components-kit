import { optionGroup } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import OptionGroup from './OptionGroup.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { filledLook } from '@odere-pro/ui-components-kit-test-kit/filled-line.ts';
import { reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import {
  checkedValues,
  disabledLook,
  groupLook,
  groupOf,
  inputsOf,
  messageLook,
} from '../../test/choice-group.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = optionGroup.fixtures;

export default {
  title: 'Compositions/Forms/OptionGroup',
  id: 'components-option-group',
  component: OptionGroup,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement: canvas }: Play) => {
    await groupLook(canvas);
    await expect(groupOf(canvas)).toHaveAccessibleDescription(fixtures.default.help);
    const [day, week, month] = inputsOf(canvas);
    await expect(checkedValues(canvas)).toEqual(['week']);
    await userEvent.tab();
    await expect(week).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(month).toHaveFocus();
    await expect(checkedValues(canvas)).toEqual(['month']);
    await userEvent.keyboard('{ArrowDown}');
    await expect(day).toHaveFocus();
    await userEvent.click(firstOf(canvas, 'label:nth-of-type(2) > span'));
    await expect(checkedValues(canvas)).toEqual(['week']);
    week?.blur();
  },
};

export const NoChoice = {
  args: fixtures.noChoice,
  play: async ({ canvasElement: canvas }: Play) => {
    await groupLook(canvas);
    await expect(checkedValues(canvas)).toEqual([]);
  },
};

export const Required = {
  args: fixtures.required,
  play: async ({ canvasElement: canvas }: Play) => {
    await groupLook(canvas);
    await expect(groupOf(canvas)).toHaveRole('radiogroup');
    await expect(groupOf(canvas)).toBeRequired();
    for (const input of inputsOf(canvas)) await expect(input).toBeRequired();
  },
};

export const Invalid = {
  args: fixtures.invalid,
  play: async ({ canvasElement: canvas }: Play) => {
    await groupLook(canvas);
    await messageLook(canvas);
    await expect(groupOf(canvas)).toBeInvalid();
    for (const input of inputsOf(canvas))
      await expect(getComputedStyle(input).borderTopColor).toBe(tokenRgb('--ui-color-subtle'));
  },
};

export const Disabled = {
  args: fixtures.disabled,
  play: async ({ canvasElement: canvas }: Play) => {
    await groupLook(canvas);
    await disabledLook(canvas);
  },
};

export const DisabledOption = {
  args: fixtures.disabledOption,
  play: async ({ canvasElement: canvas }: Play) => {
    await groupLook(canvas);
    const states = inputsOf(canvas).map(({ disabled }) => disabled);
    await expect(states).toEqual([true, false, false]);
    await expect(getComputedStyle(firstOf(canvas, 'legend')).opacity).toBe('1');
  },
};

export const Filled = {
  args: fixtures.filled,
  play: async ({ canvasElement: canvas }: Play) => {
    await groupLook(canvas);
    await filledLook(canvas);
  },
};

export const Long = {
  args: fixtures.long,
  play: async ({ canvasElement: canvas }: Play) => {
    await reflowsAt(canvas, 320);
    await groupLook(canvas);
    await messageLook(canvas);
  },
};
