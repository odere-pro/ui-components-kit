import { buttonGroup, type ButtonProps } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import ButtonGroup from './ButtonGroup.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import GroupButtons from '../../test/GroupButtons.svelte';

type Play = { canvasElement: HTMLElement };

const fixtures = buttonGroup.fixtures;
const holding = (...buttons: ButtonProps[]) => ({
  slots: { default: { component: GroupButtons, props: { buttons } } },
});
const groupOf = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, '.ui-button-group');
const buttonsOf = (canvas: HTMLElement) => [
  ...groupOf(canvas).querySelectorAll<HTMLButtonElement>('button'),
];
const pressedIn = (canvas: HTMLElement) =>
  buttonsOf(canvas).map((button) => button.getAttribute('aria-pressed'));

const look = async (canvas: HTMLElement, gap: number) => {
  await expect(groupOf(canvas)).toHaveRole('group');
  const boxes = buttonsOf(canvas).map((button) => button.getBoundingClientRect());
  for (const [index, box] of boxes.slice(1).entries()) {
    const before = boxes[index] ?? box;
    const sameRow = box.top < before.bottom;
    await expect(Math.round(sameRow ? box.left - before.right : box.top - before.bottom)).toBe(gap);
  }
};

const eachHasATabStop = async (canvas: HTMLElement) => {
  for (const button of buttonsOf(canvas)) {
    await userEvent.tab();
    await expect(button).toHaveFocus();
  }
};

export default {
  title: 'Components/Actions/ButtonGroup',
  id: 'components-button-group',
  component: ButtonGroup,
};

export const Default = {
  args: {
    ...fixtures.default,
    ...holding(
      { label: 'Send the report', seal: true },
      { label: 'Save a draft' },
      { label: 'Cancel' },
    ),
  },
  play: async ({ canvasElement: canvas }: Play) => {
    await look(canvas, 8);
    await expect(groupOf(canvas)).toHaveAccessibleName(fixtures.default.label);
    await eachHasATabStop(canvas);
    buttonsOf(canvas).at(-1)?.blur();
  },
};

export const Pressed = {
  args: {
    ...fixtures.pressed,
    ...holding(
      { label: 'Store', pressed: true },
      { label: 'Day', pressed: false },
      { label: 'Total', pressed: true },
    ),
  },
  play: async ({ canvasElement: canvas }: Play) => {
    await look(canvas, 8);
    await expect(groupOf(canvas)).toHaveAccessibleName('Columns of the table');
    await expect(pressedIn(canvas)).toEqual(['true', 'false', 'true']);
    await eachHasATabStop(canvas);
    const [store, day, total] = buttonsOf(canvas);
    total?.blur();
    for (const on of [store, total])
      await expect(getComputedStyle(on ?? canvas).backgroundColor).toBe(
        tokenRgb('--ui-color-text'),
      );
    await expect(getComputedStyle(day ?? canvas).color).toBe(tokenRgb('--ui-color-text'));
  },
};

export const Large = {
  args: {
    ...fixtures.default,
    ...holding(
      { label: 'Send the report', large: true, seal: true },
      { label: 'Cancel', large: true },
    ),
  },
  play: async ({ canvasElement: canvas }: Play) => {
    await look(canvas, 13);
  },
};

export const Narrow = {
  args: {
    ...fixtures.default,
    ...holding(
      { label: 'Send the report to the team of each store', seal: true },
      { label: 'Save a draft' },
      { label: 'Cancel' },
    ),
  },
  play: async ({ canvasElement: canvas }: Play) => {
    await reflowsAt(canvas, 320);
    await look(canvas, 8);
    const rows = new Set(buttonsOf(canvas).map((button) => button.getBoundingClientRect().top));
    await expect(rows.size).toBe(2);
  },
};
