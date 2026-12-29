import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { pager } from '@odere-pro/ui-components-kit-core';
import { expectStories } from '../../test/render.ts';
import Pager from './Pager.astro';
import * as stories from './stories/Pager.stories.ts';

const { fixtures } = pager;

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return (await container.renderToString(Pager, { props: { ...props } })).trim();
};

const tagsOf = (html: string, part: string) =>
  html.match(new RegExp(`<(?:button|a|span)\\b[^>]*data-part="${part}"[^>]*>`, 'g')) ?? [];

describe('DS-1 Pager renders the pages of a list', () => {
  it('writes a native nav with its name, the range, the pages and the size in this order', async () => {
    const html = await render(fixtures.default);
    expect(html).toMatch(/^<nav class="ui-pager"[^>]*aria-label="Pages of the orders"/);
    expect(html.match(/data-part="(?:range|pages|size)"/g)).toEqual([
      'data-part="range"',
      'data-part="pages"',
      'data-part="size"',
    ]);
    expect(html).toMatch(/<p data-part="range" role="status">401 to 500 of 1,140<\/p>/);
    expect(tagsOf(html, 'number')).toHaveLength(5);
    expect(tagsOf(html, 'gap')).toHaveLength(2);
    for (const gap of tagsOf(html, 'gap')) expect(gap).toContain('aria-hidden="true"');
  });

  it('names each number, and marks the current one', async () => {
    const numbers = tagsOf(await render(fixtures.default), 'number');
    expect(numbers.filter((tag) => tag.includes('aria-current="page"'))).toHaveLength(1);
    expect(numbers[2]).toMatch(/type="button".*aria-label="Page 5"/);
    expect(numbers[2]).toContain('aria-current="page"');
  });

  it('keeps a disabled control in the Tab order', async () => {
    const [previous = ''] = tagsOf(await render(fixtures.first), 'previous');
    expect(previous).toContain('class="ui-button"');
    expect(previous).toContain('aria-disabled="true"');
    expect(previous).not.toMatch(/\sdisabled/);
  });

  it('writes links that work with no script, and a disabled link with no address', async () => {
    const html = await render(fixtures.links);
    expect(html).not.toContain('<button');
    expect(html.match(/href="[^"]*"/g)).toEqual(
      [1, 1, 2, 3, 4, 3].map((page) => `href="?page=${String(page)}"`),
    );
    const [previous = ''] = tagsOf(await render({ ...fixtures.links, page: 1 }), 'previous');
    expect(previous).toMatch(/^<a .*role="link"/);
    expect(previous).toContain('tabindex="0"');
    expect(previous).not.toContain('href');
  });

  it('writes no pages for 1 page, and the chosen number of rows', async () => {
    const html = await render(fixtures.onePage);
    expect(html).not.toContain('<ul');
    expect(html).toContain('<option value="100" selected');
    expect(await render(fixtures.first)).not.toContain('<select');
  });

  it('tells that the page waits for the rows', async () => {
    const html = await render(fixtures.loading);
    expect(html).toMatch(/^<nav[^>]*aria-busy="true"/);
    expect(html.match(/aria-disabled="true"/g)).toHaveLength(8);
    expect(await render(fixtures.default)).not.toContain('aria-busy');
  });

  it.each(Object.entries(fixtures))('writes no style and no handler for %s', async (_, fixture) => {
    expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=/);
  });

  it('refuses an address with no place for the page', async () => {
    await expect(render({ ...fixtures.links, href: '/orders' })).rejects.toThrow(
      'Pager: href: the text has no {page}',
    );
  });
});

expectStories(stories, fixtures);
