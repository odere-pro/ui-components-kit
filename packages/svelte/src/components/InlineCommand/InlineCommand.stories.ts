import { copy, inlineCommand } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import { contrastOn } from '@odere-pro/ui-components-kit-test-kit/colour.ts';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { stopComponentScripts } from '../../test/component-scripts.ts';
import InlineCommand from './InlineCommand.svelte';

type Play = { canvasElement: HTMLElement };

const { fixtures } = inlineCommand;
const written: string[] = [];
const accepting: copy.TextWriter = { writeText: async (text) => void written.push(text) };
const refusing: copy.TextWriter = { writeText: () => Promise.reject(new Error('denied')) };

const button = (canvas: HTMLElement) =>
  firstOf<HTMLButtonElement>(canvas, 'button.ui-inline-command');
const part = (canvas: HTMLElement, name: string) =>
  firstOf<HTMLElement>(canvas, `[data-part="${name}"]`);
const heightOf = (canvas: HTMLElement) => canvas.getBoundingClientRect().height;
const shownIcons = (canvas: HTMLElement) =>
  [...part(canvas, 'icon').querySelectorAll('svg')].map((icon) => icon.checkVisibility());

const bound = async (canvas: HTMLElement, writer: copy.TextWriter) => {
  stopComponentScripts();
  copy.bindInlineCommands(canvas, writer, { resetMs: 60_000, frame: (run) => run() });
  await expect(button(canvas)).toHaveAttribute('type', 'button');
  await expect(shownIcons(canvas)).toEqual([false, false]);
};

const looks = async (canvas: HTMLElement) => {
  const style = getComputedStyle(part(canvas, 'command'));
  const around = getComputedStyle(canvas);
  const ground = tokenRgb('--ui-color-page');
  await expect(style.fontFamily).toBe(around.fontFamily);
  await expect(style.fontSize).toBe(around.fontSize);
  await expect(style.fontStyle).toBe('italic');
  await expect(style.color).toBe(tokenRgb('--ui-color-code-option'));
  await expect(contrastOn(style.color, ground)).toBeGreaterThanOrEqual(4.5);
  await expect(style.textDecorationStyle).toBe('dotted');
  await expect(style.textDecorationThickness).toBe('1px');
  await expect(style.textUnderlineOffset).toBe('3px');
  await expect(style.textDecorationColor).toBe(tokenRgb('--ui-color-subtle'));
  await expect(contrastOn(style.textDecorationColor, ground)).toBeGreaterThanOrEqual(3);
  await expect(getComputedStyle(button(canvas)).cursor).toBe('copy');
};

export default {
  title: 'Components/Actions/InlineCommand',
  id: 'components-inlinecommand',
  component: InlineCommand,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement, accepting);
    await looks(canvasElement);
    await expect(button(canvasElement)).toHaveAccessibleName('Copy make check');
    await userEvent.tab();
    await expect(button(canvasElement)).toHaveFocus();
    const style = getComputedStyle(button(canvasElement));
    await expect(style.outlineWidth).toBe('2px');
    await expect(style.outlineColor).toBe(tokenRgb('--ui-color-focus'));
    await expect(style.borderTopLeftRadius).toBe('5px');
    await userEvent.keyboard('{Enter}');
    await expect(written.at(-1)).toBe('make check');
    await expect(button(canvasElement)).toHaveFocus();
    button(canvasElement).blur();
  },
};

export const Long = {
  args: fixtures.long,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement, accepting);
    canvasElement.style.inlineSize = '320px';
    button(canvasElement).before('First run ');
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(320);
    await userEvent.click(button(canvasElement));
    await expect(written.at(-1)).toBe(fixtures.long?.command);
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(320);
  },
};

export const Copied = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement, accepting);
    const after = document.createElement('span');
    after.textContent = ' before each commit';
    button(canvasElement).before('Run ');
    part(canvasElement, 'live').after(after);
    const height = heightOf(canvasElement);
    const { left } = after.getBoundingClientRect();
    await expect(height).toBe(parseFloat(getComputedStyle(canvasElement).lineHeight));
    await userEvent.click(button(canvasElement));
    await expect(part(canvasElement, 'live')).toHaveTextContent('Copied');
    await expect(part(canvasElement, 'result')).toBeEmptyDOMElement();
    await expect(shownIcons(canvasElement)).toEqual([true, false]);
    await expect(heightOf(canvasElement)).toBe(height);
    await expect(after.getBoundingClientRect().left).toBe(left);
    const icon = firstOf(canvasElement, '[data-part="icon"] > svg').getBoundingClientRect();
    const command = part(canvasElement, 'command').getBoundingClientRect();
    await expect(icon.width).toBe(16);
    await expect(Math.round(icon.left - command.right)).toBe(5);
    await expect(icon.top).toBeGreaterThanOrEqual(canvasElement.getBoundingClientRect().top);
    await expect(icon.bottom).toBeLessThanOrEqual(canvasElement.getBoundingClientRect().bottom);
  },
};

export const WriteRefused = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement, refusing);
    await userEvent.click(button(canvasElement));
    await expect(part(canvasElement, 'live')).toHaveTextContent('Error: Select the text');
    await expect(part(canvasElement, 'result')).toBeVisible();
    await expect(part(canvasElement, 'result')).toHaveTextContent('Error: Select the text');
    await expect(shownIcons(canvasElement)).toEqual([false, true]);
    await expect(getComputedStyle(part(canvasElement, 'result')).color).toBe(
      tokenRgb('--ui-color-text'),
    );
    await expect(button(canvasElement)).toHaveFocus();
  },
};
