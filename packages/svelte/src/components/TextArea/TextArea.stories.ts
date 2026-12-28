import { textArea } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import TextArea from './TextArea.svelte';
import { filledLook } from '@odere-pro/ui-components-kit-test-kit/filled-line.ts';
import { reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import {
  controlOf,
  disabledLook,
  focused,
  invalidLook,
  look,
  type Play,
} from '../../test/form-control.ts';

const { fixtures } = textArea;
const EDGE = '--ui-color-subtle';
const heightOf = (rows: number) => ({ height: 34 + 26 * (rows - 1) });

export default {
  title: 'Components/Forms/TextArea (multi-line input)',
  id: 'components-text-area',
  component: TextArea,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    await look(play, EDGE, heightOf(3));
    await focused(play);
    await expect(controlOf(play.canvasElement)).toHaveAccessibleDescription(
      'The agent reads this before each run.',
    );
  },
};

export const Rows = {
  args: fixtures.rows,
  play: async (play: Play) => {
    await look(play, EDGE, heightOf(2));
    const control = controlOf(play.canvasElement);
    await expect(control).toHaveStyle({ resize: 'none' });
    await userEvent.type(control, '1{Enter}2{Enter}3{Enter}4');
    await look(play, EDGE, heightOf(4));
    await userEvent.clear(control);
    await look(play, EDGE, heightOf(2));
    control.blur();
  },
};

export const Invalid = {
  args: fixtures.invalid,
  play: async (play: Play) => {
    await invalidLook(play, heightOf(3));
    await expect(controlOf(play.canvasElement)).toBeInvalid();
    await expect(controlOf(play.canvasElement)).toHaveAccessibleDescription(
      'Invalid. Write 1 question or more. The agent reads this before each run.',
    );
  },
};

export const Required = {
  args: fixtures.required,
  play: async (play: Play) => {
    await look(play, EDGE, heightOf(3));
    await expect(controlOf(play.canvasElement)).toBeRequired();
  },
};

export const Disabled = {
  args: fixtures.disabled,
  play: async (play: Play) => {
    await look(play, EDGE, heightOf(3));
    await disabledLook(play);
  },
};

export const Filled = {
  args: fixtures.filled,
  play: async (play: Play) => {
    await look(play, EDGE, heightOf(3));
    await filledLook(play.canvasElement);
  },
};

export const Long = {
  args: fixtures.long,
  play: async ({ canvasElement }: Play) => {
    await reflowsAt(canvasElement, 320);
    const control = controlOf(canvasElement);
    await expect(control.clientHeight).toBeGreaterThan(130);
    await expect(control.scrollHeight).toBeLessThanOrEqual(control.clientHeight);
    await expect(control.scrollWidth).toBeLessThanOrEqual(control.clientWidth);
  },
};
