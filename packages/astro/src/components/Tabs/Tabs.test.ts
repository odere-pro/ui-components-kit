import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { tabs } from '@odere-pro/ui-components-kit-core';
import { expectStories } from '../../test/render.ts';
import Tabs from './Tabs.astro';
import * as stories from './stories/Tabs.stories.ts';

const { fixtures } = tabs;

const render = async (props: object | undefined, slots: Record<string, string> = {}) => {
  const container = await AstroContainer.create();
  return (await container.renderToString(Tabs, { props: { ...props }, slots })).trim();
};

const rowOf = (html: string) => /<(?:div|ul)[^>]*data-part="row"[^>]*>/.exec(html)?.[0] ?? '';
const tabsOf = (html: string) => html.match(/<(?:button|a)\b[^>]*data-part="tab"[^>]*>/g) ?? [];
const closesOf = (html: string) => html.match(/<button[^>]*data-part="close"[^>]*>/g) ?? [];
const valueOf = (tag: string, name: string) => new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1];

describe('DS-1 Tabs renders a row of tabs or of links', () => {
  it('writes a hidden tablist with its name, and 1 current tab', async () => {
    const html = await render(fixtures.default);
    expect(html).toMatch(/^<div class="ui-tabs" data-part="root" data-ui-tabs/);
    const row = rowOf(html);
    expect(row).toContain('role="tablist"');
    expect(row).toContain('aria-label="Views of the product"');
    expect(row).toMatch(/\shidden/);
    const list = tabsOf(html);
    expect(list.map((tab) => valueOf(tab, 'aria-selected'))).toEqual(['true', 'false', 'false']);
    expect(list.map((tab) => valueOf(tab, 'tabindex'))).toEqual(['0', '-1', '-1']);
    expect(list.map((tab) => valueOf(tab, 'aria-controls'))).toEqual([
      'product-facts',
      'product-stock',
      'product-history',
    ]);
    expect(new Set(list.map((tab) => valueOf(tab, 'id'))).size).toBe(3);
    expect(html.match(/role="presentation"/g)).toHaveLength(3);
  });

  it('writes a native nav with links, and aria-current on the current one', async () => {
    const html = await render(fixtures.links);
    expect(html).toMatch(/^<nav class="ui-tabs"[^>]*aria-label="Pages of the settings"/);
    expect(html).not.toMatch(/role="tab|tabindex|aria-selected|presentation/);
    expect(rowOf(html)).toMatch(/^<ul[^>]*role="list"/);
    expect(rowOf(html)).not.toContain('hidden');
    const current = tabsOf(html).map((link) => [
      valueOf(link, 'href'),
      valueOf(link, 'aria-current'),
    ]);
    expect(current).toEqual([
      ['#store', undefined],
      ['#team', 'page'],
      ['#delivery', undefined],
    ]);
  });

  it('puts the close button next to its tab, out of the Tab order, and tells of the Delete key', async () => {
    const html = await render(fixtures.closable);
    const closes = closesOf(html);
    expect(closes).toHaveLength(3);
    for (const close of closes) expect(close).toMatch(/aria-hidden="true".*tabindex="-1"/);
    const [orders = '', prices = ''] = tabsOf(html);
    expect(orders).not.toMatch(/aria-keyshortcuts|aria-describedby/);
    expect(prices).toContain('aria-keyshortcuts="Delete"');
    const hint = valueOf(prices, 'aria-describedby');
    expect(html).toMatch(new RegExp(`<span id="${hint}" hidden[^>]*>\\s*Press Delete to close`));
    expect(html).not.toMatch(/<button[^>]*role="tab"[^>]*>(?:(?!<\/button>)[\s\S])*<button/);
    expect(await render(fixtures.default)).not.toMatch(/data-part="close"|-hint/);
  });

  it('writes the count after the label, and the full label as its title', async () => {
    const html = await render(fixtures.counts);
    expect(html).toMatch(
      /<span title="Stock">\s*Stock\s*<\/span> <span data-part="count">3<\/span>/,
    );
    expect(await render(fixtures.many)).toContain('title="Orders of each store in March"');
  });

  it('writes the slot actions after the row, and no box with no content', async () => {
    const html = await render(fixtures.closable, { actions: '<b>Open</b>' });
    expect(html).toMatch(/<div data-part="actions"><b>Open<\/b><\/div>\s*<\/div>(?:<script|$)/);
    expect(await render(fixtures.closable)).not.toContain('data-part="actions"');
  });

  it.each(Object.entries(fixtures))('writes no style and no handler for %s', async (_, fixture) => {
    expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=/);
  });

  it('refuses a wrong item and an icon that the library does not have', async () => {
    const item = { value: 'facts', label: 'Facts' };
    await expect(render({ label: 'Views', items: [item] })).rejects.toThrow(
      /Tabs: items\[0\]: an item needs a panel or a href/,
    );
    const items = [{ ...item, panel: 'facts', icon: 'castle' }];
    await expect(render({ label: 'Views', items })).rejects.toThrow(/"castle" is not an icon/);
  });
});

expectStories(stories, fixtures);
