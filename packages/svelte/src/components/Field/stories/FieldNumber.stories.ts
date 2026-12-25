import { field } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import Field from '../Field.svelte';
import {
  controlOf,
  disabledLook,
  invalidLook,
  look,
  type Play,
} from '../../../test/form-control.ts';

const validityOf = ({ canvasElement }: Play) =>
  (controlOf(canvasElement) as HTMLInputElement).validity;

export default {
  title: 'Components/Forms/Field (number input)',
  id: 'components-field-number',
  component: Field,
};

export const Default = {
  args: field.fixtures.number,
  play: async (play: Play) => {
    await look(play);
    await expect(controlOf(play.canvasElement)).toHaveRole('spinbutton');
    await expect(controlOf(play.canvasElement)).toHaveAccessibleDescription('1 to 8');
  },
};

export const Limits = {
  args: {
    label: 'Orders to check, in percent',
    name: 'share',
    type: 'number',
    value: '25',
    min: '5',
    max: '100',
    step: '5',
    help: '5 to 100, in steps of 5',
  },
  play: async (play: Play) => {
    await look(play);
    const control = controlOf(play.canvasElement) as HTMLInputElement;
    for (const [value, problem] of [
      ['0', 'rangeUnderflow'],
      ['105', 'rangeOverflow'],
      ['27', 'stepMismatch'],
    ] as const) {
      await userEvent.clear(control);
      await userEvent.type(control, value);
      await expect(validityOf(play)[problem], value).toBe(true);
    }
    await userEvent.clear(control);
    await userEvent.type(control, '25');
    await expect(validityOf(play).valid).toBe(true);
    control.blur();
  },
};

export const Invalid = {
  args: {
    ...field.fixtures.number,
    value: '12',
    invalidLabel: 'Invalid.',
    message: 'This plan has 8 agents. Write 8 or less.',
  },
  play: invalidLook,
};

export const Required = {
  args: {
    ...field.fixtures.number,
    value: '',
    label: 'Agents at the same time (required)',
    required: true,
  },
  play: async (play: Play) => {
    await look(play);
    await expect(validityOf(play).valueMissing).toBe(true);
  },
};

export const Disabled = {
  args: { ...field.fixtures.number, disabled: true },
  play: async (play: Play) => {
    await look(play);
    await disabledLook(play);
  },
};
