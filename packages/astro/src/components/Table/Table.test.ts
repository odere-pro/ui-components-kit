import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { table } from '@odere-pro/ui-components-kit-core';
import Table from './Table.astro';
import * as base from './Table.stories.ts';
import * as choices from './stories/TableChoices.stories.ts';
import * as looks from './stories/TableLooks.stories.ts';

const stories = { ...base, ...choices, ...looks };

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(Table, { props: { ...props } });
};

const tagsOf = (html: string, tag: string) =>
  html.match(new RegExp(`<${tag}[\\s>][^>]*>?`, 'g')) ?? [];

describe('W22-1 Table renders a native table in a scroll box with a name', () => {
  it('writes the scroll box as a region that the caption names', async () => {
    const html = await render(table.fixtures.default);
    const box = /<div[^>]*>/.exec(html)?.[0] ?? '';
    expect(box).toContain('class="ui-table"');
    expect(box).toContain('role="region"');
    expect(box).toContain('tabindex="0"');
    const id = /aria-labelledby="([^"]+)"/.exec(box)?.[1];
    expect(id).toMatch(/^ui-table-caption-/);
    expect(html).toContain(`<caption id="${id}">Orders of each day</caption>`);
  });

  it('gives each Table on a page its own caption id', async () => {
    const first = /aria-labelledby="([^"]+)"/.exec(await render(table.fixtures.default))?.[1];
    const second = /aria-labelledby="([^"]+)"/.exec(await render(table.fixtures.default))?.[1];
    expect(first).not.toBe(second);
  });

  it('writes one header cell with scope="col" for each item of head', async () => {
    const html = await render(table.fixtures.default);
    const heads = tagsOf(html, 'th').filter((tag) => !tag.includes('scope="row"'));
    expect(heads).toHaveLength(3);
    for (const tag of heads) expect(tag).toContain('scope="col"');
    expect(html).toMatch(/<thead><tr><th scope="col">Day<\/th>/);
  });

  it('writes data-num on each header cell and cell of a number column only', async () => {
    const html = await render(table.fixtures.default);
    expect(html).toMatch(/<th scope="col" data-num(="")?>Time \(h\)<\/th>/);
    expect(html).toMatch(/<td data-num(="")? data-short(="")?>2\.5<\/td>/);
    expect(html).toMatch(/<th scope="row" data-short(="")?>Monday<\/th>/);
    expect(tagsOf(html, 'td').filter((tag) => tag.includes('data-num'))).toHaveLength(2);
  });

  it('writes one row for each item of rows and one cell for each header cell', async () => {
    const html = await render(table.fixtures.long);
    expect(tagsOf(html, 'tr')).toHaveLength(13);
    expect(tagsOf(html, 'th').filter((tag) => tag.includes('scope="row"'))).toHaveLength(12);
    expect(tagsOf(html, 'td')).toHaveLength(36);
  });

  it('fills a short row with empty cells', async () => {
    const html = await render({ caption: 'Days', head: ['Day', 'Time'], rows: [['Monday']] });
    expect(html).toMatch(/<tr><th scope="row" data-short(="")?>Monday<\/th><td><\/td><\/tr>/);
  });

  it('writes the cells of the rowHeader column as th with scope="row" (Table Q-14)', async () => {
    const html = await render({
      caption: 'Days',
      head: ['Time', 'Day'],
      rows: [['2.5', 'Monday']],
      numeric: [0],
      rowHeader: 1,
    });
    expect(html).toMatch(
      /<tr><td data-num(="")? data-short(="")?>2\.5<\/td><th scope="row" data-short(="")?>Monday<\/th><\/tr>/,
    );
  });

  it('writes the id on the table element, and no id attribute with no id', async () => {
    const withId = await render({ ...table.fixtures.default, id: 'days' });
    expect(/<table[^>]*>/.exec(withId)?.[0]).toBe('<table id="days">');
    expect(/<table[^>]*>/.exec(await render(table.fixtures.default))?.[0]).toBe('<table>');
  });

  it('writes data-compact only when compact is true (Table Q-1)', async () => {
    expect(await render(table.fixtures.compact)).toMatch(/<div class="ui-table" data-compact[ =]/);
    expect(await render(table.fixtures.default)).not.toContain('data-compact');
    expect(await render({ ...table.fixtures.default, compact: false })).not.toContain(
      'data-compact',
    );
  });

  it('keeps the name of the table when the caption does not show', async () => {
    const html = await render(table.fixtures.captionHidden);
    const id = /aria-labelledby="([^"]+)"/.exec(html)?.[1];
    expect(html).toContain(
      `<caption id="${id}" data-hidden><span class="ui-visually-hidden">Orders</span></caption>`,
    );
  });

  it('shows the slot rowsContent in place of the rows', async () => {
    const container = await AstroContainer.create();
    const rows = '<tbody><tr><th scope="row"><a href="/a">Monday</a></th></tr></tbody>';
    const html = await container.renderToString(Table, {
      props: { caption: 'Days', head: ['Day'], rows: [['Monday']] },
      slots: { rowsContent: rows },
    });
    expect(html).toContain(`</caption>${rows}</table>`);
  });

  it('writes the total row in a tfoot after the rows, with a cell that names it (Table Q-18)', async () => {
    const html = await render(table.fixtures.total);
    const foot = /<\/tbody>(<tfoot>.*<\/tfoot>)<\/table>/s.exec(html)?.[1] ?? '';
    expect(foot).toMatch(
      /<tr><th scope="row" data-short(="")?>Total<\/th><td data-num(="")? data-short(="")?>2<\/td><td data-num(="")? data-short(="")?>748 kr<\/td><\/tr>/,
    );
    expect(await render(table.fixtures.default)).not.toContain('tfoot');
    expect(await render({ ...table.fixtures.default, total: [] })).not.toContain('tfoot');
  });

  it('fills a short total row, and names it in the column of rowHeader', async () => {
    const html = await render({
      caption: 'Days',
      head: ['Time', 'Day', 'Note'],
      rows: [['2.5', 'Monday', '']],
      rowHeader: 1,
      total: ['2.5', 'Total'],
    });
    expect(html).toMatch(
      /<tfoot><tr><td data-short(="")?>2\.5<\/td><th scope="row" data-short(="")?>Total<\/th><td><\/td><\/tr><\/tfoot>/,
    );
    await expect(render({ ...table.fixtures.total, total: ['', '2'] })).rejects.toThrow(
      /total: the cell that names the total row is empty/,
    );
  });

  it('writes the total row after the slot rowsContent', async () => {
    const container = await AstroContainer.create();
    const rows = '<tbody><tr><th scope="row"><a href="/a">Monday</a></th></tr></tbody>';
    const html = await container.renderToString(Table, {
      props: { caption: 'Days', head: ['Day'], rows: [['Monday']], total: ['Total'] },
      slots: { rowsContent: rows },
    });
    expect(html).toContain(`${rows}<tfoot><tr><th scope="row" data-short`);
    expect(html).toMatch(/>Total<\/th><\/tr><\/tfoot><\/table>/);
  });

  it('writes data-short on each cell of 1 to 32 characters, and on no header cell (Table Q-19)', async () => {
    const html = await render({
      caption: 'Checks',
      head: ['Rule', 'Result', 'Note'],
      rows: [
        ['R-M10', '', 'A note of 32 characters is short'],
        ['R-M11', 'Pass', 'A note of 33 characters can wrap.'],
      ],
      total: ['Total', '', 'A note of 33 characters can wrap.'],
    });
    const short = [...html.matchAll(/<t[dh][^>]* data-short(?:="")?>([^<]*)</g)];
    expect(short.map((match) => match[1])).toEqual([
      'R-M10',
      'A note of 32 characters is short',
      'R-M11',
      'Pass',
      'Total',
    ]);
    expect(tagsOf(html, 'th').filter((tag) => /scope="col".*data-short/.test(tag))).toEqual([]);
  });

  it('sends 1 script for the scroll box, and a second one only with stickyHead or with the slot rowsContent', async () => {
    const scriptsIn = (html: string) => html.split('<script').length - 1;
    expect(scriptsIn(await render(table.fixtures.default))).toBe(1);
    expect(scriptsIn(await render(table.fixtures.stickyHead))).toBe(2);
    const container = await AstroContainer.create();
    const html = await container.renderToString(Table, {
      props: { caption: 'Days', head: ['Day'], rows: [] },
      slots: { rowsContent: '<tbody></tbody>' },
    });
    expect(scriptsIn(html)).toBe(2);
  });

  it('marks the scroll box of a header row that stays, and only with stickyHead (Table Q-22)', async () => {
    const boxOf = (html: string) => /<div[^>]*>/.exec(html)?.[0] ?? '';
    expect(boxOf(await render(table.fixtures.stickyHead))).toContain('data-ui-sticky-head');
    expect(await render(table.fixtures.default)).not.toContain('data-ui-sticky-head');
    expect(await render({ ...table.fixtures.default, stickyHead: false })).not.toContain(
      'data-ui-sticky-head',
    );
    expect(await render(table.fixtures.stickyHead)).not.toContain('data-fits');
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(table.fixtures))
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=/);
  });

  it('refuses a long row, an empty caption and a bad number column', async () => {
    await expect(render({ caption: 'Days', head: ['Day'], rows: [['a', 'b']] })).rejects.toThrow(
      /row 1 has 2 values for 1 header cells/,
    );
    await expect(render({ caption: '', head: ['Day'], rows: [] })).rejects.toThrow(
      /caption: the text is empty/,
    );
    await expect(
      render({ caption: 'Days', head: ['Day'], rows: [], numeric: [3] }),
    ).rejects.toThrow(/3 is not the index/);
  });

  it('writes the look of a row, and the words of the marked row (Table Q-32, Q-33)', async () => {
    expect(await render(table.fixtures.mutedRows)).toMatch(/<tr data-muted(="")?><th/);
    expect(await render(table.fixtures.markedRow)).toMatch(
      /<tr data-marked(="")?><th [^>]*>Old town<span class="ui-visually-hidden"> Your store<\/span><\/th>/,
    );
  });

  it('draws 1 bar in each cell of barColumn, with no text of its own (Table Q-34)', async () => {
    const html = await render(table.fixtures.bars);
    expect(html).toMatch(
      /82%<svg data-part="bar" aria-hidden="true" focusable="false">(?:<!--.*?-->)*<rect width="100%" height="100%"(?:><\/rect>|\/?>)(?:<!--.*?-->)*<rect width="82%" height="100%"/,
    );
    expect(html.match(/<svg data-part="bar"/g)).toHaveLength(4);
    expect(html.match(/<rect /g)).toHaveLength(6);
  });

  it('keeps the names of the columns for a screen reader with headHidden (Table Q-36)', async () => {
    expect(await render(table.fixtures.headHidden)).toContain(
      '<th scope="col"><span class="ui-visually-hidden">Fact</span></th>',
    );
  });
});

describe('W22-1 the Table stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(table.fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toEqual(fixture);
    }
  });
});
