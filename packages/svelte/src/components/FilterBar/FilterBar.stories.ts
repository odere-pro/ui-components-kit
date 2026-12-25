import { filterBar, filters } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import FilterBarTable from '../../test/FilterBarTable.svelte';
import {
  channelsOf,
  contrastOf,
  firstOf,
  tokenRgb,
} from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = filterBar.fixtures;

const root = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, '.ui-filter-bar');
const chips = (canvas: HTMLElement) => [
  ...canvas.querySelectorAll<HTMLButtonElement>('[role="group"] > button'),
];
const status = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, '[role="status"]');
const shownRows = (canvas: HTMLElement) =>
  [...canvas.querySelectorAll<HTMLElement>('tbody tr')].filter((row) => !row.hidden).length;
const pressed = (canvas: HTMLElement) =>
  chips(canvas).map((chip) => chip.getAttribute('aria-pressed'));

const bound = async (canvas: HTMLElement) => {
  filters.bindFilterBars(canvas);
  await expect(root(canvas).hidden).toBe(false);
};

const chipBox = async (canvas: HTMLElement) => {
  const group = firstOf<HTMLElement>(canvas, '[role="group"]');
  await expect(getComputedStyle(group).columnGap).toBe('8px');
  await expect(getComputedStyle(group).rowGap).toBe('8px');
  await expect(getComputedStyle(group).flexWrap).toBe('wrap');
  for (const chip of chips(canvas)) {
    await expect(chip.getBoundingClientRect().height).toBe(34);
    await expect(chip.getBoundingClientRect().width).toBeGreaterThanOrEqual(24);
  }
};

const inkFill = async (chip: HTMLElement) => {
  await settled(chip);
  const style = getComputedStyle(chip);
  await expect(style.backgroundColor).toBe(tokenRgb('--ui-color-text'));
  await expect(style.color).toBe(tokenRgb('--ui-color-page'));
  await expect(
    contrastOf(channelsOf(style.backgroundColor), channelsOf(style.color)),
  ).toBeGreaterThanOrEqual(4.5);
};

export default {
  title: 'Compositions/Forms/FilterBar',
  id: 'components-filterbar',
  component: FilterBarTable,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    const group = firstOf<HTMLElement>(canvasElement, '[role="group"]');
    await expect(group).toHaveAccessibleName('Filter');
    await expect(pressed(canvasElement)).toEqual(['true', 'false', 'false']);
    await expect(shownRows(canvasElement)).toBe(3);
    await expect(status(canvasElement)).toHaveTextContent('3 of 3 rows in Orders');
    await chipBox(canvasElement);
    await inkFill(chips(canvasElement)[0] as HTMLElement);
    const style = getComputedStyle(status(canvasElement));
    await expect(style.color).toBe(tokenRgb('--ui-color-muted'));
    await expect(style.fontSize).toBe('13px');
    await expect(style.lineHeight).toBe('21px');
    await expect(getComputedStyle(root(canvasElement)).marginTop).toBe('0px');
    await expect(getComputedStyle(root(canvasElement)).marginBottom).toBe('0px');
  },
};

export const Press = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    const [all, pass, fail] = chips(canvasElement);
    await userEvent.click(pass as HTMLElement);
    await expect(pressed(canvasElement)).toEqual(['false', 'true', 'false']);
    await expect(shownRows(canvasElement)).toBe(2);
    await expect(status(canvasElement)).toHaveTextContent('2 of 3 rows in Orders');
    await inkFill(pass as HTMLElement);
    await userEvent.click(fail as HTMLElement);
    await expect(shownRows(canvasElement)).toBe(1);
    await expect(status(canvasElement)).toHaveTextContent('1 of 3 rows in Orders');
    await userEvent.click(fail as HTMLElement);
    await expect(pressed(canvasElement)).toEqual(['false', 'false', 'true']);
    await userEvent.click(all as HTMLElement);
    await expect(shownRows(canvasElement)).toBe(3);
    await expect(status(canvasElement)).toHaveTextContent('3 of 3 rows in Orders');
  },
};

export const Keyboard = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    const [all, pass, fail] = chips(canvasElement);
    await userEvent.tab();
    await expect(all).toHaveFocus();
    const ring = getComputedStyle(all as HTMLElement);
    await expect(ring.outlineStyle).toBe('solid');
    await expect(ring.outlineWidth).toBe('2px');
    await expect(ring.outlineOffset).toBe('2px');
    await expect(ring.outlineColor).toBe(tokenRgb('--ui-color-focus'));
    await userEvent.tab();
    await expect(pass).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(pass).toHaveFocus();
    await expect(pass).toHaveAttribute('aria-pressed', 'true');
    await expect(shownRows(canvasElement)).toBe(2);
    await userEvent.tab();
    await expect(fail).toHaveFocus();
    await userEvent.keyboard(' ');
    await expect(fail).toHaveFocus();
    await expect(fail).toHaveAttribute('aria-pressed', 'true');
    await expect(shownRows(canvasElement)).toBe(1);
  },
};

export const Long = {
  tags: ['visual-narrow'],
  args: fixtures.long,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    await expect(chips(canvasElement)).toHaveLength(9);
    await chipBox(canvasElement);
    const tops = new Set(chips(canvasElement).map((chip) => chip.getBoundingClientRect().top));
    await expect(tops.size).toBeGreaterThan(1);
    await userEvent.click(chips(canvasElement)[1] as HTMLElement);
    await expect(status(canvasElement)).toHaveTextContent(
      '2 of 12 rows in Orders of the long week',
    );
  },
};

export const Narrow = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '390px';
    await bound(canvasElement);
    await chipBox(canvasElement);
    await expect(root(canvasElement).getBoundingClientRect().width).toBeLessThanOrEqual(390);
  },
};

export const LongNarrow = {
  args: fixtures.long,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '320px';
    await bound(canvasElement);
    await chipBox(canvasElement);
    for (const chip of chips(canvasElement))
      await expect(chip.getBoundingClientRect().right).toBeLessThanOrEqual(
        canvasElement.getBoundingClientRect().right,
      );
  },
};

export const OnSurface = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.background = 'var(--ui-color-surface)';
    await bound(canvasElement);
    await chipBox(canvasElement);
    await userEvent.click(chips(canvasElement)[2] as HTMLElement);
    await inkFill(chips(canvasElement)[2] as HTMLElement);
    await expect(status(canvasElement)).toHaveTextContent('1 of 3 rows in Orders');
  },
};

export const LongOnSurface = {
  args: fixtures.long,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.background = 'var(--ui-color-surface)';
    await bound(canvasElement);
    await chipBox(canvasElement);
    await inkFill(chips(canvasElement)[0] as HTMLElement);
  },
};
