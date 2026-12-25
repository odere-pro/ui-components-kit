import { field } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import Field from '../Field.svelte';
import {
  controlOf,
  disabledLook,
  invalidLook,
  look,
  type Play,
} from '../../../test/form-control.ts';

const { searchType } = field.fixtures;

export default {
  title: 'Components/Forms/Field (search input)',
  id: 'components-field-search',
  component: Field,
};

export const Default = {
  args: searchType,
  play: async (play: Play) => {
    await look(play);
    await expect(controlOf(play.canvasElement)).toHaveRole('searchbox');
  },
};

export const Invalid = {
  args: {
    ...searchType,
    value: 'r',
    invalidLabel: 'Invalid.',
    message: 'Write 3 letters or more.',
  },
  play: invalidLook,
};

export const Required = {
  args: { ...searchType, value: '', label: 'Name of the run (required)', required: true },
  play: async (play: Play) => {
    await look(play);
    await expect(controlOf(play.canvasElement)).toBeRequired();
  },
};

export const Disabled = {
  args: { ...searchType, disabled: true },
  play: async (play: Play) => {
    await look(play);
    await disabledLook(play);
  },
};
