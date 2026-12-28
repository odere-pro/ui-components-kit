import { checkboxGroup } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import CheckboxGroup from './CheckboxGroup.svelte';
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

const fixtures = checkboxGroup.fixtures;

export default {
  title: 'Compositions/Forms/CheckboxGroup',
  id: 'components-checkbox-group',
  component: CheckboxGroup,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement: canvas }: Play) => {
    await groupLook(canvas);
    await expect(groupOf(canvas)).toHaveAccessibleDescription(fixtures.default.help);
    const [first, second] = inputsOf(canvas);
    await expect(checkedValues(canvas)).toEqual(['store-1', 'store-3']);
    await userEvent.tab();
    await expect(first).toHaveFocus();
    await userEvent.tab();
    await expect(second).toHaveFocus();
    await userEvent.keyboard(' ');
    await expect(checkedValues(canvas)).toEqual(['store-1', 'store-2', 'store-3']);
    await userEvent.click(firstOf(canvas, 'label:nth-of-type(2) > span'));
    await expect(checkedValues(canvas)).toEqual(['store-1', 'store-3']);
    second?.blur();
  },
};

export const NoChoice = {
  args: fixtures.noChoice,
  play: async ({ canvasElement: canvas }: Play) => {
    await groupLook(canvas);
    await expect(checkedValues(canvas)).toEqual([]);
  },
};

export const Invalid = {
  args: fixtures.invalid,
  play: async ({ canvasElement: canvas }: Play) => {
    await groupLook(canvas);
    await messageLook(canvas);
    for (const input of inputsOf(canvas)) {
      await expect(input).not.toBeRequired();
      await expect(getComputedStyle(input).borderTopColor).toBe(tokenRgb('--ui-color-subtle'));
    }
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
