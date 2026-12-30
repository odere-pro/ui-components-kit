import { field, passwordShow } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import Field from '../Field.svelte';
import { tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { showsRing } from '@odere-pro/ui-components-kit-test-kit/focus-ring.ts';
import { filledLook } from '@odere-pro/ui-components-kit-test-kit/filled-line.ts';
import { gapBetween, reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import {
  controlOf,
  disabledLook,
  focused,
  invalidLook,
  look,
  partOf,
  type Play,
} from '../../../test/form-control.ts';

const { fixtures } = field;

export default {
  title: 'Components/Forms/Field (text input)',
  id: 'components-field',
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
    await invalidLook(play);
    await expect(controlOf(play.canvasElement)).toHaveAccessibleDescription(
      'Invalid. A branch name has no spaces. Use a hyphen. Letters, numbers and hyphens',
    );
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
    await expect(control).toHaveValue('');
    await expect(control.getBoundingClientRect().height).toBe(34);
  },
};

export const PasswordShow = {
  args: fixtures.passwordShow,
  play: async ({ canvasElement }: Play) => {
    passwordShow.bindPasswordShows(canvasElement);
    const control = controlOf(canvasElement);
    const button = partOf(canvasElement, 'show');
    const [box, place] = [control.getBoundingClientRect(), button.getBoundingClientRect()];
    await expect([place.width, place.height]).toEqual([24, 24]);
    await expect([place.top - box.top, box.right - place.right]).toEqual([5, 5]);
    await expect(button).toHaveAccessibleName('Show password');
    await showsRing(button);
    await userEvent.type(control, 'blue-lamp-7');
    await expect(control).toHaveAttribute('type', 'password');
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(control).toHaveAttribute('type', 'text');
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(control).toHaveValue('blue-lamp-7');
    button.blur();
  },
};

export const LabelHidden = {
  args: fixtures.labelHidden,
  play: async ({ canvasElement }: Play) => {
    const control = controlOf(canvasElement);
    await expect(control).toHaveAccessibleName('Pieces of the wool blanket');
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
    await expect(controlOf(play.canvasElement)).toBeRequired();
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
    await filledLook(play.canvasElement);
  },
};

export const FilledInvalid = {
  args: fixtures.filledInvalid,
  play: async (play: Play) => {
    await invalidLook(play);
    await filledLook(play.canvasElement);
  },
};

export const Long = {
  args: fixtures.long,
  play: async (play: Play) => {
    await reflowsAt(play.canvasElement, 320);
    await invalidLook(play);
  },
};
