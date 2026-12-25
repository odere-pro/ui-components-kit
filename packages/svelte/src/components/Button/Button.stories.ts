import { button } from '@odere-pro/ui-components-kit-core';
import { add16, add20 } from '@odere-pro/ui-components-kit-icons';
import { expect, userEvent } from 'storybook/test';
import Button from './Button.svelte';
import {
  brighten,
  channelsOf,
  contrastOf,
  firstOf,
  ruleOf,
  tokenRgb,
} from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import StoryIcon from '../../test/StoryIcon.svelte';

type Play = { canvasElement: HTMLElement };

const fixtures = button.fixtures;
const box = (root: HTMLElement) => firstOf<HTMLButtonElement>(root, 'button');

const control = async ({ canvasElement }: Play) => {
  const style = getComputedStyle(box(canvasElement));
  await expect(style.minHeight).toBe('34px');
  await expect(style.borderTopLeftRadius).toBe('8px');
  await expect(style.borderTopWidth).toBe('1px');
  await expect(style.paddingLeft).toBe('12px');
  await expect(style.fontSize).toBe('16px');
  await expect(style.fontWeight).toBe('450');
  await expect(style.lineHeight).toBe('26px');
  await expect(style.fontFamily).toMatch(/^Geist\b/);
  await expect(box(canvasElement).getBoundingClientRect().height).toBeGreaterThanOrEqual(34);
};

const quiet = async (play: Play) => {
  await control(play);
  const style = getComputedStyle(box(play.canvasElement));
  await expect(style.color).toBe(tokenRgb('--ui-color-text'));
  await expect(style.backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
  await expect(style.borderTopColor).toBe('rgba(0, 0, 0, 0)');
};

const inkFill = async (play: Play) => {
  await control(play);
  const style = getComputedStyle(box(play.canvasElement));
  await expect(style.backgroundColor).toBe(tokenRgb('--ui-color-text'));
  await expect(style.color).toBe(tokenRgb('--ui-color-page'));
  await expect(style.printColorAdjust).toBe('exact');
  for (const selector of [
    '.ui-button[aria-pressed="true"]:hover:not(:disabled)',
    '.ui-button[aria-pressed="true"]:active:not(:disabled)',
  ]) {
    const rule = ruleOf(selector);
    await expect(rule.background).toBe('var(--ui-color-text)');
    await expect(rule.color).toBe('var(--ui-color-page)');
    await expect(rule.filter).toBe('');
  }
};

const seal = async (play: Play) => {
  const style = getComputedStyle(box(play.canvasElement));
  await expect(style.backgroundColor).toBe(tokenRgb('--ui-color-seal'));
  await expect(style.color).toBe(tokenRgb('--ui-color-on-seal'));
  await expect(style.printColorAdjust).toBe('exact');
};

const large = async ({ canvasElement }: Play) => {
  const style = getComputedStyle(box(canvasElement));
  await expect(style.minHeight).toBe('55px');
  await expect(style.borderTopLeftRadius).toBe('13px');
  await expect(style.paddingLeft).toBe('20px');
  await expect(style.columnGap).toBe('13px');
};

export default {
  title: 'Components/Actions/Button',
  id: 'components-button',
  component: Button,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    await quiet(play);
    await expect(box(play.canvasElement).hasAttribute('aria-pressed')).toBe(false);
    await userEvent.tab();
    const style = getComputedStyle(box(play.canvasElement));
    await expect(box(play.canvasElement)).toHaveFocus();
    await expect(style.outlineStyle).toBe('solid');
    await expect(style.outlineWidth).toBe('2px');
    await expect(style.outlineOffset).toBe('2px');
    await expect(style.outlineColor).toBe(tokenRgb('--ui-color-focus'));
  },
};

export const Classic = {
  args: fixtures.seal,
  globals: { uiTheme: 'classic' },
  play: async ({ canvasElement }: Play) => {
    const style = getComputedStyle(box(canvasElement));
    await expect(style.fontWeight).toBe('450');
    await expect(style.fontFamily).toMatch(/^Geist\b/);
    const classicSeal = { light: 'rgb(168, 77, 43)', dark: 'rgb(217, 119, 87)' };
    const mode = document.documentElement.dataset.mode === 'light' ? 'light' : 'dark';
    await expect(style.backgroundColor).toBe(classicSeal[mode]);
  },
};

export const Plain = { args: fixtures.plain, play: quiet };

export const Described = {
  args: fixtures.described,
  play: async (play: Play) => {
    await quiet(play);
    play.canvasElement.querySelector('#change-1')?.remove();
    const note = document.createElement('p');
    note.id = 'change-1';
    note.textContent = 'Change 1 of 3';
    play.canvasElement.append(note);
    await expect(box(play.canvasElement)).toHaveAccessibleDescription('Change 1 of 3');
    await userEvent.tab();
    await expect(box(play.canvasElement)).toHaveFocus();
  },
};

export const Current = {
  args: fixtures.current,
  play: async (play: Play) => {
    await quiet(play);
    const button = box(play.canvasElement);
    await expect(button).toHaveAttribute('aria-current', 'true');
    const look = () => {
      const style = getComputedStyle(button);
      return [style.backgroundColor, style.borderTopColor, style.color, style.fontWeight];
    };
    const current = look();
    button.removeAttribute('aria-current');
    const plain = look();
    button.setAttribute('aria-current', 'true');
    await expect(current).toEqual(plain);
    await expect(box(play.canvasElement)).not.toHaveAttribute('aria-pressed');
  },
};

