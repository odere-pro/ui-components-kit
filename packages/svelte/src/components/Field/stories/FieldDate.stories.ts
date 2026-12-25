import { field } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import Field from '../Field.svelte';
import { reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import {
  controlOf,
  disabledLook,
  invalidLook,
  look,
  type Play,
} from '../../../test/form-control.ts';

const { fixtures } = field;

export default {
  title: 'Components/Forms/Field (date and time input)',
  id: 'components-field-date',
  component: Field,
};

export const Default = {
  args: fixtures.date,
  play: async (play: Play) => {
    await look(play);
    await expect(controlOf(play.canvasElement)).toHaveValue('2026-12-24');
  },
};

export const Time = {
  args: fixtures.time,
  play: async (play: Play) => {
    await look(play);
    await expect(controlOf(play.canvasElement)).toHaveValue('09:30');
  },
};

export const DatetimeLocal = {
  args: fixtures.datetimeLocal,
  play: async (play: Play) => {
    await reflowsAt(play.canvasElement, 320);
    await look(play);
    await expect(controlOf(play.canvasElement)).toHaveValue('2026-12-24T17:00');
  },
};

export const Invalid = {
  args: {
    ...fixtures.date,
    value: '2026-11-30',
    invalidLabel: 'Invalid.',
    message: 'The report starts in December. Choose 1 December 2026 or later.',
  },
  play: async (play: Play) => {
    await invalidLook(play);
    const { validity } = controlOf(play.canvasElement) as HTMLInputElement;
    await expect(validity.rangeUnderflow).toBe(true);
  },
};

export const Required = {
  args: { ...fixtures.date, value: '', label: 'First day (required)', required: true },
  play: async (play: Play) => {
    await look(play);
    const { validity } = controlOf(play.canvasElement) as HTMLInputElement;
    await expect(validity.valueMissing).toBe(true);
  },
};

export const Disabled = {
  args: { ...fixtures.date, disabled: true },
  play: async (play: Play) => {
    await look(play);
    await disabledLook(play);
  },
};
