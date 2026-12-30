import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { barList, type BarListProps } from '@odere-pro/ui-components-kit-core';
import BarList from './BarList.astro';
import * as stories from './BarList.stories.ts';

const { default: fixture, limits, marked, edges, titleHidden } = barList.fixtures;

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(BarList, { props: { ...props } });
};

const all = (html: string, pattern: RegExp): string[] =>
  [...html.matchAll(pattern)].map((match) => match[1] ?? '');

const rowsOf = (html: string) => html.split(/<li /).slice(1);
const widths = (html: string) => all(html, /<rect width="(\d+%)"/g);

describe('K-9 BarList draws named rows with a bar', () => {
  it('names the native list with the title', async () => {
    const html = await render(fixture);
    const [id] = all(html, /<p data-part="title" id="([^"]+)"/g);
    expect(html).toMatch(/<p [^>]*>\s*Orders for each store\s*<\/p>/);
    expect(html).toContain(`<ul data-part="list" role="list" aria-labelledby="${id}">`);
    expect(await render(titleHidden)).toMatch(/<p [^>]*class="ui-visually-hidden"/);
  });

  it('writes the name as a Link only with href', async () => {
    const [first] = rowsOf(await render(fixture));
    expect(first).toMatch(/<a [^>]*href="#stockholm"[^>]*>\s*Stockholm\s*<\/a>/);
    const [plain] = rowsOf(await render(limits));
    expect(plain).toContain('<span data-part="name">Stockholm</span>');
  });

  it('draws 1 rect with no track in the form with values, hidden from a screen reader', async () => {
    const html = await render(fixture);
    expect(widths(html)).toEqual(['100%', '66%', '49%', '25%', '3%']);
    expect(html.match(/<svg data-part="bar" aria-hidden="true"/g)).toHaveLength(5);
  });

  it('draws the track first in the form with limits, and no bar with no limit', async () => {
    const rows = rowsOf(await render(limits));
    expect(rows.map(widths)).toEqual([['100%', '82%'], ['100%', '100%'], ['100%', '100%'], []]);
    expect(rows[2]).toMatch(/1,040 of 1,000<\/span>\s*<span [^>]*data-tone="fail"/);
    expect(rows[2]).toContain('Over by 40');
  });

  it('marks 1 row, and gives a value below 0 no bar', async () => {
    const html = await render(marked);
    expect(rowsOf(html)[1]).toMatch(
      /820<\/span>\s*<span class="ui-visually-hidden">Your store<\/span>/,
    );
    expect(html.match(/Your store/g)).toHaveLength(1);
    expect(rowsOf(html).map((row) => /^[^>]*data-marked/.test(row))).toEqual([
      false,
      true,
      false,
      false,
      false,
    ]);
    expect(rowsOf(await render(edges)).map(widths)).toEqual([['0%'], [], ['100%']]);
  });

  it('ends with the total row, with no bar, and only in a list with rows (BarList Q-5)', async () => {
    const last = rowsOf(await render(barList.fixtures.total)).at(-1);
    expect(last).toMatch(/^data-part="row" data-total(="[^"]*")?>/);
    expect(last).toMatch(/All stores<\/span>\s*<span data-part="number">3,015<\/span>/);
    expect(last).not.toContain('<svg');
    expect(await render({ ...barList.fixtures.total, rows: [] })).not.toContain('<li');
    expect(await render(barList.fixtures.compact)).toMatch(
      /<div class="ui-bar-list"[^>]* data-compact/,
    );
    expect(await render(fixture)).not.toContain('data-compact');
  });

  it('shows only the title for an empty list', async () => {
    const html = await render({ title: 'Orders', rows: [] });
    expect(html).toContain('Orders');
    expect(html).not.toMatch(/<ul|<li|<svg/);
  });

  it('is safe to build: no style attribute, no handler, and a wrong prop stops it', async () => {
    for (const props of Object.values(barList.fixtures))
      expect(await render(props)).not.toMatch(/\sstyle=|\son\w+=/);
    await expect(render({ ...fixture, marked: 9 })).rejects.toThrow(
      'BarList: marked: no row has the index 9',
    );
  });
});

describe('K-9 the stories of the BarList', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, props] of Object.entries(barList.fixtures))
      expect(named[name.charAt(0).toUpperCase() + name.slice(1)]?.args, name).toEqual(props);
  });

  it('says in words that a value is over its limit', () => {
    for (const { rows } of Object.values<BarListProps>(barList.fixtures))
      for (const row of rows)
        if (row.limit && row.value > row.limit) expect(row).toHaveProperty('note');
  });
});
