import { select } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import Select from './Select.svelte';
import { filledLook } from '@odere-pro/ui-components-kit-test-kit/filled-line.ts';
import { reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import {
  chevronLook,
  controlOf,
  disabledLook,
  focused,
  invalidLook,
  look,
  partOf,
  type Play,
} from '../../test/form-control.ts';

const { fixtures } = select;

export default {
  title: 'Components/Forms/Select',
  id: 'components-select',
  component: Select,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    await look(play);
    await chevronLook(play);
    await focused(play);
    const control = controlOf(play.canvasElement);
    await userEvent.selectOptions(control, 'small');
    await expect(control).toHaveValue('small');
    await userEvent.selectOptions(control, 'default');
    control.blur();
  },
};

export const Help = {
  args: fixtures.help,
  play: async (play: Play) => {
    await look(play);
    await expect(controlOf(play.canvasElement)).toHaveValue('small');
    await expect(controlOf(play.canvasElement)).toHaveAccessibleDescription(
      'The next run of the agent uses it.',
    );
  },
};

export const Invalid = {
  args: fixtures.invalid,
  play: async (play: Play) => {
    await invalidLook(play);
    await expect(controlOf(play.canvasElement)).toBeInvalid();
    await expect(controlOf(play.canvasElement)).toHaveAccessibleDescription(
      'Invalid. Choose the store of the report. The report counts the orders of this store.',
    );
  },
};

export const LabelHidden = {
  args: fixtures.labelHidden,
  play: async ({ canvasElement }: Play) => {
    const control = controlOf(canvasElement);
    await expect(control).toHaveAccessibleName('Store of order 2184');
    await expect(partOf(canvasElement, 'label').getBoundingClientRect().width).toBeLessThanOrEqual(
      1,
    );
    const root = partOf(canvasElement, 'root').getBoundingClientRect();
    await expect(root.height).toBe(34);
    await expect(control.getBoundingClientRect().top).toBe(root.top);
  },
};

export const Required = {
  args: fixtures.required,
  play: async (play: Play) => {
    await look(play);
    const control = controlOf(play.canvasElement);
    await expect(control).toBeRequired();
    await expect(control.checkValidity()).toBe(false);
  },
};

export const Disabled = {
  args: fixtures.disabled,
  play: async (play: Play) => {
    await look(play);
    await disabledLook(play);
  },
};

export const Filled = {
  args: fixtures.filled,
  play: async (play: Play) => {
    await look(play);
    await chevronLook(play);
    await filledLook(play.canvasElement);
  },
};

export const Long = {
  args: fixtures.long,
  play: async (play: Play) => {
    await reflowsAt(play.canvasElement, 320);
    await look(play);
    const control = controlOf(play.canvasElement);
    await expect(control.scrollHeight).toBeLessThanOrEqual(control.clientHeight);
  },
};
