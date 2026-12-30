import { fileChoice, fileField } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import FileField from './FileField.svelte';
import { colourOf } from '@odere-pro/ui-components-kit-test-kit/colour.ts';
import { tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import {
  controlOf,
  disabledLook,
  invalidLook,
  look,
  tabbed,
  type Play,
} from '../../test/form-control.ts';

const { fixtures } = fileField;
const EDGE = '--ui-color-subtle';
const flush = { padding: '0px' };

const buttonLook = async ({ canvasElement }: Play) => {
  const button = getComputedStyle(controlOf(canvasElement), '::file-selector-button');
  await expect(button.height).toBe('32px');
  await expect(button.paddingLeft).toBe('12px');
  await expect(button.marginRight).toBe('8px');
  await expect(button.backgroundColor).toBe(colourOf(canvasElement, '--ui-color-fill-quiet'));
  await expect(button.color).toBe(tokenRgb('--ui-color-text'));
  await expect(button.fontWeight).toBe('450');
  await expect(button.fontFamily).toMatch(/^Geist\b/);
};

export default {
  title: 'Components/Forms/FileField (file input)',
  id: 'components-file-field',
  component: FileField,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    await look(play, EDGE, flush);
    await buttonLook(play);
    await tabbed(play);
    const control = controlOf(play.canvasElement) as HTMLInputElement;
    await expect(control).toHaveAccessibleDescription('A CSV file of 5 MB or less');
    await userEvent.upload(control, new File(['store'], 'orders.csv', { type: 'text/csv' }));
    await expect([...(control.files ?? [])].map(({ name }) => name)).toEqual(['orders.csv']);
    control.blur();
  },
};

export const Multiple = {
  args: fixtures.multiple,
  play: async (play: Play) => {
    await look(play, EDGE, flush);
    await expect(controlOf(play.canvasElement)).toHaveAttribute('multiple');
  },
};

export const DropLabel = {
  args: fixtures.dropLabel,
  play: async ({ canvasElement }: Play) => {
    fileChoice.bindFileChoices(canvasElement);
    const control = controlOf(canvasElement) as HTMLInputElement;
    const box = control.parentElement as HTMLElement;
    const heard: string[][] = [];
    const hear = (event: Event) => {
      const { files, refused } = (event as CustomEvent<fileChoice.FileChoice>).detail;
      heard.push([...files, ...refused].map(({ name }) => name));
    };
    canvasElement.addEventListener('chooseFiles', hear);
    const drag = (type: string, names: string[]) => {
      const dataTransfer = new DataTransfer();
      names.forEach((name) => dataTransfer.items.add(new File(['store'], name)));
      box.dispatchEvent(new DragEvent(type, { dataTransfer, bubbles: true, cancelable: true }));
    };
    const style = getComputedStyle(box);
    await expect([style.borderTopStyle, style.borderTopWidth]).toEqual(['dashed', '1px']);
    await expect([style.borderTopLeftRadius, style.paddingTop]).toEqual(['13px', '13px']);
    await expect(style.borderTopColor).toBe(tokenRgb(EDGE));
    drag('dragover', ['orders.csv']);
    await expect(style.borderTopStyle).toBe('solid');
    await expect(style.backgroundColor).toBe(colourOf(canvasElement, '--ui-color-fill-quiet'));
    drag('dragleave', []);
    await expect(style.borderTopStyle).toBe('dashed');
    drag('drop', ['shelf.png']);
    await expect(control.files).toHaveLength(0);
    drag('drop', ['shelf.png', 'orders.csv']);
    await expect([...(control.files ?? [])].map(({ name }) => name)).toEqual(['orders.csv']);
    await expect(heard).toEqual([['shelf.png'], ['orders.csv', 'shelf.png']]);
    canvasElement.removeEventListener('chooseFiles', hear);
  },
};

export const Invalid = {
  args: fixtures.invalid,
  play: async (play: Play) => {
    await invalidLook(play, flush);
    await expect(controlOf(play.canvasElement)).toBeInvalid();
    await expect(controlOf(play.canvasElement)).toHaveAccessibleDescription(
      'Invalid. Choose a CSV file. A CSV file of 5 MB or less',
    );
  },
};

export const Required = {
  args: fixtures.required,
  play: async (play: Play) => {
    await look(play, EDGE, flush);
    await expect(controlOf(play.canvasElement).checkValidity()).toBe(false);
  },
};

export const Disabled = {
  args: fixtures.disabled,
  play: async (play: Play) => {
    await look(play, EDGE, flush);
    await disabledLook(play);
    await buttonLook(play);
  },
};

export const Long = {
  args: fixtures.long,
  play: async (play: Play) => {
    await reflowsAt(play.canvasElement, 320);
    await invalidLook(play, flush);
  },
};
