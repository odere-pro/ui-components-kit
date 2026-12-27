import { slider, sliderValue } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import Slider from './Slider.svelte';
import { tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { filledLook } from '@odere-pro/ui-components-kit-test-kit/filled-line.ts';
import { gapBetween, reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { stopComponentScripts } from '../../test/component-scripts.ts';
import { controlOf, disabledLook, focused, partOf, type Play } from '../../test/form-control.ts';

const { fixtures } = slider;

const rangeOf = ({ canvasElement }: Play) => controlOf(canvasElement) as HTMLInputElement;

const look = async (play: Play, text: string) => {
  const { canvasElement } = play;
  stopComponentScripts();
  sliderValue.bindSliders(canvasElement);
  const control = rangeOf(play);
  const [label, value] = [partOf(canvasElement, 'label'), partOf(canvasElement, 'value')];
  await expect(control).toHaveRole('slider');
  await expect(control.getBoundingClientRect().height).toBe(34);
  await expect(gapBetween(label, control)).toBe(8);
  await expect(value).toHaveTextContent(text);
  await expect(getComputedStyle(value).fontSize).toBe('13px');
  await expect(getComputedStyle(value).color).toBe(tokenRgb('--ui-color-text'));
  await expect(value.getBoundingClientRect().top).toBe(label.getBoundingClientRect().top);
  await expect(value.getBoundingClientRect().right).toBe(control.getBoundingClientRect().right);
};

const moveTo = (control: HTMLInputElement, value: string) => {
  control.value = value;
  control.dispatchEvent(new Event('input', { bubbles: true }));
};

export default {
  title: 'Components/Forms/Slider (range input)',
  id: 'components-slider',
  component: Slider,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    await look(play, '4');
    await focused(play);
    const control = rangeOf(play);
    await expect(control).toHaveAccessibleName('Agents at the same time');
    await expect(control).toHaveAccessibleDescription('1 to 8');
    await expect(gapBetween(control, partOf(play.canvasElement, 'help'))).toBe(5);
    moveTo(control, '9');
    await expect(partOf(play.canvasElement, 'value')).toHaveTextContent('8');
    moveTo(control, '4');
  },
};

export const ValueLabel = {
  args: fixtures.valueLabel,
  play: async (play: Play) => {
    await look(play, '25% of the orders');
    const control = rangeOf(play);
    moveTo(control, '40');
    await expect(partOf(play.canvasElement, 'value')).toHaveTextContent('40% of the orders');
    await expect(control).toHaveAttribute('aria-valuetext', '40% of the orders');
    moveTo(control, '25');
  },
};

export const Step = {
  args: fixtures.step,
  play: async (play: Play) => {
    await look(play, '0.3');
    const control = rangeOf(play);
    control.stepUp();
    await expect(control).toHaveValue('0.4');
    control.stepDown();
  },
};

export const Disabled = {
  args: fixtures.disabled,
  play: async (play: Play) => {
    await look(play, '60');
    await disabledLook(play);
    await expect(getComputedStyle(partOf(play.canvasElement, 'value')).opacity).toBe('1');
  },
};

export const Filled = {
  args: fixtures.filled,
  play: async (play: Play) => {
    await look(play, '45% of the van');
    await filledLook(play.canvasElement);
  },
};

export const Long = {
  args: fixtures.long,
  play: async (play: Play) => {
    await reflowsAt(play.canvasElement, 320);
    await look(play, '100% of the late orders of the country');
  },
};
