import { statTiles } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import StatTiles from '../StatTiles.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = statTiles.fixtures;
const part = (root: Element, name: string) => firstOf<HTMLElement>(root, `[data-part='${name}']`);
const box = (element: Element) => element.getBoundingClientRect();
const tilesOf = (root: HTMLElement) => [...root.querySelectorAll("[data-part='tile']")];
const rowsOf = (root: HTMLElement) => new Set(tilesOf(root).map((tile) => box(tile).top)).size;

const look = async ({ canvasElement }: Play) => {
  const root = part(canvasElement, 'root');
  const style = getComputedStyle(root);
  await expect(style.borderTopWidth).toBe('1px');
  await expect(style.borderBottomWidth).toBe('1px');
  await expect(style.borderTopColor).toBe(tokenRgb('--ui-color-line'));
  await expect(style.borderBottomColor).toBe(tokenRgb('--ui-color-line'));
  await expect(style.borderLeftWidth).toBe('0px');
  await expect(style.paddingTop).toBe('21px');
  await expect(style.paddingBottom).toBe('21px');
  await expect(style.marginTop).toBe('0px');
  const tile = part(canvasElement, 'tile');
  await expect(getComputedStyle(tile).backgroundColor).toBe('rgba(0, 0, 0, 0)');
  const [name, value, detail, base] = ['name', 'value', 'detail', 'base'].map((key) =>
    part(tile, key),
  );
  if (!name || !value || !detail || !base) throw new Error('a part is missing');
  const nameStyle = getComputedStyle(name);
  await expect(nameStyle.fontSize).toBe('13px');
  await expect(nameStyle.fontWeight).toBe('500');
  await expect(nameStyle.textTransform).toBe('uppercase');
  await expect(nameStyle.color).toBe(tokenRgb('--ui-color-muted'));
  const valueStyle = getComputedStyle(value);
  await expect(valueStyle.fontSize).toBe('42px');
  await expect(valueStyle.lineHeight).toBe('42px');
  await expect(valueStyle.fontWeight).toBe('300');
  await expect(valueStyle.fontVariantNumeric).toBe('tabular-nums');
  await expect(valueStyle.color).toBe(tokenRgb('--ui-color-text'));
  await expect(valueStyle.marginLeft).toBe('0px');
  await expect(getComputedStyle(detail).color).toBe(tokenRgb('--ui-color-text'));
  await expect(getComputedStyle(detail).fontSize).toBe('13px');
  await expect(getComputedStyle(base).color).toBe(tokenRgb('--ui-color-muted'));
  await expect(getComputedStyle(base).fontSize).toBe('13px');
  await expect(box(value).top - box(name).bottom).toBe(8);
  await expect(box(detail).top - box(value).bottom).toBe(13);
  await expect(box(base).top - box(detail).bottom).toBe(13);
  await expect(box(tile).top - box(root).top).toBe(22);
};

export default {
  title: 'Components/Data/StatTiles',
  id: 'components-stattiles',
  component: StatTiles,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    await look(play);
    const [first, second] = tilesOf(play.canvasElement).map(box);
    await expect(first?.top).toBe(second?.top);
    await expect(first?.width).toBe(second?.width);
    await expect((second?.left ?? 0) - (first?.right ?? 0)).toBe(21);
  },
};

export const Short = {
  args: fixtures.short,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '1000px';
    await expect(rowsOf(canvasElement)).toBe(1);
    await expect(box(part(canvasElement, 'root')).height).toBe(115);
    await expect(getComputedStyle(part(canvasElement, 'value')).fontVariantNumeric).toBe(
      'tabular-nums',
    );
    await expect(canvasElement.querySelectorAll("[data-part='detail']")).toHaveLength(0);
  },
};

const [first, second] = fixtures.default.tiles;

export const Verdict = {
  args: {
    tiles: [
      { ...first, verdict: { label: 'Goal met', tone: 'pass' } },
      second,
      {
        name: 'Answers',
        value: '74%',
        detail: 'The share of questions with an answer in 1 day',
        base: 'Before: 78% · Goal: 80% or more',
        verdict: { label: 'Goal not met', tone: 'fail' },
      },
    ],
  },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '1000px';
    const tiles = tilesOf(canvasElement);
    const badges = tiles.map((tile) => tile.querySelector("[data-part='verdict'] > .ui-badge"));
    await expect(badges.map((badge) => badge?.textContent.trim())).toEqual([
      'Goal met',
      undefined,
      'Goal not met',
    ]);
    const values = tiles.map((tile) => box(part(tile, 'value')));
    await expect(new Set(values.map(({ top }) => top)).size).toBe(1);
    for (const [i, badge] of badges.entries()) {
      if (!badge) continue;
      await expect(box(badge).top - (values[i]?.bottom ?? 0)).toBe(8);
      await expect(box(badge).height).toBe(21);
      await expect(box(part(tiles[i] as Element, 'detail')).top - box(badge).bottom).toBe(13);
    }
  },
};

export const Long = {
  tags: ['visual-narrow'],
  args: fixtures.long,
  play: async (play: Play) => {
    await look(play);
    const { canvasElement } = play;
    canvasElement.style.inlineSize = '1000px';
    await expect(rowsOf(canvasElement)).toBe(1);
    canvasElement.style.inlineSize = '960px';
    await expect(rowsOf(canvasElement)).toBe(3);
    canvasElement.style.inlineSize = '800px';
    await expect(rowsOf(canvasElement)).toBe(3);
    canvasElement.style.inlineSize = '600px';
    await expect(rowsOf(canvasElement)).toBe(3);
    canvasElement.style.inlineSize = '390px';
    await expect(rowsOf(canvasElement)).toBe(3);
    canvasElement.style.inlineSize = '280px';
    await expect(rowsOf(canvasElement)).toBe(3);
    const [first, second] = tilesOf(canvasElement).map(box);
    await expect(first?.width).toBe(second?.width);
    canvasElement.style.inlineSize = '320px';
    await expect(rowsOf(canvasElement)).toBe(3);
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(320);
    await expect(box(part(canvasElement, 'name')).height).toBeGreaterThan(21);
  },
};
