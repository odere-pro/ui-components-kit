import { link } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import Link from './Link.svelte';
import { firstOf, ruleOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = link.fixtures;
const anchor = (root: HTMLElement) => firstOf<HTMLAnchorElement>(root, 'a.ui-link');

const underlined = async ({ canvasElement }: Play) => {
  const style = getComputedStyle(anchor(canvasElement));
  await expect(style.color).toBe(tokenRgb('--ui-color-text'));
  await expect(style.textDecorationLine).toBe('underline');
  await expect(style.textDecorationColor).toBe(tokenRgb('--ui-color-seal'));
  await expect(style.textDecorationThickness).toBe('1px');
  await expect(style.textUnderlineOffset).toBe('3px');
  await expect(style.transitionDuration).toBe('0.15s');
  await expect(Number.parseFloat(style.lineHeight)).toBeGreaterThanOrEqual(24);
  const target = anchor(canvasElement).getClientRects()[0]?.height ?? 0;
  await expect(target).toBeGreaterThanOrEqual(Math.max(24, Number.parseFloat(style.lineHeight)));
  await expect(ruleOf('.ui-link:hover').textDecorationColor).toBe('var(--ui-color-strong)');
};

export default {
  title: 'Components/Actions/Link',
  id: 'components-link',
  component: Link,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    await underlined(play);
    await userEvent.tab();
    const box = anchor(play.canvasElement);
    const style = getComputedStyle(box);
    await expect(box).toHaveFocus();
    await expect(style.outlineStyle).toBe('solid');
    await expect(style.outlineWidth).toBe('2px');
    await expect(style.outlineOffset).toBe('2px');
    await expect(style.outlineColor).toBe(tokenRgb('--ui-color-focus'));
    await expect(style.borderTopLeftRadius).toBe('5px');
    await expect(style.borderInlineStartStyle).toBe('none');
  },
};

export const Current = {
  args: fixtures.current,
  play: async (play: Play) => {
    await underlined(play);
    const box = anchor(play.canvasElement);
    const style = getComputedStyle(box);
    await expect(box.getAttribute('aria-current')).toBe('page');
    await expect(style.borderInlineStartWidth).toBe('1px');
    await expect(style.borderInlineStartStyle).toBe('solid');
    await expect(style.borderInlineStartColor).toBe(tokenRgb('--ui-color-strong'));
    await expect(style.paddingInlineStart).toBe('8px');
    await expect(style.fontWeight).toBe('400');
  },
};

export const External = {
  args: fixtures.external,
  play: async (play: Play) => {
    await underlined(play);
    const box = anchor(play.canvasElement);
    const icon = firstOf<SVGElement>(box, 'svg');
    const style = getComputedStyle(icon);
    await expect(icon.getAttribute('aria-hidden')).toBe('true');
    await expect(style.width).toBe('16px');
    await expect(style.marginLeft).toBe('8px');
    await expect(style.color).toBe(tokenRgb('--ui-color-text'));
    await expect(box.textContent).toBe('Example site (opens in a new tab)');
    await expect(box.getAttribute('target')).toBe('_blank');
  },
};

export const Long = {
  args: fixtures.long,
  play: async (play: Play) => {
    await underlined(play);
    play.canvasElement.style.inlineSize = '320px';
    const rects = anchor(play.canvasElement).getClientRects();
    await expect(rects.length).toBeGreaterThan(1);
  },
};

export const LabelContent = {
  args: {
    href: '#part-1',
    label: 'Read the make check part',
    slots: { labelContent: 'Read the <code>make check</code> part' },
  },
  play: async (play: Play) => {
    await underlined(play);
    await expect(anchor(play.canvasElement)).toHaveAccessibleName('Read the make check part');
  },
};
