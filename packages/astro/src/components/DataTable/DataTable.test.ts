import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { dataTable } from '@odere-pro/ui-components-kit-core';
import DataTable from './DataTable.astro';
import * as stories from './DataTable.stories.ts';

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(DataTable, { props: { ...props } });
};

const tableTag = (html: string) => /<table[^>]*>/.exec(html)?.[0];

const tagsOf = (html: string, tag: string) =>
  html.match(new RegExp(`<${tag}[\\s>][^>]*>?`, 'g')) ?? [];

describe('W22-5 DataTable renders the CSV text as a Table at build time', () => {
  it('writes the scroll box of the Table, named by the caption (DataTable Q-10)', async () => {
    const html = await render(dataTable.fixtures.default);
    const box = /<div[^>]*>/.exec(html)?.[0] ?? '';
    expect(box).toContain('class="ui-table"');
    expect(box).toContain('role="region"');
    expect(box).toContain('tabindex="0"');
    const id = /aria-labelledby="([^"]+)"/.exec(box)?.[1];
    expect(id).toMatch(/^ui-data-table-caption-/);
    expect(html).toContain(`<caption id="${id}">Each order</caption>`);
    expect(tableTag(html)).not.toContain('tabindex');
  });

  it('writes the id on the table element, and no id attribute with no id', async () => {
    expect(tableTag(await render(dataTable.fixtures.default))).toBe('<table id="orders">');
    expect(tableTag(await render(dataTable.fixtures.plain))).toBe('<table>');
  });

  it('writes the header row with scope="col" and each first cell as a row header', async () => {
    const html = await render(dataTable.fixtures.plain);
    expect(html).toMatch(
      /<thead><tr><th scope="col">city<\/th><th scope="col">people<\/th><\/tr><\/thead>/,
    );
    expect(html).toMatch(
      /<tr data-values(="")?><th scope="row">North town<\/th><td>1200<\/td><\/tr>/,
    );
  });

  it('writes an empty first cell as a plain cell, so no th is empty', async () => {
    const html = await render({ caption: 'x', csv: 'a,b\n,x' });
    expect(html).toMatch(/<tr data-values(="")?><td><\/td><td>x<\/td><\/tr>/);
  });

  it('writes the filter values of each row in data-values', async () => {
    const html = await render(dataTable.fixtures.default);
    expect(tagsOf(html, 'tr').slice(1)).toEqual([
      '<tr data-values="Pass late">',
      '<tr data-values="Fail">',
      '<tr data-values="Pass">',
    ]);
  });

  it('shows a Badge with the tone of its key when the whole cell text is a key of badges', async () => {
    const html = await render(dataTable.fixtures.default);
    expect(html).toContain(
      '<td><span class="ui-badge" data-tone="pass"><span aria-hidden="true"></span><span>Pass</span></span></td>',
    );
    expect(html).toContain('data-tone="fail"');
    expect(html).toContain('<td>late</td>');
    const exact = await render({
      caption: 'x',
      csv: 'a,b\nx,pass\ny,Pass ok',
      badges: { Pass: 'pass' },
    });
    expect(exact).not.toContain('ui-badge');
  });

  it('shows an AgentState when the whole cell text is a key of agentStates (DataTable Q-13)', async () => {
    const html = await render(dataTable.fixtures.agentStates);
    expect(html).toContain(
      '<span class="ui-agent-state" data-state="waiting-for-input"><span aria-hidden="true"></span><span>waiting for input</span></span></td>',
    );
    for (const state of ['working', 'error', 'done'])
      expect(html).toContain(`data-state="${state}"`);
    expect(html).not.toContain('ui-badge');
  });

  it('writes the kind of a column on its header cell and its cells (DataTable Q-5)', async () => {
    const html = await render({
      caption: 'x',
      csv: 'Session,State,Branch,Age\nA,done,agent/a,2 min',
      columns: { State: 'text', Branch: 'code', Age: 'number' },
    });
    expect(html).toContain('<th scope="col">State</th>');
    expect(html).toContain('<th scope="col" data-column="code">Branch</th>');
    expect(html).toContain('<th scope="col" data-column="number">Age</th>');
    expect(html).toContain('<td>done</td>');
    expect(html).toContain('<td data-column="code">agent/a</td>');
    expect(html).toContain('<td data-column="number">2 min</td>');
  });

  it('writes data-compact and hides the caption as the Table does', async () => {
    const compact = await render(dataTable.fixtures.compact);
    expect(compact).toMatch(/<div class="ui-table" data-compact[ =]/);
    expect(compact).not.toContain('ui-visually-hidden');
    const hidden = await render(dataTable.fixtures.captionHidden);
    expect(hidden).toMatch(/<caption id="[^"]+" data-hidden>/);
    expect(hidden).toContain(
      '<span class="ui-visually-hidden">People of each town</span></caption>',
    );
    expect(await render(dataTable.fixtures.default)).not.toMatch(/data-compact|data-hidden/);
  });

  it('keeps a comma and a doubled quote inside quotes', async () => {
    const html = await render({
      caption: 'Quoted cells',
      csv: 'name,note\nitem-1,"one, two"\nitem-2,"say ""yes"""',
    });
    expect(html).toContain('<td>one, two</td>');
    expect(html).toContain('<td>say &quot;yes&quot;</td>');
  });

  it('writes the header row and an empty body for a CSV with no body row (DataTable Q-3)', async () => {
    const html = await render({ caption: 'No result yet', csv: 'name,result' });
    expect(html).toContain('<tbody></tbody>');
    expect(tagsOf(html, 'th')).toHaveLength(2);
  });

  it('writes 12 rows for the long fixture', async () => {
    const html = await render(dataTable.fixtures.long);
    expect(tagsOf(html, 'tr')).toHaveLength(13);
    expect(tagsOf(html, 'th').filter((tag) => tag.includes('scope="row"'))).toHaveLength(12);
  });

  it('writes the total row in a tfoot, with no filter values, no Badge and no AgentState', async () => {
    const html = await render(dataTable.fixtures.total);
    expect(html).toContain(
      '</tbody><tfoot><tr><th scope="row">Total of the 2 towns</th><td data-column="number">2000</td></tr></tfoot></table>',
    );
    const words = await render({
      caption: 'x',
      csv: 'a,b,c\nx,Pass,done',
      badges: { Pass: 'pass' },
      agentStates: { done: 'done' },
      filterColumns: ['b'],
      total: ['Pass', 'Pass'],
    });
    expect(words).toContain(
      '<tfoot><tr><th scope="row">Pass</th><td>Pass</td><td></td></tr></tfoot>',
    );
    expect(await render(dataTable.fixtures.plain)).not.toContain('tfoot');
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(dataTable.fixtures))
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=/);
  });

  it('fails the build for a bad CSV, an empty CSV or an empty caption, and names the cause', async () => {
    await expect(
      render({ caption: 'Uneven rows', csv: 'name,result\nitem-1\nitem-2,Pass,extra' }),
    ).rejects.toThrow(/DataTable: csv: line 2 has 1 values for 2 header cells/);
    await expect(render({ caption: 'x', csv: '' })).rejects.toThrow(/csv: the CSV text is empty/);
    await expect(render({ caption: '', csv: 'a' })).rejects.toThrow(/caption: the text is empty/);
  });
});

describe('W22-5 the DataTable stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(dataTable.fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toEqual(fixture);
    }
  });
});
