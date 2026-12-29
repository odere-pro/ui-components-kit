import { multiSelect, multiSelectPanel } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, within } from 'storybook/test';
import MultiSelect from './MultiSelect.tsx';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { filledLook } from '@odere-pro/ui-components-kit-test-kit/filled-line.ts';
import { reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { stopComponentScripts } from '../../test/component-scripts.ts';
import {
  chevronLook,
  controlOf,
  disabledLook,
  focused,
  invalidLook,
  look,
  partOf,
  type Play,
} from '../../test/form-control.ts';

const { fixtures } = multiSelect;

const bound = async (canvas: HTMLElement) => {
  await document.fonts.ready;
  stopComponentScripts();
  multiSelectPanel.bindMultiSelects(canvas);
  canvas.style.cssText += 'min-block-size: 377px; max-inline-size: 420px; padding: 21px';
};

const opened = async (canvas: HTMLElement) => {
  await userEvent.click(controlOf(canvas));
  const panel = partOf(canvas, 'panel');
  await settled(panel);
  await expect(controlOf(canvas)).toHaveAttribute('aria-expanded', 'true');
  return panel;
};

const inkLook = async (canvas: HTMLElement, edge: string) => {
  const style = getComputedStyle(controlOf(canvas));
  await expect(style.backgroundColor).toBe(tokenRgb('--ui-color-text'));
  for (const part of ['summary', 'chevron'])
    await expect(getComputedStyle(partOf(canvas, part)).color).toBe(tokenRgb('--ui-color-page'));
  await expect(style.borderTopWidth).toBe('1px');
  await expect(style.borderTopColor).toBe(tokenRgb(edge));
};

const closedLook = async (canvas: HTMLElement) => {
  const control = controlOf(canvas);
  await expect(control).toHaveAttribute('aria-expanded', 'false');
  await expect(getComputedStyle(control).backgroundColor).toBe('rgba(0, 0, 0, 0)');
  await expect(getComputedStyle(control).color).toBe(tokenRgb('--ui-color-text'));
};

const ringLook = async (canvas: HTMLElement) => {
  const control = controlOf(canvas);
  await expect(control).toHaveFocus();
  await expect(control).toHaveAttribute('aria-expanded', 'true');
  const style = getComputedStyle(control);
  await expect(style.outlineStyle).toBe('solid');
  await expect(style.outlineWidth).toBe('2px');
  await expect(style.outlineOffset).toBe('2px');
  await expect(style.outlineColor).toBe(tokenRgb('--ui-color-focus'));
};

export default {
  title: 'Compositions/Forms/MultiSelect',
  id: 'components-multi-select',
  component: MultiSelect,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    const { canvasElement } = play;
    await bound(canvasElement);
    await look(play);
    await chevronLook(play);
    const trigger = controlOf(canvasElement);
    await expect(trigger).toHaveAccessibleName('Stores 2 stores');
    const panel = await opened(canvasElement);
    await expect(within(canvasElement).getByRole('group', { name: 'Stores' })).toBe(panel);
    const style = getComputedStyle(panel);
    await expect(style.backgroundColor).toBe(tokenRgb('--ui-color-surface'));
    await expect(style.borderTopColor).toBe(tokenRgb('--ui-color-line'));
    await expect([style.paddingTop, style.paddingLeft]).toEqual(['12px', '12px']);
    await expect(style.animationName).toBe('ui-layer-open');
    const [box, button] = [panel, trigger].map((part) => part.getBoundingClientRect());
    await expect((box?.top ?? 0) - (button?.bottom ?? 0)).toBe(8);
    await expect(box?.left).toBe(button?.left);
    await expect(box?.width).toBe(button?.width);
    await expect(firstOf(panel, 'input')).toHaveFocus();
    await inkLook(canvasElement, '--ui-color-subtle');
    await expect(trigger.getBoundingClientRect().height).toBe(34);
    await expect(getComputedStyle(trigger).paddingLeft).toBe('12px');
  },
};

export const Empty = {
  args: fixtures.empty,
  play: async (play: Play) => {
    const { canvasElement } = play;
    await bound(canvasElement);
    await look(play);
    await focused(play);
    await expect(controlOf(canvasElement)).toHaveAccessibleName('Stores No store');
  },
};

