import { statTiles } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import StatTilesCounts from '../../test/StatTilesCounts.svelte';

type Play = { canvasElement: HTMLElement };

const TILE = 144;
const GAP = 21;
const counts = [1, 2, 3, 4, 5, 6, 7, 8];
const oneRowWidth = (count: number) => TILE * count + GAP * (count - 1);

const rowsAt = (root: HTMLElement, width: number) => {
  root.style.inlineSize = `${String(width)}px`;
  return [...root.querySelectorAll('.ui-stat-tiles')].map((list) => {
    const tops = [...list.children].map((tile) => tile.getBoundingClientRect().top);
    return { tiles: tops.length, rows: new Set(tops).size };
  });
};

const freeSpace = (list: Element) =>
  list.getBoundingClientRect().right - (list.lastElementChild?.getBoundingClientRect().right ?? 0);

export default {
  title: 'Components/Data/StatTiles/Cases',
  id: 'components-stattiles-cases',
  component: StatTilesCounts,
};

export const Counts = {
  args: { counts, tile: statTiles.fixtures.default.tiles[0] },
  play: async ({ canvasElement }: Play) => {
    for (const [i, tiles] of counts.entries()) {
      const least = oneRowWidth(tiles);
      await expect(rowsAt(canvasElement, least)[i]).toEqual({ tiles, rows: 1 });
      await expect(rowsAt(canvasElement, least - 1)[i]).toEqual({
        tiles,
        rows: Math.ceil(tiles / 2),
      });
    }
    await expect(rowsAt(canvasElement, oneRowWidth(8))).toEqual(
      counts.map((tiles) => ({ tiles, rows: 1 })),
    );
    for (const list of canvasElement.querySelectorAll('.ui-stat-tiles'))
      await expect(freeSpace(list)).toBeCloseTo(0, 0);
  },
};

const cutNames = (root: HTMLElement, width: number) => {
  root.style.inlineSize = `${String(width)}px`;
  return [...root.querySelectorAll<HTMLElement>('[data-part="name"]')]
    .filter((name) => name.scrollWidth > name.clientWidth)
    .map((name) => `${String(width)}: ${String(name.scrollWidth)} > ${String(name.clientWidth)}`);
};

const longWord = (name: string) => ({
  args: { counts: [2, 4, 5], tile: { name, value: '2,140' } },
  play: async ({ canvasElement }: Play) => {
    await expect(canvasElement.querySelectorAll('[data-part="name"]')).toHaveLength(11);
    await expect([1440, 390, 320].flatMap((width) => cutNames(canvasElement, width))).toEqual([]);
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(320);
  },
});

export const LongWord = longWord('Internationalization');

export const LongestWord = longWord('Donaudampfschifffahrtsgesellschaftskapitaenswitwe');
