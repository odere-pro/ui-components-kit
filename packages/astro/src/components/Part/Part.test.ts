import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { part } from '@odere-pro/ui-components-kit-core';
import Part from './Part.astro';
import * as stories from './stories/Part.stories.ts';

const text = '<section class="ui-section" id="one"><h3>One</h3><p>Text.</p></section>';

const render = async (props: object | undefined, slot = text) => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Part, {
    props: { ...props },
    slots: { default: slot },
  });
  const tag = /<section[^>]*>/.exec(html)?.[0] ?? '';
  const head = /<header>[\s\S]*?<\/header>/.exec(html)?.[0] ?? '';
  return { html, tag, head };
};

describe('W23-3 Part renders a native section with a head and the slot', () => {
  it('writes a section with the id, the number and the class, and no role', async () => {
    const { tag } = await render(part.fixtures.default);
    expect(tag).toContain('id="start"');
    expect(tag).toContain('data-part="1"');
    expect(tag).toContain('class="ui-part"');
    expect(tag).not.toMatch(/\srole=|aria-label/);
  });

  it('writes the Kicker, the h1 title and the Lead in the head, in that order', async () => {
    const { head } = await render(part.fixtures.default);
    expect(head).toMatch(
      /<p class="ui-kicker">Part 1<\/p>\s*<h1>Start<\/h1>\s*<p class="ui-lead">What the part shows\.<\/p>/,
    );
  });

  it('writes the slot after the head', async () => {
    const { html } = await render(part.fixtures.default);
    expect(html).toMatch(/<\/header>\s*<section class="ui-section" id="one">/);
  });

  it('writes no Lead with no lead, and none with an empty lead', async () => {
    expect((await render(part.fixtures.noLead)).head).not.toContain('ui-lead');
    expect((await render({ ...part.fixtures.default, lead: '' })).head).not.toContain('ui-lead');
  });

  it('writes no Kicker with an empty kicker', async () => {
    const { head } = await render({ ...part.fixtures.default, kicker: '' });
    expect(head).not.toContain('ui-kicker');
    expect(head).toMatch(/^<header>\s*<h1>/);
  });

  it('writes the title as an h2 for level 2, the level in a DocLayout', async () => {
    const { head } = await render(part.fixtures.inDocLayout);
    expect(head).toContain('<h2>Set up</h2>');
    expect(head).not.toContain('<h1');
  });

  it('writes no visible number of its own', async () => {
    const { html, tag } = await render({ ...part.fixtures.default, number: '7' });
    expect(tag).toContain('data-part="7"');
    expect(html.replace(/<[^>]*>/g, ' ')).not.toContain('7');
  });

  it('Q-10 starts the title with the number, a full stop and 1 space', async () => {
    const numbered = part.fixtures.showNumber;
    const { head } = await render(numbered);
    expect(head).toMatch(/^<header>\s*<h1><span data-part="number">1\.<\/span> Start<\/h1>/);
    expect((await render({ ...numbered, level: 2 })).head).toContain(
      '<h2><span data-part="number">1.</span> Start</h2>',
    );
    expect((await render({ ...numbered, showNumber: false })).head).toContain('<h1>Start</h1>');
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(part.fixtures)) {
      const { html } = await render(fixture);
      expect(html).not.toMatch(/\sstyle=|\son\w+=/);
    }
  });

  it('refuses a level other than 1 or 2, an empty id, number and title', async () => {
    await expect(render({ ...part.fixtures.default, level: 3 })).rejects.toThrow(/h1 or an h2/);
    await expect(render({ ...part.fixtures.default, id: '' })).rejects.toThrow(
      /id: the id "" is not/,
    );
    await expect(render({ ...part.fixtures.default, title: ' ' })).rejects.toThrow(/title/);
    await expect(render({ ...part.fixtures.default, number: '' })).rejects.toThrow(/number/);
  });
});

describe('W23-3 the Part stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture in its args', () => {
    const named = stories as unknown as Record<string, { args?: Record<string, unknown> }>;
    for (const [name, fixture] of Object.entries(part.fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toMatchObject(fixture);
    }
  });
});
