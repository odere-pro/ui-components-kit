import { statTiles } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import StatTilesFramed from '../../test/StatTilesFramed.svelte';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';

type Play = { canvasElement: HTMLElement };

const box = (element: Element) => element.getBoundingClientRect();

const spaceIn = (root: HTMLElement) => {
  const list = firstOf(root, '.ui-stat-tiles');
  const tiles = [...list.children];
  const first = tiles[0] as Element;
  const name = box(firstOf(first, '[data-part="name"]'));
  const value = box(firstOf(first, '[data-part="value"]'));
  return {
    rows: new Set(tiles.map((tile) => box(tile).top)).size,
    above: name.top - box(list).top - 1,
    toValue: value.top - name.bottom,
    height: box(list).height,
  };
};

export default {
  title: 'Components/Data/StatTiles/In a Frame',
  id: 'components-stattiles-in-a-frame',
  component: StatTilesFramed,
  parameters: { layout: 'fullscreen' },
};

export const Wide = {
  args: statTiles.fixtures.short,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '1440px';
    await expect(spaceIn(canvasElement)).toEqual({ rows: 1, above: 21, toValue: 8, height: 115 });
  },
};

export const Phone = {
  args: statTiles.fixtures.short,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '390px';
    await expect(spaceIn(canvasElement)).toEqual({ rows: 2, above: 13, toValue: 5, height: 190 });
  },
};
