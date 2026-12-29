import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { docLayout } from '@odere-pro/ui-components-kit-core';
import DocLayout from './DocLayout.astro';
import DocWithParts from './stories/DocWithParts.astro';
import * as stories from './stories/DocLayout.stories.ts';

const slots = {
  left: '<ul><li>Start</li></ul>',
  default: '<p>The first paragraph.</p>',
  right: '<ul><li>Overview</li></ul>',
};

const render = async (props: object | undefined, filled: Record<string, string> = slots) => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(DocLayout, {
    props: { ...props },
    slots: filled,
  });
  const article = /<article[^>]*>[\s\S]*?<\/article>/.exec(html)?.[0] ?? '';
  return { html, article };
};

describe('W23-4 DocLayout renders a Frame with the document in an article', () => {
  it('writes the landmarks of the Frame with the 2 names', async () => {
    const { html } = await render(docLayout.fixtures.default);
    expect(html).toMatch(/<aside[^>]*aria-label="Guides"[^>]*>\s*<ul><li>Start<\/li><\/ul>/);
    expect(html).toMatch(
      /<aside[^>]*aria-label="On this page"[^>]*>\s*<ul><li>Overview<\/li><\/ul>/,
    );
    expect(html.match(/<main\b/g)).toHaveLength(1);
  });

  it('puts the article in the main slot', async () => {
    const { html } = await render(docLayout.fixtures.default);
    expect(html).toMatch(/<main[^>]*>\s*<article class="ui-doc-layout">/);
  });

  it('writes the Kicker, the h1 title and the slot in the article, in that order', async () => {
    const { article } = await render(docLayout.fixtures.default);
    expect(article).toMatch(
      /<p class="ui-kicker">Guides<\/p>\s*<h1>A guide<\/h1>\s*<p>The first paragraph\.<\/p>/,
    );
  });

  it('writes no Kicker without kicker, so the title comes first', async () => {
    const { article } = await render(docLayout.fixtures.noKicker);
    expect(article).not.toContain('ui-kicker');
    expect(article).toMatch(/<article class="ui-doc-layout">\s*<h1>A guide<\/h1>/);
  });

  it('S-1 writes no right aside when the right slot has no content', async () => {
    const one = { left: slots.left, default: slots.default };
    for (const props of [docLayout.fixtures.default, docLayout.fixtures.leftOnly]) {
      const { html } = await render(props, one);
      expect(html.match(/<aside\b/g)).toHaveLength(1);
    }
  });

  it('S-1 passes the slot top to the Frame, and leaves an empty left column out', async () => {
    const top = '<nav>Pages</nav>';
    const both = await render(docLayout.fixtures.default, { ...slots, top });
    expect(both.html).toMatch(/<header data-slot="top">\s*<nav>Pages<\/nav>\s*<\/header>\s*<aside/);
    const one = await render(docLayout.fixtures.leftOnly, { default: slots.default, top });
    expect(one.html).not.toContain('<aside');
  });

  it('passes skipLabel to the Frame', async () => {
    const { html } = await render(docLayout.fixtures.skipLink);
    expect(html).toMatch(/<a href="#main"[^>]*>Skip to the content<\/a>/);
    expect((await render(docLayout.fixtures.default)).html).not.toMatch(/<a\b/);
  });

  it('Q-7 passes rightWideOnly to the Frame', async () => {
    expect((await render(docLayout.fixtures.rightWideOnly)).html).toContain(
      'data-ui-right-wide-only',
    );
    expect((await render(docLayout.fixtures.default)).html).not.toContain('wide-only');
  });

  it('keeps one h1, and a Part of level 2 and its Sections of level 3 go down with no gap', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(DocWithParts);
    expect(html.match(/<h[1-6]\b/g)).toEqual(['<h1', '<h2', '<h3', '<h3']);
    expect(html).toMatch(/<section class="ui-part" id="set-up" tabindex="-1" data-part="3">/);
  });

  it('writes no style attribute and no inline handler', async () => {
    const { right, ...one } = slots;
    for (const fixture of Object.values(docLayout.fixtures)) {
      const { html } = await render(fixture, 'rightLabel' in fixture ? { ...one, right } : one);
      expect(html).not.toMatch(/\sstyle=|\son\w+=/);
    }
  });

  it('refuses an empty title and an empty name of the left slot', async () => {
    await expect(render({ ...docLayout.fixtures.default, title: '' })).rejects.toThrow(
      /title: the text is empty/,
    );
    await expect(render({ ...docLayout.fixtures.default, leftLabel: ' ' })).rejects.toThrow(
      /leftLabel: the text is empty/,
    );
  });
});

describe('W23-4 the DocLayout stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture in its args', () => {
    const named = stories as unknown as Record<string, { args?: Record<string, unknown> }>;
    for (const [name, fixture] of Object.entries(docLayout.fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toMatchObject(fixture);
      expect(Object.keys(story?.args ?? {}).sort(), name).toEqual(
        [...Object.keys(fixture), 'slots'].sort(),
      );
    }
  });
});
