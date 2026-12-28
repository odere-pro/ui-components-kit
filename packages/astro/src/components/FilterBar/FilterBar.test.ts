import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { filterBar, type FilterBarProps } from '@odere-pro/ui-components-kit-core';
import FilterBar from './FilterBar.astro';
import * as stories from './stories/FilterBar.stories.ts';

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(FilterBar, { props: { ...props } });
  const root = /<div class="ui-filter-bar"[^>]*>/.exec(html)?.[0] ?? '';
  const group = /<div role="group"[^>]*>/.exec(html)?.[0] ?? '';
  const chips = [...html.matchAll(/<button[^>]*>/g)].map((match) => match[0]);
  return { html, root, group, chips };
};

const fixtures = filterBar.fixtures;

describe('W23-1 FilterBar renders a hidden group of chips and a live region', () => {
  it('writes the root with the table id, the count template and hidden', async () => {
    const { root } = await render(fixtures.default);
    expect(root).toMatch(/\sdata-ui-filter-bar[\s=>]/);
    expect(root).toContain('data-table="orders"');
    expect(root).toContain('data-count="{shown} of {total} rows in {caption}"');
    expect(root).toMatch(/\shidden[\s=>]/);
  });

  it('C-2 writes the id of a list in place of a table, and the id of the search field', async () => {
    const { label, filters, count } = fixtures.default as FilterBarProps;
    const { root } = await render({
      label,
      filters,
      count,
      list: 'tasks',
      searchField: 'find-task',
    });
    expect(root).toContain('data-list="tasks"');
    expect(root).toContain('data-search-field="find-task"');
    expect(root).not.toContain('data-table');
    expect((await render(fixtures.default)).root).not.toMatch(/data-list|data-search-field/);
  });

  it('writes a group named by the label', async () => {
    const { group } = await render(fixtures.default);
    expect(group).toContain('aria-label="Filter"');
  });

  it('writes one chip Button for each filter, the first one pressed', async () => {
    const { chips, html } = await render(fixtures.default);
    expect(chips).toHaveLength(3);
    chips.forEach((chip) => {
      expect(chip).toContain('class="ui-button"');
      expect(chip).toContain('type="button"');
      expect(chip).toContain('data-variant="chip"');
    });
    expect(chips.map((chip) => /aria-pressed="(\w+)"/.exec(chip)?.[1])).toEqual([
      'true',
      'false',
      'false',
    ]);
    expect(chips[0]).toMatch(/\sdata-value(="")?[\s>]/);
    expect(chips[1]).toContain('data-value="Pass"');
    expect(html).toMatch(/><span data-part="label">All<\/span><\/button>/);
    expect(html).toMatch(/><span data-part="label">Fail<\/span><\/button>/);
  });

  it('writes one chip for each of the 9 filters of the long fixture', async () => {
    const { chips } = await render(fixtures.long);
    expect(chips).toHaveLength(9);
    expect(chips[8]).toContain('data-value="group-8"');
  });

  it('writes an empty live region after the group, not in it', async () => {
    const { html } = await render(fixtures.default);
    expect(html).toMatch(/<\/button>\s*<\/div>\s*<p role="status"><\/p>\s*<\/div>/);
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(fixtures)) {
      const { html } = await render(fixture);
      expect(html).not.toMatch(/<[^>]*\s(style|on\w+)=/);
    }
  });

  it('refuses a first chip that does not show all rows, and an empty table', async () => {
    await expect(
      render({ ...fixtures.default, filters: [{ value: 'Pass', label: 'Pass' }] }),
    ).rejects.toThrow(/no chip shows all rows/);
    await expect(render({ ...fixtures.default, table: '' })).rejects.toThrow(
      /table: the FilterBar has no table and no list to filter/,
    );
  });
});

describe('W23-1 the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toEqual(fixture);
    }
  });
});
