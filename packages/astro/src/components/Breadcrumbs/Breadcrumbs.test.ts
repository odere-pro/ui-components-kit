import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { breadcrumbs } from '@odere-pro/ui-components-kit-core';
import { expectStories } from '../../test/render.ts';
import Breadcrumbs from './Breadcrumbs.astro';
import * as stories from './Breadcrumbs.stories.ts';

const { fixtures } = breadcrumbs;

const render = async (props: object | undefined): Promise<string> => {
  const container = await AstroContainer.create();
  return (await container.renderToString(Breadcrumbs, { props: { ...props } })).trim();
};

const levelsOf = (html: string) => html.match(/<li data-part="level">[\s\S]*?<\/li>/g) ?? [];
const partsOf = (html: string, part: string) =>
  html.match(new RegExp(`<span data-part="${part}" aria-hidden="true">\\s*<svg`, 'g')) ?? [];
const textOf = (html: string) => html.replace(/<[^>]+>/g, '').trim();

describe('DS-1 Breadcrumbs render the path to a page', () => {
  it('writes a named nav with 1 item for each level', async () => {
    const html = await render(fixtures.default);
    expect(html).toMatch(/^<nav class="ui-breadcrumbs" data-part="root" aria-label="Path">/);
    expect(html).toContain('<ol role="list" data-part="list">');
    expect(levelsOf(html).map(textOf)).toEqual(['Stores', 'Malmö', 'Opening hours']);
  });

  it('writes a link for each level but the last one, which is the current page', async () => {
    const html = await render(fixtures.default);
    const [first = '', second = '', last = ''] = levelsOf(html);
    expect(first).toContain('href="/stores"');
    expect(second).toContain('href="/stores/malmo"');
    expect(last).toContain('<span data-part="current" aria-current="page">Opening hours</span>');
    expect(last).not.toContain('<a');
    expect(html.match(/aria-current/g)).toHaveLength(1);
  });

  it('writes no link for the last item when it has an address', async () => {
    const html = await render({ label: 'Path', items: [{ label: 'Stores', href: '/stores' }] });
    expect(html).not.toMatch(/<a |\/stores/);
  });

  it('writes a chevron between 2 levels, and 1 back chevron at the level directly above', async () => {
    const html = await render(fixtures.long);
    expect(partsOf(html, 'divider')).toHaveLength(4);
    expect(partsOf(html, 'back')).toHaveLength(1);
    expect(levelsOf(html)[3]).toContain('data-part="back"');
    const one = await render(fixtures.onlyCurrent);
    expect(one).not.toMatch(/<svg|<a /);
  });

  it.each(Object.entries(fixtures))(
    'writes no style, no handler and no script for %s',
    async (_, fixture) => {
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=|<script/);
    },
  );

  it('keeps the class and the id of the page', async () => {
    const html = await render({ ...fixtures.default, class: 'top', id: 'place' });
    expect(html).toContain('class="ui-breadcrumbs top"');
    expect(html).toContain('id="place"');
  });

  it.each([
    ['an empty label', { ...fixtures.default, label: '' }, /Breadcrumbs:.*label/],
    ['an empty list', { label: 'Path', items: [] }, /Breadcrumbs:.*items/],
    [
      'a level with no address',
      { label: 'Path', items: [{ label: 'Stores' }, { label: 'Malmö' }] },
      /items\[0\]\.href/,
    ],
  ])('refuses %s', async (_, props, message) => {
    await expect(render(props)).rejects.toThrow(message);
  });
});

expectStories(stories, fixtures);
