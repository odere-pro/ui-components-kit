import { tooltip, tooltipHint } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import Tooltip from '../Tooltip.svelte';
import { firstOf, ruleOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import Button from '../../Button/Button.svelte';
import { stopComponentScripts } from '../../../test/component-scripts.ts';

type Play = { canvasElement: HTMLElement };

const { fixtures } = tooltip;
const buttonWith = (label: string) => ({ default: { component: Button, props: { label } } });
const controlOf = (canvas: HTMLElement) =>
  firstOf<HTMLButtonElement>(canvas, '.ui-tooltip > button');
const hintOf = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, '[role="tooltip"]');

const bound = async (canvas: HTMLElement) => {
  await document.fonts.ready;
  stopComponentScripts();
  canvas.style.minBlockSize = '144px';
  canvas.style.paddingInline = '21px';
  tooltipHint.bindTooltips(canvas);
  await expect(hintOf(canvas)).not.toBeVisible();
  await expect(controlOf(canvas)).toHaveAccessibleDescription(hintOf(canvas).textContent ?? '');
};

const hovered = async (canvas: HTMLElement) => {
  await bound(canvas);
  await userEvent.hover(controlOf(canvas));
  const hint = hintOf(canvas);
  await expect(hint).toBeVisible();
  const [box, control] = [hint.getBoundingClientRect(), controlOf(canvas).getBoundingClientRect()];
  await expect([box.top - control.bottom, box.left - control.left]).toEqual([8, 0]);
  return hint;
};

export default {
  title: 'Components/Overlays/Tooltip',
  id: 'components-tooltip',
  component: Tooltip,
};

export const Default = {
  args: { ...fixtures.default, slots: buttonWith('Copy') },
  play: async ({ canvasElement }: Play) => {
    const hint = await hovered(canvasElement);
    const style = getComputedStyle(hint);
    await expect(style.backgroundColor).toBe(tokenRgb('--ui-color-surface'));
    await expect(style.color).toBe(tokenRgb('--ui-color-text'));
    await expect(style.borderTopColor).toBe(tokenRgb('--ui-color-line'));
    await expect([style.paddingTop, style.paddingLeft]).toEqual(['4px', '7px']);
    await expect([style.borderTopLeftRadius, style.fontSize]).toEqual(['5px', '13px']);
    await expect(hint.getBoundingClientRect().height).toBe(31);
    await expect(ruleOf('[data-mode="print"] .ui-tooltip > [role="tooltip"]').display).toBe('none');
  },
};

export const Long = {
  args: { ...fixtures.long, slots: buttonWith('Run again') },
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    const hint = await hovered(canvasElement);
    const { width, right } = hint.getBoundingClientRect();
    await expect(width).toBeLessThanOrEqual(288);
    await expect(right).toBeLessThanOrEqual(document.documentElement.offsetWidth - 8);
    await expect(hint.scrollWidth).toBe(hint.clientWidth);
  },
};

export const Keyboard = {
  args: { ...fixtures.default, slots: buttonWith('Copy') },
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    const hint = hintOf(canvasElement);
    await userEvent.tab();
    await expect(controlOf(canvasElement)).toHaveFocus();
    await expect(hint).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect(hint).not.toBeVisible();
    await expect(controlOf(canvasElement)).toHaveFocus();
    await userEvent.tab();
    await userEvent.tab({ shift: true });
    await expect(hint).toBeVisible();
  },
};

export const PointerOnTheHint = {
  args: { ...fixtures.default, slots: buttonWith('Copy') },
  play: async ({ canvasElement }: Play) => {
    const hint = await hovered(canvasElement);
    const { left, top } = hint.getBoundingClientRect();
    for (const above of [1, 4, 7])
      await expect(document.elementFromPoint(left + 5, top - above)).toBe(hint);
    await userEvent.hover(hint);
    await expect(hint).toBeVisible();
    await userEvent.unhover(hint);
    await expect(hint).not.toBeVisible();
  },
};
