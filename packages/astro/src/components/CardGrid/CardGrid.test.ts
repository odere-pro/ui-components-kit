import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { cardGrid } from '@odere-pro/ui-components-kit-core';
import { expectStories } from '../../test/render.ts';
import CardGrid from './CardGrid.astro';
import * as stories from './CardGrid.stories.ts';

const { fixtures } = cardGrid;

const render = async (props: object | undefined, slots = {}): Promise<string> => {
  const container = await AstroContainer.create();
  return (await container.renderToString(CardGrid, { props: { ...props }, slots })).trim();
};

const cellsOf = (html: string) => html.match(/<li data-part="cell"[\s\S]*?<\/li>/g) ?? [];
const buttonsOf = (html: string) => html.match(/<button[^>]*>/g) ?? [];

describe('DS-1 CardGrid renders a named list of cards', () => {
  it('writes each card in the order of the page, with its own content', async () => {
    const html = await render(fixtures.default, { sales: '<p>412</p>', stores: '<p>9</p>' });
    expect(html).toMatch(/^<div class="ui-card-grid" data-part="root">/);
    expect(html).toMatch(/<ul role="list" data-part="grid" aria-label="Overview">/);
    const cells = cellsOf(html);
    expect(cells.map((cell) => /data-value="(\w+)"/.exec(cell)?.[1])).toEqual([
      'sales',
      'orders',
      'stock',
      'stores',
      'returns',
    ]);
    expect(cells[0]).toMatch(/<div data-part="content">\s*<p>412<\/p>/);
    expect(cells[1]).toMatch(/<div data-part="content">\s*<\/div>/);
    expect(cells[3]).toContain('<p>9</p>');
  });

  it('writes no button, no status and no script root without arrange', async () => {
    const html = await render(fixtures.wide);
    expect(html).not.toMatch(/<button|role="status"|data-ui-card-grid|data-part="(tools|place)"/);
    expect(cellsOf(html).map((cell) => cell.includes('data-wide'))).toEqual([
      false,
      false,
      true,
      false,
      false,
    ]);
  });

  it('names the 3 buttons of a card, and marks the ends', async () => {
    const html = await render(fixtures.arrange);
    expect(html).toMatch(/<div[^>]*data-ui-card-grid[^>]*data-moved="\{card\} is now/);
    const cells = cellsOf(html).map(buttonsOf);
    expect(cells.map((buttons) => buttons.length)).toEqual([3, 3, 3, 3, 3]);
    const names = [
      ...(cellsOf(html)[1] ?? '').matchAll(/<span class="ui-visually-hidden">([^<]*)</g),
    ].map(([, name]) => name);
    expect(names).toEqual([
      'Move Open orders earlier',
      'Move Open orders later',
      'Remove Open orders',
    ]);
    const disabled = buttonsOf(html).filter((button) => button.includes('aria-disabled="true"'));
    expect(disabled.map((button) => /data-part="(\w+)"/.exec(button)?.[1])).toEqual([
      'earlier',
      'later',
    ]);
    expect(html).toMatch(/<div data-part="place" aria-hidden="true" hidden>/);
    expect(html).toMatch(/<p class="ui-visually-hidden" role="status" data-part="status">/);
  });

  it('names each row of buttons with the name of its card', async () => {
    const html = await render(fixtures.arrange);
    const id = /role="group" aria-labelledby="([^"]+)"/.exec(html)?.[1] ?? 'none';
    expect(html).toContain(`<span id="${id}">Sales of the day</span>`);
  });

  it('draws an empty list', async () => {
    const html = await render({ ...fixtures.arrange, items: [] });
    expect(cellsOf(html)).toEqual([]);
    expect(html).toContain('role="status"');
  });

  it.each(Object.entries(fixtures))('writes no style and no handler for %s', async (_, props) => {
    expect(await render(props)).not.toMatch(/\sstyle=|\son\w+=/);
  });

  it('keeps the class and the id of the page', async () => {
    const html = await render({ ...fixtures.default, class: 'top', id: 'overview' });
    expect(html).toContain('class="ui-card-grid top"');
    expect(html).toContain('id="overview"');
  });

  it.each([
    ['an empty label', { ...fixtures.default, label: '' }, /CardGrid:.*label/],
    [
      '2 cards with the same value',
      {
        label: 'Overview',
        items: [
          { value: 'a', label: 'A' },
          { value: 'a', label: 'B' },
        ],
      },
      /CardGrid:.*2 cards have the value "a"/,
    ],
    ['arrange with no texts', { ...fixtures.default, arrange: true }, /CardGrid:.*earlierLabel/],
  ])('refuses %s', async (_, props, message) => {
    await expect(render(props)).rejects.toThrow(message);
  });
});

expectStories(stories, fixtures);
