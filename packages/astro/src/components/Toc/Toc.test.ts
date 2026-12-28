import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { toc } from '@odere-pro/ui-components-kit-core';
import Toc from './Toc.astro';
import * as stories from './stories/Toc.stories.ts';

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Toc, { props: { ...props } });
  const nav = /<nav[^>]*>/.exec(html)?.[0] ?? '';
  const links = [...html.matchAll(/<a[^>]*>/g)].map((match) => match[0]);
  return { html, nav, links };
};

const fixtures = toc.fixtures;

describe('W23-2 Toc renders a named nav with a list of section Links', () => {
  it('writes a nav named by the label, with the part it lists', async () => {
    const { nav } = await render(fixtures.default);
    expect(nav).toContain('class="ui-toc"');
    expect(nav).toContain('aria-label="On this part"');
    expect(nav).toContain('data-toc="1"');
  });

  it('writes a ul of role list with one li and one Link for each section', async () => {
    const { html, links } = await render(fixtures.default);
    expect(html).toMatch(/<nav[^>]*>\s*<ul role="list">\s*<li>\s*<a/);
    expect(links).toHaveLength(2);
    expect(links[0]).toContain('class="ui-link"');
    expect(links[0]).toContain('href="#install"');
    expect(links[1]).toContain('href="#first-steps"');
    expect(html).toMatch(/>First steps<\/a>/);
  });

  it('Q-5 starts a label with its number, and Q-6 gives the full label in the title', async () => {
    const [install, steps] = fixtures.default.items;
    const items = [{ ...install, number: '1.1' }, steps];
    const { html, links } = await render({ ...fixtures.default, items });
    expect(html).toMatch(/>1\.1 Install<\/a>/);
    expect(links[0]).toContain('title="1.1 Install"');
    expect(links[1]).toContain('title="First steps"');
  });

  it('writes no aria-current: only the behaviour scrollspy writes it', async () => {
    for (const fixture of Object.values(fixtures)) {
      const { html } = await render(fixture);
      expect(html).not.toContain('aria-current');
    }
  });

  it('writes one Link for each of the 12 sections of the long fixture', async () => {
    const { links } = await render(fixtures.long);
    expect(links).toHaveLength(12);
    expect(links[11]).toContain('href="#long-section-12"');
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(fixtures)) {
      const { html } = await render(fixture);
      expect(html).not.toMatch(/<[^>]*\s(style|on\w+)=/);
    }
  });

  it('refuses an id that is not the id of an element, and an empty label', async () => {
    await expect(
      render({ ...fixtures.default, items: [{ id: '#install', label: 'Install' }] }),
    ).rejects.toThrow(/is not the id of an element/);
    await expect(render({ ...fixtures.default, label: '' })).rejects.toThrow(
      /label: the text is empty/,
    );
  });
});

describe('W23-2 the Toc stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toEqual(fixture);
    }
  });
});
