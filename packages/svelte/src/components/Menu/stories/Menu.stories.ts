import { menuList, menu } from '@odere-pro/ui-components-kit-core';
import { moreHorizontal16 } from '@odere-pro/ui-components-kit-icons';
import { expect, userEvent } from 'storybook/test';
import Menu from '../Menu.svelte';
import { firstOf, ruleOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { mediaRuleOf } from '@odere-pro/ui-components-kit-test-kit/motion.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { fillsQuiet, fillsWithInk } from '@odere-pro/ui-components-kit-test-kit/toggle.ts';
import StoryIcon from '../../../test/StoryIcon.svelte';
import { stopComponentScripts } from '../../../test/component-scripts.ts';

type Play = { canvasElement: HTMLElement };

const { fixtures } = menu;
const icon = { component: StoryIcon, props: { svg: moreHorizontal16 } };
const triggerOf = (canvas: HTMLElement) => firstOf<HTMLButtonElement>(canvas, '.ui-menu > button');
const listOf = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, '[role="menu"]');
const entriesOf = (canvas: HTMLElement) => [
  ...canvas.querySelectorAll<HTMLButtonElement>('[role^="menuitem"]'),
];

const bound = async (canvas: HTMLElement) => {
  await document.fonts.ready;
  stopComponentScripts();
  canvas.style.minBlockSize = '233px';
  canvas.style.paddingInline = '21px';
  const before = triggerOf(canvas).hidden;
  menuList.bindMenus(canvas);
  await expect(before).toBe(true);
  await expect(listOf(canvas)).not.toBeVisible();
  await expect(triggerOf(canvas).hidden).toBe(false);
};

const opened = async (canvas: HTMLElement) => {
  await bound(canvas);
  await userEvent.click(triggerOf(canvas));
  const list = listOf(canvas);
  await settled(list);
  await expect(triggerOf(canvas)).toHaveAttribute('aria-expanded', 'true');
  await expect(entriesOf(canvas)[0]).toHaveFocus();
  await fillsWithInk(triggerOf(canvas));
  const style = getComputedStyle(list);
  await expect(style.backgroundColor).toBe(tokenRgb('--ui-color-surface'));
  await expect(style.borderTopWidth).toBe('1px');
  await expect(style.borderTopColor).toBe(tokenRgb('--ui-color-line'));
  await expect(style.borderTopLeftRadius).toBe('13px');
  await expect(style.paddingTop).toBe('5px');
  await expect(style.boxShadow).toContain('0px 8px 21px 0px');
  const box = list.getBoundingClientRect();
  await expect(box.width).toBeGreaterThanOrEqual(144);
  await expect(box.top - triggerOf(canvas).getBoundingClientRect().bottom).toBe(8);
  return list;
};

export default {
  title: 'Compositions/Overlays/Menu (dropdown)',
  id: 'components-menu',
  component: Menu,
};

export const Default = {
  args: { ...fixtures.default, slots: { icon } },
  play: async ({ canvasElement }: Play) => {
    const list = await opened(canvasElement);
    await expect(list).toHaveAccessibleName('More');
    await expect(list.getBoundingClientRect().left).toBe(
      triggerOf(canvasElement).getBoundingClientRect().left,
    );
    for (const entry of entriesOf(canvasElement)) {
      await expect(entry.getBoundingClientRect().height).toBe(34);
      await expect(getComputedStyle(entry).paddingLeft).toBe('8px');
      await expect(getComputedStyle(entry).columnGap).toBe('8px');
      await expect(getComputedStyle(firstOf(entry, 'svg')).color).toBe(
        tokenRgb('--ui-color-muted'),
      );
    }
    await expect(getComputedStyle(list).animationName).toBe('ui-layer-open');
    await userEvent.keyboard('{ArrowDown}');
    const ring = getComputedStyle(entriesOf(canvasElement)[1] as HTMLElement);
    await expect(ring.outlineColor).toBe(tokenRgb('--ui-color-focus'));
    await expect([ring.outlineWidth, ring.outlineOffset]).toEqual(['2px', '-4px']);
  },
};

export const Disabled = {
  args: { ...fixtures.disabled, slots: { icon } },
  play: async ({ canvasElement }: Play) => {
    await opened(canvasElement);
    const entry = entriesOf(canvasElement)[1] as HTMLElement;
    await expect(getComputedStyle(firstOf(entry, 'span')).opacity).toBe('0.4');
    await userEvent.click(entry);
    await expect(triggerOf(canvasElement)).toHaveAttribute('aria-expanded', 'true');
  },
};

export const IconAlone = {
  args: { ...fixtures.iconAlone, slots: { icon } },
  play: async ({ canvasElement }: Play) => {
    await opened(canvasElement);
    const { width, height } = triggerOf(canvasElement).getBoundingClientRect();
    await expect([width, height]).toEqual([34, 34]);
    await expect(triggerOf(canvasElement)).toHaveAccessibleName('More actions of the run');
  },
};

