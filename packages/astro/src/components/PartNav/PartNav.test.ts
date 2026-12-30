import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { partNav } from '@odere-pro/ui-components-kit-core';
import PartNav from './PartNav.astro';
import * as stories from './stories/PartNav.stories.ts';

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(PartNav, { props: { ...props } });
  const nav = /<nav[^>]*>/.exec(html)?.[0] ?? '';
  const rows = [...html.matchAll(/<li[^>]*>[\s\S]*?<\/li>/g)].map((match) => match[0]);
  return { html, nav, rows };
};

const fixtures = partNav.fixtures;

describe('W23-3 PartNav renders a named nav with an ordered list of parts', () => {
  it('writes a nav named by the label, with an ol of role list', async () => {
    const { html, nav } = await render(fixtures.default);
    expect(nav).toContain('class="ui-part-nav"');
    expect(nav).toContain('aria-label="Parts"');
    expect(html).toMatch(/<nav[^>]*>\s*<ol role="list">/);
  });

  it('writes each row with the part number for scrollspy, a hidden counter and a Link', async () => {
    const { rows } = await render(fixtures.default);
    expect(rows).toHaveLength(2);
    expect(rows[1]).toMatch(/^<li data-part-link="2">/);
    expect(rows[1]).toMatch(/<span aria-hidden="true">2<\/span>/);
    expect(rows[1]).toContain('class="ui-link"');
    expect(rows[1]).toContain('href="#use"');
    expect(rows[1]).toMatch(/>Use it<\/a>/);
  });

  it('Q-7 gives each Link its full label in the title', async () => {
    const { rows } = await render(fixtures.default);
    expect(rows[0]).toContain('title="Start"');
    expect(rows[1]).toContain('title="Use it"');
  });

  it('writes the time after the Link, and nothing for a part with no time', async () => {
    const { rows } = await render(fixtures.time);
    expect(rows[0]).toMatch(/>Start<\/a>\s*<\/span>\s+<span data-part="time">4 min<\/span>/);
    expect(rows[2]).not.toContain('data-part="time"');
    const empty = { id: 'start', number: '1', label: 'Start', time: ' ' };
    expect((await render({ label: 'Parts', parts: [empty] })).html).not.toContain('"time"');
  });

  it('writes no aria-current: only the behaviour scrollspy writes it', async () => {
    for (const fixture of Object.values(fixtures)) {
      const { html } = await render(fixture);
      expect(html).not.toContain('aria-current');
    }
  });

  it('writes one row for each of the 12 parts of the long fixture', async () => {
    const { rows } = await render(fixtures.long);
    expect(rows).toHaveLength(12);
    expect(rows[11]).toContain('data-part-link="12"');
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(fixtures)) {
      const { html } = await render(fixture);
      expect(html).not.toMatch(/<[^>]*\s(style|on\w+)=/);
    }
  });

  it('refuses a part whose number is not its place', async () => {
    const part = { id: 'start', number: '1', label: 'Start' };
    await expect(
      render({ ...fixtures.default, parts: [part, { ...part, id: 'again' }] }),
    ).rejects.toThrow(/the number of "again" is "1", not its place "2"/);
  });
});

describe('W23-3 the PartNav stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toEqual(fixture);
    }
  });
});
