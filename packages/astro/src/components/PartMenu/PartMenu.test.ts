import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { partMenu } from '@odere-pro/ui-components-kit-core';
import { expectStories } from '../../test/render.ts';
import PartMenu from './PartMenu.astro';
import * as stories from './stories/PartMenu.stories.ts';

const { fixtures } = partMenu;

const render = async (props: object | undefined): Promise<string> => {
  const container = await AstroContainer.create();
  return (await container.renderToString(PartMenu, { props: { ...props } })).trim();
};

describe('DS-1 PartMenu renders a native details with a nav of links', () => {
  it('has the label in the trigger of a closed Disclosure', async () => {
    const html = await render(fixtures.default);
    expect(html).toMatch(/^<details class="ui-disclosure ui-part-menu" data-part="root">/);
    expect(html).toMatch(/<span>On this page<\/span>\s*<\/summary>/);
  });

  it('has 1 named nav with a list of 1 link for each section', async () => {
    const html = await render(fixtures.default);
    expect(html).toMatch(/<nav data-part="nav" aria-label="On this page: Start">\s*<ul/);
    expect(html.match(/<ul role="list" data-part="list">/g)).toHaveLength(1);
    const links = [...html.matchAll(/<a class="ui-link" href="([^"]+)"\s*>([^<]+)<\/a\s*>/g)];
    expect(links.map(([, href, text]) => [href, text])).toEqual([
      ['#count', 'Count the stock'],
      ['#order', 'Order goods'],
      ['#check', 'Check a delivery'],
    ]);
  });

  it('puts the headings of a section in a list in its row, and the number before the label', async () => {
    const html = await render(fixtures.levels);
    expect(html.match(/<nav/g)).toHaveLength(1);
    const row = html.slice(html.indexOf('#order"'), html.indexOf('#check"'));
    expect(row).toMatch(/^#order"\s*>1\.2 Order goods<\/a\s*>\s*<ul role="list" data-part="list">/);
    expect(row.match(/href="[^"]+"/g)).toEqual(['href="#order-week"', 'href="#order-today"']);
    expect(row).toMatch(/An order for today<\/a\s*>\s*<\/li>\s*<\/ul>\s*<\/li>/);
  });

  it.each(Object.entries(fixtures))(
    'writes no style, no handler and no script for %s, so it works with no script',
    async (_, fixture) => {
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=|<script/);
    },
  );

  it('gives the class and the id of the page to the root', async () => {
    const html = await render({ ...fixtures.default, class: 'top', id: 'menu-1' });
    const root = /^<details[^>]*>/.exec(html)?.[0];
    expect(root).toContain('class="ui-disclosure ui-part-menu top"');
    expect(root).toContain('id="menu-1"');
  });

  it('refuses an empty list', async () => {
    await expect(render({ ...fixtures.default, items: [] })).rejects.toThrow(
      /PartMenu: items: the list has no section/,
    );
  });
});

expectStories(stories, fixtures);