export const Hidden = {
  args: fixtures.hidden,
  play: async ({ canvasElement }: Play) => {
    await expect(getComputedStyle(box(canvasElement)).display).toBe('none');
    await expect(box(canvasElement)).not.toBeVisible();
    await userEvent.tab();
    await expect(box(canvasElement)).not.toHaveFocus();
    box(canvasElement).hidden = false;
    await userEvent.tab();
    await expect(box(canvasElement)).toHaveFocus();
    box(canvasElement).hidden = true;
  },
};

export const Seal = {
  args: fixtures.seal,
  play: async (play: Play) => {
    await control(play);
    await seal(play);
    const hoverRule = ruleOf('.ui-button[data-seal]:hover:not(:disabled)');
    await expect(hoverRule.filter).toBe('brightness(1.06)');
    const label = channelsOf(getComputedStyle(box(play.canvasElement)).color);
    const hover = brighten(tokenRgb('--ui-color-seal'), 1.06);
    await expect(contrastOf(hover, label)).toBeGreaterThanOrEqual(4.5);
    const holdRule = ruleOf('.ui-button[data-seal]:active:not(:disabled)');
    await expect(holdRule.filter).toBe('brightness(0.94)');
    const hold = brighten(tokenRgb('--ui-color-seal'), 0.94);
    await expect(contrastOf(hold, label)).toBeGreaterThanOrEqual(4.5);
  },
};

export const Large = {
  args: fixtures.large,
  play: async (play: Play) => {
    await large(play);
    await expect(getComputedStyle(box(play.canvasElement)).fontSize).toBe('16px');
  },
};

export const LargeSeal = {
  args: fixtures.largeSeal,
  play: async (play: Play) => {
    await large(play);
    await seal(play);
  },
};

export const Chip = {
  args: fixtures.chip,
  play: async (play: Play) => {
    await quiet(play);
    await expect(box(play.canvasElement)).toHaveAttribute('aria-pressed', 'false');
  },
};

export const Pressed = {
  args: fixtures.pressed,
  play: async (play: Play) => {
    await inkFill(play);
    await expect(box(play.canvasElement)).toHaveAttribute('aria-pressed', 'true');
  },
};

export const PlainPressed = { args: fixtures.plainPressed, play: inkFill };

export const Disabled = {
  args: fixtures.disabled,
  play: async ({ canvasElement }: Play) => {
    await expect(box(canvasElement)).toBeDisabled();
    await expect(getComputedStyle(box(canvasElement)).opacity).toBe('0.4');
  },
};

export const LongWord = {
  args: { label: 'Donaudampfschifffahrtselektrizitätenhauptbetriebswerk' },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '320px';
    await expect(box(canvasElement).getBoundingClientRect().width).toBeLessThanOrEqual(320);
    await expect(box(canvasElement).scrollWidth).toBeLessThanOrEqual(320);
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(320);
  },
};

export const Long = {
  args: fixtures.long,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '320px';
    const rect = box(canvasElement).getBoundingClientRect();
    await expect(rect.width).toBeLessThanOrEqual(320);
    await expect(rect.height).toBeGreaterThan(34);
  },
};

export const Icon = {
  args: {
    ...fixtures.default,
    slots: { default: { component: StoryIcon, props: { svg: add16 } } },
  },
  play: async ({ canvasElement }: Play) => {
    const icon = firstOf<SVGElement>(canvasElement, 'button > svg');
    await expect(icon).toHaveAttribute('aria-hidden', 'true');
    await expect(icon.getBoundingClientRect().width).toBe(16);
    await expect(getComputedStyle(icon).color).toBe(tokenRgb('--ui-color-muted'));
    await expect(getComputedStyle(box(canvasElement)).columnGap).toBe('8px');
    await expect(box(canvasElement)).toHaveAccessibleName('Save');
  },
};

export const LargeIcon = {
  args: { ...fixtures.large, slots: { default: { component: StoryIcon, props: { svg: add20 } } } },
  play: async ({ canvasElement }: Play) => {
    const icon = firstOf<SVGElement>(canvasElement, 'button > svg');
    await expect(icon.getBoundingClientRect().width).toBe(20);
    await expect(box(canvasElement)).toHaveAccessibleName('Save');
  },
};

const square = async ({ canvasElement }: Play, size: number, icon: number) => {
  const root = box(canvasElement).getBoundingClientRect();
  await expect([root.width, root.height]).toEqual([size, size]);
  const drawing = firstOf<SVGElement>(canvasElement, 'button > svg').getBoundingClientRect();
  await expect(drawing.width).toBe(icon);
  await expect(drawing.x - root.x).toBe((size - icon) / 2);
  await expect(drawing.y - root.y).toBe((size - icon) / 2);
  const label = firstOf(canvasElement, 'button > span');
  await expect(getComputedStyle(label).clipPath).toBe('inset(50%)');
  await expect(box(canvasElement)).toHaveAccessibleName(label.textContent);
};

export const IconAlone = {
  args: {
    ...fixtures.iconAlone,
    slots: { default: { component: StoryIcon, props: { svg: add16 } } },
  },
  play: (play: Play) => square(play, 34, 16),
};

export const SealIconAlone = {
  args: { ...IconAlone.args, seal: true },
  play: async (play: Play) => {
    await square(play, 34, 16);
    await seal(play);
  },
};

export const LargeIconAlone = {
  args: {
    ...fixtures.large,
    iconAlone: true,
    slots: { default: { component: StoryIcon, props: { svg: add20 } } },
  },
  play: (play: Play) => square(play, 55, 20),
};

export const LabelContent = {
  args: {
    label: 'src/report.ts 4',
    slots: { labelContent: '<code>src/report.ts</code> <span>4</span>' },
  },
  play: async (play: Play) => {
    await quiet(play);
    await expect(box(play.canvasElement)).toHaveAccessibleName('src/report.ts 4');
    await expect(getComputedStyle(box(play.canvasElement)).columnGap).toBe('8px');
  },
};
