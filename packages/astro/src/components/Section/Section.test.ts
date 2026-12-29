import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { section } from '@odere-pro/ui-components-kit-core';
import Section from './Section.astro';
import * as stories from './stories/Section.stories.ts';

const text = '<p>The first paragraph.</p><p>The second paragraph.</p>';

const render = async (props: object | undefined, slot = text) => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Section, {
    props: { ...props },
    slots: { default: slot },
  });
  const tag = /<section[^>]*>/.exec(html)?.[0] ?? '';
  return { html, tag };
};

describe('W23-1 Section renders a native section with a title and the slot', () => {
  it('writes a section with the id and the class of the layout, and no role', async () => {
    const { tag } = await render(section.fixtures.default);
    expect(tag).toContain('id="install"');
    expect(tag).toContain('class="ui-section"');
    expect(tag).toMatch(/\sdata-section[\s>=]/);
    expect(tag).not.toMatch(/\srole=|aria-label/);
  });

  it('writes the title as an h2 by default, then the slot', async () => {
    const { html } = await render(section.fixtures.default);
    expect(html).toMatch(/<h2>Install<\/h2>\s*<p>The first paragraph\.<\/p>/);
    expect(html).not.toContain('<h3');
  });

  it('writes the title as an h3 for level 3, the level in a DocLayout', async () => {
    const { html } = await render(section.fixtures.inDocLayout);
    expect(html).toMatch(/<h3>Run<\/h3>/);
    expect(html).not.toContain('<h2');
  });

  it('writes the long title as it is, with no number', async () => {
    const { html } = await render(section.fixtures.long);
    expect(html).toContain(`<h2>${section.fixtures.long?.title ?? 'none'}</h2>`);
  });

  it('Q-5 starts the title with the number and 1 space', async () => {
    const { html } = await render({ ...section.fixtures.default, number: '1.1' });
    expect(html).toContain('<h2><span data-part="number">1.1</span> Install</h2>');
  });

  it('Q-6 ends the title with a Link to the Section', async () => {
    const { html } = await render({
      ...section.fixtures.default,
      linkLabel: 'Link to Install',
    });
    const [, attributes] = /<h2>Install<a([^>]*)>\s*#\s*<\/a><\/h2>/.exec(html) ?? [];
    expect(attributes).toContain('href="#install"');
    expect(attributes).toContain('aria-label="Link to Install"');
    expect(attributes).toContain('class="ui-link"');
  });

  it('keeps the number and the Link with the slot titleContent', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(Section, {
      props: { ...section.fixtures.default, number: '1.1', linkLabel: 'Link to Install' },
      slots: { titleContent: '<code>install</code>' },
    });
    expect(html).toMatch(
      /<h2><span data-part="number">1\.1<\/span> <code>install<\/code><a[^>]*>\s*#\s*<\/a><\/h2>/,
    );
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(section.fixtures)) {
      const { html } = await render(fixture);
      expect(html).not.toMatch(/\sstyle=|\son\w+=/);
    }
  });

  it('refuses a level other than 2 or 3, an empty id and an empty title', async () => {
    await expect(render({ id: 'a', title: 'A', level: 1 })).rejects.toThrow(/h2 or an h3/);
    await expect(render({ id: '', title: 'A' })).rejects.toThrow(
      /id: the id "" is not the id of an element/,
    );
    await expect(render({ id: 'a', title: ' ' })).rejects.toThrow(/title: the text is empty/);
  });
});

describe('W23-1 the Section stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture in its args', () => {
    const named = stories as unknown as Record<string, { args?: Record<string, unknown> }>;
    for (const [name, fixture] of Object.entries(section.fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toMatchObject(fixture);
      expect(Object.keys(story?.args ?? {}).sort(), name).toEqual(
        [...Object.keys(fixture), 'slots'].sort(),
      );
    }
  });
});