export const Divider = {
  args: { ...fixtures.divider, slots: { icon } },
  play: async ({ canvasElement }: Play) => {
    const list = await opened(canvasElement);
    const line = firstOf<HTMLElement>(list, '[role="separator"]');
    const [box, card] = [line.getBoundingClientRect(), list.getBoundingClientRect()];
    await expect(box.height).toBe(1);
    await expect([box.left - card.left, card.right - box.right]).toEqual([1, 1]);
    const entries = entriesOf(canvasElement).map((entry) => entry.getBoundingClientRect());
    await expect(box.top - (entries[1]?.bottom ?? 0)).toBe(5);
    await expect((entries[2]?.top ?? 0) - box.bottom).toBe(5);
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    await expect(entriesOf(canvasElement)[2]).toHaveFocus();
  },
};

export const Current = {
  args: { ...fixtures.current, slots: { icon } },
  play: async ({ canvasElement }: Play) => {
    const list = await opened(canvasElement);
    const [now, other] = entriesOf(canvasElement) as unknown as [HTMLElement, HTMLElement];
    await expect(now).toHaveAttribute('aria-current', 'true');
    await expect(getComputedStyle(now).fontWeight).toBe('500');
    await expect(getComputedStyle(other).fontWeight).toBe('400');
    const check = firstOf(now, '[data-part="check"]').getBoundingClientRect();
    await expect(now.getBoundingClientRect().right - check.right).toBe(8);
    await expect(check.width).toBe(16);
    await expect(list.querySelectorAll('[data-part="check"]')).toHaveLength(1);
  },
};

export const Sets = {
  args: { ...fixtures.sets, slots: { icon } },
  play: async ({ canvasElement }: Play) => {
    const list = await opened(canvasElement);
    const sets = [...list.querySelectorAll<HTMLElement>('[role="group"]')];
    await expect(sets).toHaveLength(2);
    await expect(sets[0]).toHaveAccessibleName('Order');
    await expect(sets[1]).toHaveAccessibleName('Stores');
    const entries = entriesOf(canvasElement);
    await expect(entries.map((entry) => entry.getAttribute('aria-checked'))).toEqual([
      'true',
      'false',
      'false',
      'true',
      null,
    ]);
    for (const [at, weight] of ['500', '400', '400', '500', '400'].entries())
      await expect(getComputedStyle(entries[at] as HTMLElement).fontWeight).toBe(weight);
    await expect(list.querySelectorAll('[data-part="check"]')).toHaveLength(2);
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    await expect(entries[2]).toHaveFocus();
    const chosen: unknown[] = [];
    canvasElement.addEventListener(
      'choose',
      (event) => chosen.push((event as CustomEvent).detail),
      { once: true },
    );
    await userEvent.keyboard('{Enter}');
    await expect(chosen).toEqual([{ value: 'all' }]);
    await expect(triggerOf(canvasElement)).toHaveFocus();
    await userEvent.click(triggerOf(canvasElement));
    await settled(list);
  },
};

export const Long = {
  args: { ...fixtures.long, slots: { icon } },
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    const list = await opened(canvasElement);
    await expect(list.scrollWidth).toBe(list.clientWidth);
    await expect(list.getBoundingClientRect().right).toBeLessThanOrEqual(
      document.documentElement.offsetWidth - 8,
    );
  },
};

export const Closed = {
  args: { ...fixtures.default, slots: { icon } },
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    const chosen: unknown[] = [];
    canvasElement.addEventListener(
      'choose',
      (event) => chosen.push((event as CustomEvent).detail),
      { once: true },
    );
    const trigger = triggerOf(canvasElement);
    await fillsQuiet(trigger);
    await userEvent.click(trigger);
    await fillsWithInk(trigger);
    await userEvent.keyboard('{Escape}');
    await fillsQuiet(trigger);
    await userEvent.click(trigger);
    await fillsWithInk(trigger);
    await userEvent.click(canvasElement);
    await fillsQuiet(trigger);
    await userEvent.click(trigger);
    await userEvent.keyboard('{ArrowUp}');
    await userEvent.click(entriesOf(canvasElement)[2] as HTMLElement);
    await expect(chosen).toEqual([{ value: 'delete' }]);
    await expect(triggerOf(canvasElement)).toHaveFocus();
    await expect(listOf(canvasElement)).not.toBeVisible();
    await fillsQuiet(trigger);
    const hover = ruleOf('.ui-menu [role^="menuitem"]:hover:not([aria-disabled="true"])');
    await expect(hover.background).toBe('var(--ui-color-fill-quiet)');
    const still = mediaRuleOf(
      'prefers-reduced-motion: reduce',
      '.ui-menu > [role="menu"]:popover-open',
    );
    await expect(still.animationName).toBe('none');
  },
};
