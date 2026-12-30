import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { appNav } from '@odere-pro/ui-components-kit-core';
import AppNav from './AppNav.astro';
import * as stories from './stories/AppNav.stories.ts';

const { fixtures } = appNav;

const render = async (props: object = {}, slots: Record<string, string> = {}) => {
  const container = await AstroContainer.create();
  return container.renderToString(AppNav, { props: { ...props }, slots });
};

describe('S-1 AppNav renders the links to the pages of an app', () => {
  it('writes a native nav with its name and a list of native links', async () => {
    const html = await render(fixtures.default);
    expect(html).toMatch(/^<nav class="ui-app-nav" aria-label="Pages"/);
    expect(html.match(/<a href="#/g)).toHaveLength(4);
    expect(html).toContain('<p data-part="app-name">Runs</p>');
    expect(html).not.toMatch(/\sstyle=|\son\w+=/);
  });

  it('marks the current page 1 time, and names it in the top bar for the eye only', async () => {
    const html = await render(fixtures.default);
    expect(html.match(/aria-current/g)).toHaveLength(1);
    expect(html).toMatch(/<a href="#chats"[^>]*aria-current="page"/);
    expect(html).toContain('<p data-part="page-name" aria-hidden="true">Chats</p>');
    const none = await render(fixtures.noCurrent);
    expect(none).not.toMatch(/aria-current|page-name/);
  });

  it('S-5 hides the button until the script runs, and points it at its own list', async () => {
    const html = await render(fixtures.default);
    const button = /<button[^>]*>/.exec(html)?.[0] ?? '';
    const list = /<ul id="([^"]+)"/.exec(html)?.[1];
    expect(button).toMatch(/\shidden/);
    expect(button).toContain('aria-expanded="false"');
    expect(button).toContain(`aria-controls="${String(list)}"`);
    expect(html).toMatch(/<span class="ui-visually-hidden">List of pages<\/span>/);
  });

  it('M-1 draws each icon at 20 px, and none for a link with no icon', async () => {
    const icons = (html: string) => html.slice(html.indexOf('<ul')).match(/<svg[^>]*>/g) ?? [];
    const drawn = icons(await render(fixtures.default));
    expect(drawn).toHaveLength(4);
    for (const icon of drawn) expect(icon).toMatch(/aria-hidden="true".* width="20" height="20"/);
    expect(icons(await render(fixtures.noIcons))).toEqual([]);
  });

  it('puts the slot end after the list, and no box with no content', async () => {
    const html = await render(fixtures.default, { end: '<button>Filters</button>' });
    expect(html).toMatch(/<\/ul>\s*<div data-part="end"><button>Filters<\/button><\/div>/);
    expect(await render(fixtures.default)).not.toContain('data-part="end"');
  });

  it('S-1 writes a hidden button "More" with a hidden copy of each link, and marks 1 current page', async () => {
    const html = await render(fixtures.moreLabel);
    const [bar = '', more = ''] = html.split(/<div(?=[^>]*data-part="more")/);
    const button = /<button(?=[^>]*data-part="more-button")[^>]*>/.exec(more)?.[0] ?? '';
    const list = /<ul id="([^"]+)"/.exec(more)?.[1];
    expect(more).toMatch(/^[^>]*\shidden/);
    expect(button).toContain('aria-expanded="false"');
    expect(button).toContain(`aria-controls="${String(list)}"`);
    expect(more.match(/<li\b[^>]*\shidden/g)).toHaveLength(7);
    expect(more).not.toContain('aria-current');
    const hrefs = (part: string) => part.match(/href="[^"]+"/g);
    expect(hrefs(more)).toEqual(hrefs(bar));
    expect(await render(fixtures.default)).not.toMatch(/data-part="more/);
  });

  it('Q-16 writes no button with both aria-pressed and aria-expanded', async () => {
    for (const [name, fixture] of Object.entries(fixtures)) {
      const buttons = (await render(fixture)).match(/<button[^>]*>/g) ?? [];
      expect(
        buttons.filter((tag) => tag.includes('aria-expanded=')),
        name,
      ).not.toEqual([]);
      for (const tag of buttons) expect(tag, name).not.toContain('aria-pressed');
    }
  });

  it('puts each group in a list with the name of the group, after the items with no group', async () => {
    const html = await render(fixtures.groups);
    const names = [...html.matchAll(/<p id="([^"]+)">([^<]+)<\/p>/g)];
    expect(names.map(([, , label]) => label)).toEqual(['Guides', 'Decisions']);
    for (const [, id] of names) expect(html).toContain(`aria-labelledby="${String(id)}"`);
    expect(new Set(names.map(([, id]) => id)).size).toBe(2);
    expect(html.match(/<a href="#/g)).toHaveLength(5);
    expect(html.match(/aria-current/g)).toHaveLength(1);
    expect(html.indexOf('All documents')).toBeLessThan(html.indexOf('Guides'));
    expect(await render(fixtures.default)).not.toContain('data-part="group"');
  });

  it('writes a native button for an item with a value, and a copy of it under "More"', async () => {
    const html = await render({ ...fixtures.buttonItem, moreLabel: 'More' });
    const button = '<button type="button" data-part="link" data-value="new-order">';
    expect(html.split(button)).toHaveLength(3);
    expect(html).toMatch(/<span aria-hidden="true" data-part="icon">/);
  });

  it('writes the count after the label, with a space between them', async () => {
    const html = await render(fixtures.counts);
    expect(html).toMatch(/Chats\s*<\/span>\s+<span data-part="count">3<\/span>/);
    expect(html.match(/data-part="count"/g)).toHaveLength(2);
  });

  it('refuses a wrong item and an icon that the library does not have', async () => {
    await expect(render({ ...fixtures.default, items: [] })).rejects.toThrow(/items: the list/);
    const items = [{ label: 'Home', href: '#home', icon: 'castle' }];
    await expect(render({ ...fixtures.default, items })).rejects.toThrow(/"castle" is not an icon/);
  });
});

describe('S-1 the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toEqual(fixture);
    }
  });
});
