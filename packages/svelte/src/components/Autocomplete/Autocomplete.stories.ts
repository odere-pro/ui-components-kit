import { autocomplete, autocompleteList } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, within } from 'storybook/test';
import Autocomplete from './Autocomplete.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { filledLook } from '@odere-pro/ui-components-kit-test-kit/filled-line.ts';
import { reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { nextFrame, settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { stopComponentScripts } from '../../test/component-scripts.ts';
import {
  controlOf,
  disabledLook,
  focused,
  invalidLook,
  look,
  partOf,
  type Play,
} from '../../test/form-control.ts';

const { fixtures } = autocomplete;

const bound = async (canvas: HTMLElement) => {
  await document.fonts.ready;
  stopComponentScripts();
  autocompleteList.bindAutocompletes(canvas);
  canvas.style.cssText += 'min-block-size: 610px; max-inline-size: 420px; padding: 21px';
  return { input: controlOf(canvas) as HTMLInputElement, panel: partOf(canvas, 'panel') };
};

const shown = (canvas: HTMLElement) =>
  within(canvas)
    .queryAllByRole('option')
    .map(({ textContent }) => textContent);
const markedOf = (input: HTMLInputElement) =>
  firstOf<HTMLElement>(document.body, `#${input.getAttribute('aria-activedescendant')}`);
const statusOf = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, '[role="status"]');

export default {
  title: 'Components/Forms/Autocomplete',
  id: 'components-autocomplete',
  component: Autocomplete,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    const { canvasElement } = play;
    const { input, panel } = await bound(canvasElement);
    await look(play);
    await expect(input).toHaveAttribute('role', 'combobox');
    await userEvent.type(input, 'koping');
    await expect(getComputedStyle(input).outlineStyle).toBe('solid');
    await userEvent.keyboard('{ArrowDown}');
    await settled(panel);
    await expect(shown(canvasElement)).toEqual(['Jönköping', 'Linköping', 'Norrköping']);
    const option = markedOf(input);
    await expect(option).toHaveAttribute('aria-selected', 'true');
    await expect(option).toHaveTextContent('Jönköping');
    await expect(input).toHaveFocus();
    await expect(input).toHaveAttribute('aria-expanded', 'true');
    await expect(getComputedStyle(option).outlineColor).toBe(tokenRgb('--ui-color-focus'));
    await expect(getComputedStyle(option).outlineStyle).toBe('solid');
    await expect(getComputedStyle(input).outlineStyle).toBe('none');
    await expect(getComputedStyle(input).borderTopColor).toBe(tokenRgb('--ui-color-subtle'));
    await expect(option.getBoundingClientRect().height).toBe(34);
    const style = getComputedStyle(panel);
    await expect(style.backgroundColor).toBe(tokenRgb('--ui-color-surface'));
    await expect(style.animationName).toBe('ui-layer-open');
    const [box, control] = [panel, input].map((part) => part.getBoundingClientRect());
    await expect((box?.top ?? 0) - (control?.bottom ?? 0)).toBe(8);
    await expect([box?.left, box?.width]).toEqual([control?.left, control?.width]);
    await nextFrame();
    await expect(statusOf(canvasElement)).toHaveTextContent('Cities in the list: 3');
  },
};

export const Value = {
  args: fixtures.value,
  play: async (play: Play) => {
    const { input } = await bound(play.canvasElement);
    await look(play);
    await expect(input).toHaveValue('Malmö');
    await userEvent.keyboard('{Escape}');
    await focused({ canvasElement: play.canvasElement });
  },
};

export const NoMatch = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const { input, panel } = await bound(canvasElement);
    await userEvent.type(input, 'xyz');
    await settled(panel);
    const empty = partOf(canvasElement, 'empty');
    await expect(empty).toBeVisible();
    await expect(empty.getBoundingClientRect().height).toBe(34);
    await expect(getComputedStyle(empty).color).toBe(tokenRgb('--ui-color-muted'));
    await expect(input).toHaveAttribute('aria-expanded', 'false');
    await nextFrame();
    await expect(statusOf(canvasElement)).toHaveTextContent('No city of the list matches.');
  },
};

