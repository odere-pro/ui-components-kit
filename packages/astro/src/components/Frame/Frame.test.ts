import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { frame } from '@odere-pro/ui-components-kit-core';
import Frame from './Frame.astro';
import * as stories from './stories/Frame.stories.ts';

const slots = {
  left: '<ul><li>Start</li></ul>',
  default: '<p>The first paragraph of the page.</p>',
  right: '<ul><li>Overview</li></ul>',
};

const render = async (props: object | undefined, filled: Record<string, string> = slots) => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Frame, { props: { ...props }, slots: filled });
  return { html, tags: html.match(/<(aside|main|a)\b[^>]*>/g) ?? [] };
};

describe('W23-2 Frame renders the 3 slots in native landmarks', () => {
  it('writes the left aside, the main and the right aside, in that order', async () => {
    const { html } = await render(frame.fixtures.default);
    expect(html).toMatch(
      /<div class="ui-frame">\s*<aside[^>]*>\s*<ul><li>Start<\/li><\/ul>\s*<\/aside>\s*<main[^>]*>\s*<p>The first paragraph of the page\.<\/p>\s*<\/main>\s*<aside[^>]*>\s*<ul><li>Overview<\/li><\/ul>\s*<\/aside>/,
    );
  });

  it('names each aside from its label prop, and lets the keyboard reach it', async () => {
    const { tags } = await render(frame.fixtures.long);
    const [left, , right] = tags;
    expect(left).toContain('aria-label="All the pages of the full site"');
    expect(right).toContain('aria-label="All the sections on this page"');
    for (const aside of [left, right]) expect(aside).toContain('tabindex="0"');
    expect(left).toContain('data-slot="left"');
    expect(right).toContain('data-slot="right"');
  });

  it('writes one main, with no role and no label of its own', async () => {
    const { html, tags } = await render(frame.fixtures.default);
    expect(html.match(/<main\b/g)).toHaveLength(1);
    expect(tags[1]).not.toMatch(/\srole=|aria-label/);
  });

  it('S-1 writes no right aside when the right slot has no content', async () => {
    const text = '<p>Text.</p>';
    for (const filled of [{ default: text }, { default: text, right: ' \n ' }]) {
      const { html, tags } = await render(frame.fixtures.default, filled);
      expect(html.match(/<aside\b/g)).toHaveLength(1);
      expect(tags[0]).toContain('data-slot="left"');
    }
  });

  it('S-1 takes no rightLabel for a page with 1 side slot, and draws a right slot with no name', async () => {
    const { right, ...one } = slots;
    const { html } = await render(frame.fixtures.leftOnly, one);
    expect(html.match(/<aside\b/g)).toHaveLength(1);
    const both = await render(frame.fixtures.leftOnly, { ...one, right });
    const asides = both.html.match(/<aside\b[^>]*>/g) ?? [];
    expect(asides).toHaveLength(2);
    expect(asides[0]).toContain('aria-label');
    expect(asides[1]).not.toContain('aria-label');
  });

  it('writes no skip link without skipLabel', async () => {
    const { html } = await render(frame.fixtures.default);
    expect(html).not.toMatch(/<a\b/);
  });

  it('writes the skip link to the main slot first, when skipLabel has a value', async () => {
    const { html, tags } = await render(frame.fixtures.skipLink);
    expect(tags[0]).toMatch(/^<a\b[^>]*href="#main"/);
    expect(html).toContain('>Skip to the content</a>');
    expect(tags.find((tag) => tag.startsWith('<main'))).toContain('id="main"');
  });

  it('S-1 puts the header slot first in the main, above the content', async () => {
    const { html } = await render(frame.fixtures.leftOnly, {
      left: slots.left,
      header: '<header><h1>Orders</h1></header>',
      default: slots.default,
    });
    expect(html).toMatch(
      /<main id="main" tabindex="-1">\s*<header><h1>Orders<\/h1><\/header>\s*<div data-slot="content">\s*<p>The first paragraph of the page\.<\/p>\s*<\/div>\s*<\/main>/,
    );
  });

  it('S-1 writes no content box when the header slot has no content', async () => {
    const { html } = await render(frame.fixtures.default, { ...slots, header: ' \n ' });
    expect(html).not.toContain('data-slot="content"');
  });

  it('writes no style attribute and no inline handler', async () => {
    const { right, ...one } = slots;
    for (const fixture of Object.values(frame.fixtures)) {
      const { html } = await render(fixture, 'rightLabel' in fixture ? { ...one, right } : one);
      expect(html).not.toMatch(/\sstyle=|\son\w+=/);
    }
  });

  it('refuses an empty name of the left slot', async () => {
    await expect(render({ leftLabel: '', rightLabel: 'On this page' })).rejects.toThrow(
      /leftLabel: the text is empty/,
    );
  });
});

describe('W23-2 the Frame stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture in its args', () => {
    const named = stories as unknown as Record<string, { args?: Record<string, unknown> }>;
    for (const [name, fixture] of Object.entries(frame.fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toMatchObject(fixture);
      expect(Object.keys(story?.args ?? {}).sort(), name).toEqual(
        [...Object.keys(fixture), 'slots'].sort(),
      );
    }
  });
});