export const One = {
  args: fixtures.one,
  play: async (play: Play) => {
    await bound(play.canvasElement);
    await look(play);
    await expect(controlOf(play.canvasElement).textContent?.trim()).toBe('South');
    await expect(controlOf(play.canvasElement)).toHaveAccessibleDescription(
      'The report counts the orders of these stores.',
    );
  },
};

export const Invalid = {
  args: fixtures.invalid,
  play: async (play: Play) => {
    await bound(play.canvasElement);
    await invalidLook(play);
    await expect(controlOf(play.canvasElement)).toHaveAccessibleDescription(
      'Invalid. Choose 1 store or more. The report counts the orders of these stores.',
    );
  },
};

export const InvalidOpen = {
  args: fixtures.invalid,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    const panel = await opened(canvasElement);
    await inkLook(canvasElement, '--ui-color-agent-error');
    await expect(panel).toBeVisible();
  },
};

export const Required = {
  args: fixtures.required,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    const form = document.createElement('form');
    form.id = 'multi-select-required';
    canvasElement.append(form);
    for (const box of canvasElement.querySelectorAll('input')) box.setAttribute('form', form.id);
    await expect(form.reportValidity()).toBe(false);
    const panel = partOf(canvasElement, 'panel');
    await settled(panel);
    await expect(panel).toBeVisible();
    await expect(firstOf(panel, 'input')).toHaveFocus();
    await userEvent.keyboard(' ');
    await expect(form.reportValidity()).toBe(true);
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
  play: async (play: Play) => {
    const { canvasElement } = play;
    await bound(canvasElement);
    await reflowsAt(canvasElement, 320);
    canvasElement.style.inlineSize = '100%';
    const trigger = controlOf(canvasElement);
    const summary = partOf(canvasElement, 'summary');
    await expect(summary.scrollWidth).toBeLessThanOrEqual(summary.clientWidth);
    await expect(summary.clientHeight).toBeGreaterThan(26);
    await expect(trigger.getBoundingClientRect().height).toBe(summary.clientHeight + 8);
    const panel = await opened(canvasElement);
    const box = panel.getBoundingClientRect();
    await expect(box.width).toBeLessThanOrEqual(420);
    await expect(box.right).toBeLessThanOrEqual(document.documentElement.offsetWidth - 8);
    await expect(panel.scrollWidth).toBe(panel.clientWidth);
  },
};

export const Keyboard = {
  args: fixtures.empty,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    const [trigger, panel] = [controlOf(canvasElement), partOf(canvasElement, 'panel')];
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    const boxes = [...panel.querySelectorAll('input')];
    await expect(boxes[0]).toHaveFocus();
    await userEvent.keyboard(' ');
    await expect(trigger.textContent?.trim()).toBe('North');
    await userEvent.tab();
    await userEvent.keyboard(' ');
    await expect(trigger.textContent?.trim()).toBe('2 stores');
    await userEvent.keyboard('{Escape}');
    await expect(panel).not.toBeVisible();
    await expect(trigger).toHaveFocus();
    await closedLook(canvasElement);
    await userEvent.keyboard('{Enter}');
    await expect(boxes[0]).toHaveFocus();
    await userEvent.tab({ shift: true });
    await ringLook(canvasElement);
    await userEvent.keyboard('{Escape}');
    await expect(panel).not.toBeVisible();
    await closedLook(canvasElement);
    await expect(trigger).toHaveFocus();
    await expect(new Set(boxes.filter(({ checked }) => checked).map(({ value }) => value))).toEqual(
      new Set(['north', 'south']),
    );
  },
};

export const AtTheEnd = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    canvasElement.style.paddingBlockStart = 'calc(100vh - 144px)';
    const panel = await opened(canvasElement);
    const [box, trigger] = [panel, controlOf(canvasElement)].map((part) =>
      part.getBoundingClientRect(),
    );
    await expect(panel.dataset.side).toBe('above');
    await expect((trigger?.top ?? 0) - (box?.bottom ?? 0)).toBe(8);
    await expect(box?.top).toBeGreaterThanOrEqual(8);
  },
};