export const OptionsOnly = {
  args: fixtures.optionsOnly,
  play: async (play: Play) => {
    const { canvasElement } = play;
    const { input, panel } = await bound(canvasElement);
    await look(play);
    await userEvent.type(input, 'Rome');
    await userEvent.tab();
    await expect(panel).not.toBeVisible();
    await invalidLook(play);
    await expect(input).toBeInvalid();
    await expect(input).toHaveAccessibleDescription('Invalid. Choose a city of the list.');
    await nextFrame();
    await expect(statusOf(canvasElement)).toHaveTextContent('Invalid. Choose a city of the list.');
  },
};

export const Corrected = {
  tags: ['visual-none'],
  args: fixtures.optionsOnly,
  play: async (play: Play) => {
    const { input } = await bound(play.canvasElement);
    await userEvent.type(input, 'Rome');
    await userEvent.tab();
    await userEvent.clear(input);
    await userEvent.type(input, 'orebro');
    await userEvent.tab();
    await expect(input).toHaveValue('Örebro');
    await expect(input).toBeValid();
    await look(play);
  },
};

export const Invalid = {
  args: fixtures.invalid,
  play: async (play: Play) => {
    const { input } = await bound(play.canvasElement);
    await invalidLook(play);
    await expect(input).toBeRequired();
    await expect(input).toHaveAccessibleDescription(
      'Invalid. Write the city of the store. The report goes to this city.',
    );
  },
};

export const Required = {
  args: fixtures.required,
  play: async (play: Play) => {
    const { input } = await bound(play.canvasElement);
    await look(play);
    await expect(input).toBeRequired();
    await expect(input.checkValidity()).toBe(false);
  },
};

export const Disabled = {
  args: fixtures.disabled,
  play: async (play: Play) => {
    await bound(play.canvasElement);
    await look(play);
    await disabledLook(play);
  },
};

export const Filled = {
  args: fixtures.filled,
  play: async (play: Play) => {
    await bound(play.canvasElement);
    await look(play);
    await filledLook(play.canvasElement);
  },
};

export const Long = {
  args: fixtures.long,
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    const { input, panel } = await bound(canvasElement);
    await reflowsAt(canvasElement, 320);
    canvasElement.style.inlineSize = '100%';
    await userEvent.click(input);
    await settled(panel);
    const box = panel.getBoundingClientRect();
    await expect(box.right).toBeLessThanOrEqual(document.documentElement.offsetWidth - 8);
    await expect(box.bottom).toBeLessThanOrEqual(document.documentElement.clientHeight - 8);
    await expect(panel.scrollWidth).toBe(panel.clientWidth);
    await expect(shown(canvasElement)).toHaveLength(11);
  },
};

export const Keyboard = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const { input, panel } = await bound(canvasElement);
    input.focus();
    await userEvent.keyboard('{ArrowUp}');
    await expect(markedOf(input)).toHaveTextContent('Västerås');
    await userEvent.keyboard('{ArrowDown}');
    await expect(markedOf(input)).toHaveTextContent('Göteborg');
    await userEvent.keyboard('{Escape}');
    await expect(panel).not.toBeVisible();
    await expect(input).toHaveFocus();
    await userEvent.keyboard('upp{ArrowDown}{Enter}');
    await expect(input).toHaveValue('Uppsala');
    await expect(panel).not.toBeVisible();
  },
};

export const Press = {
  tags: ['visual-none'],
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const { input, panel } = await bound(canvasElement);
    await userEvent.click(input);
    await settled(panel);
    await userEvent.click(within(canvasElement).getByRole('option', { name: 'Stockholm' }));
    await expect(input).toHaveValue('Stockholm');
    await expect(input).toHaveFocus();
    await expect(panel).not.toBeVisible();
    await userEvent.click(input);
    await userEvent.click(canvasElement);
    await expect(panel).not.toBeVisible();
  },
};

export const AtTheEnd = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const { input, panel } = await bound(canvasElement);
    canvasElement.style.paddingBlockStart = 'calc(100vh - 144px)';
    await userEvent.type(input, 'koping');
    await settled(panel);
    const [box, control] = [panel, input].map((part) => part.getBoundingClientRect());
    await expect(panel.dataset.side).toBe('above');
    await expect((control?.top ?? 0) - (box?.bottom ?? 0)).toBe(8);
  },
};
