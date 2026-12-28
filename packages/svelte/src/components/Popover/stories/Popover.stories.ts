import { popover, popoverPanel } from '@odere-pro/ui-components-kit-core';
import { info16 } from '@odere-pro/ui-components-kit-icons';
import { expect, userEvent } from 'storybook/test';
import Popover from '../Popover.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { mediaRuleOf } from '@odere-pro/ui-components-kit-test-kit/motion.ts';
import { nextFrame, settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { fillsQuiet, fillsWithInk } from '@odere-pro/ui-components-kit-test-kit/toggle.ts';
import PopoverForm from './PopoverForm.svelte';
import StoryIcon from '../../../test/StoryIcon.svelte';
import StoryText from '../../../test/StoryText.svelte';
import { stopComponentScripts } from '../../../test/component-scripts.ts';

type Play = { canvasElement: HTMLElement };

const { fixtures } = popover;
const form = { component: PopoverForm, props: {} };
const icon = { component: StoryIcon, props: { svg: info16 } };
const textOf = (paragraphs: string[]) => ({ component: StoryText, props: { paragraphs } });
const rootOf = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, '.ui-popover');
const triggerOf = (canvas: HTMLElement) =>
  firstOf<HTMLButtonElement>(canvas, '.ui-popover > button');
const panelOf = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, '[role="dialog"]');

const opened = async (canvas: HTMLElement) => {
  await document.fonts.ready;
  stopComponentScripts();
  canvas.style.minBlockSize = '377px';
  canvas.style.paddingInline = '21px';
  const before = triggerOf(canvas).hidden;
  popoverPanel.bindPopovers(canvas);
  await expect(before).toBe(true);
  await expect(panelOf(canvas)).not.toBeVisible();
  await userEvent.click(triggerOf(canvas));
  const panel = panelOf(canvas);
  await settled(panel);
  await expect(triggerOf(canvas)).toHaveAttribute('aria-expanded', 'true');
  await expect(panel).toHaveAccessibleName(triggerOf(canvas).textContent?.trim() ?? '');
  await fillsWithInk(triggerOf(canvas));
  return panel;
};

export default {
  title: 'Compositions/Overlays/Popover (popup)',
  id: 'components-popover',
  component: Popover,
};

export const Default = {
  args: { ...fixtures.default, slots: { default: form } },
  play: async ({ canvasElement }: Play) => {
    const panel = await opened(canvasElement);
    await expect(firstOf(panel, 'input')).toHaveFocus();
    const style = getComputedStyle(panel);
    await expect(style.backgroundColor).toBe(tokenRgb('--ui-color-surface'));
    await expect(style.borderTopColor).toBe(tokenRgb('--ui-color-line'));
    await expect([style.borderTopWidth, style.paddingTop, style.paddingLeft]).toEqual([
      '1px',
      '20px',
      '20px',
    ]);
    await expect([style.borderTopLeftRadius, style.rowGap]).toEqual(['13px', '13px']);
    await expect(style.boxShadow).toContain('0px 8px 21px 0px');
    await expect(style.animationName).toBe('ui-layer-open');
    const [box, button] = [panel, triggerOf(canvasElement)].map((e) => e.getBoundingClientRect());
    await expect((box?.top ?? 0) - (button?.bottom ?? 0)).toBe(8);
    await expect(box?.left).toBe(button?.left);
    const still = mediaRuleOf(
      'prefers-reduced-motion: reduce',
      '.ui-popover > [data-part="panel"]:popover-open',
    );
    await expect(still.animationName).toBe('none');
  },
};

export const IconAlone = {
  args: {
    ...fixtures.iconAlone,
    slots: {
      icon,
      default: textOf(['The agent read 12 files and changed 2 files in 4 minutes.']),
    },
  },
  play: async ({ canvasElement }: Play) => {
    const panel = await opened(canvasElement);
    await expect(panel).toHaveFocus();
    const { width, height } = triggerOf(canvasElement).getBoundingClientRect();
    await expect([width, height]).toEqual([34, 34]);
  },
};

const sentence =
  'The agent reads the orders of each store, leaves out the orders that the store cancelled, and adds the rest to the total of the week.';

export const Long = {
  args: {
    ...fixtures.long,
    slots: { default: textOf(Array.from({ length: 12 }, () => sentence)) },
  },
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    const panel = await opened(canvasElement);
    const box = panel.getBoundingClientRect();
    await expect(box.width).toBeLessThanOrEqual(420);
    await expect(box.right).toBeLessThanOrEqual(document.documentElement.offsetWidth - 8);
    await expect(box.bottom).toBeLessThanOrEqual(document.documentElement.clientHeight - 8);
    await expect(panel.scrollWidth).toBe(panel.clientWidth);
    await expect(panel.scrollHeight).toBeGreaterThan(panel.clientHeight);
  },
};

export const Keyboard = {
  args: { ...fixtures.default, slots: { default: form } },
  play: async ({ canvasElement }: Play) => {
    const panel = await opened(canvasElement);
    const trigger = triggerOf(canvasElement);
    await userEvent.keyboard('{Escape}');
    await expect(panel).not.toBeVisible();
    await expect(trigger).toHaveFocus();
    await fillsQuiet(trigger);
    await userEvent.keyboard('{Enter}');
    await expect(firstOf(panel, 'input')).toHaveFocus();
    await fillsWithInk(trigger);
    await userEvent.tab();
    await expect(firstOf(panel, 'button')).toHaveFocus();
    await userEvent.tab({ shift: true });
    await userEvent.tab({ shift: true });
    await expect(trigger).toHaveFocus();
    await settled(panel);
    await expect(panel).toBeVisible();
    popoverPanel.closePopover(rootOf(canvasElement));
    await expect(panel).not.toBeVisible();
    await expect(trigger).toHaveFocus();
    await fillsQuiet(trigger);
  },
};

export const PressOutside = {
  args: { ...fixtures.default, slots: { default: form } },
  play: async ({ canvasElement }: Play) => {
    const panel = await opened(canvasElement);
    const trigger = triggerOf(canvasElement);
    await userEvent.click(trigger);
    await expect(panel).not.toBeVisible();
    await fillsQuiet(trigger);
    await userEvent.click(trigger);
    await settled(panel);
    await fillsWithInk(trigger);
    await userEvent.click(firstOf(panel, 'label'));
    await expect(panel).toBeVisible();
    await userEvent.click(canvasElement);
    await expect(panel).not.toBeVisible();
    await fillsQuiet(trigger);
  },
};

export const GrowsInPlace = {
  args: { ...fixtures.default, slots: { default: form } },
  play: async ({ canvasElement }: Play) => {
    const panel = await opened(canvasElement);
    const more = document.createElement('p');
    more.textContent = sentence.repeat(30);
    panel.append(more);
    await nextFrame();
    await nextFrame();
    await nextFrame();
    const { bottom } = panel.getBoundingClientRect();
    await expect(bottom).toBeLessThanOrEqual(document.documentElement.clientHeight - 8);
    more.textContent = 'The name is not in use.';
    await nextFrame();
    await nextFrame();
    await expect(panel.scrollHeight).toBe(panel.clientHeight);
  },
};
