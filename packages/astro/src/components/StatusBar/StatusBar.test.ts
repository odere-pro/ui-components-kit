import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { statusBar } from '@odere-pro/ui-components-kit-core';
import { expectStories } from '../../test/render.ts';
import StatusBar from './StatusBar.astro';
import * as stories from './stories/StatusBar.stories.ts';

const { fixtures } = statusBar;

const render = async (props: object | undefined): Promise<string> => {
  const container = await AstroContainer.create();
  return (await container.renderToString(StatusBar, { props: { ...props } })).trim();
};

const itemsIn = (html: string): string[] =>
  html
    .split('<li ')
    .slice(1)
    .map((item) => item.split('</li>')[0] ?? '');

describe('DS-1 StatusBar renders a native footer with a list', () => {
  it('names the footer, and writes a text, a link and a Button', async () => {
    const html = await render(fixtures.default);
    expect(/^<footer[^>]*>/.exec(html)?.[0]).toContain('aria-label="State of the app"');
    expect(html).toMatch(/<ul role="list" data-part="list">/);
    const [text, link, button, version] = itemsIn(html);
    expect(text).toMatch(/<span>\s*<span title="Nothing runs">\s*Nothing runs\s*<\/span>/);
    expect(link).toMatch(/<a href="\/server">\s*<span title="Server runs">/);
    expect(button).toMatch(/<button type="button" data-value="log">\s*<span title="Log">/);
    expect(version).toContain('data-end');
    expect(html).not.toMatch(/data-part="mark"|aria-expanded|\sstyle=|\son\w+=/);
  });

  it('puts the mark of a tone in front of the words', async () => {
    const [, server] = itemsIn(await render(fixtures.fault));
    expect(server).toContain('data-tone="fail"');
    expect(server).toMatch(
      /<span aria-hidden="true" data-part="mark">\s*<\/span>\s*<span title="Server stopped">/,
    );
  });

  it('tells if the Button is open only with expanded', async () => {
    expect(itemsIn(await render(fixtures.opened))[2]).toContain('aria-expanded="true"');
    expect(itemsIn(await render(fixtures.long))[5]).toContain('aria-expanded="false"');
  });

  it('has 1 status region apart from the items, with only the text of announce', async () => {
    const region = /<p class="ui-visually-hidden" role="status" data-part="announce">([^<]*)<\/p>/;
    const html = await render(fixtures.working);
    expect(region.exec(html.split('</ul>')[1] ?? '')?.[1]?.trim()).toBe('Import started');
    expect(html.match(/role="status"/g)).toHaveLength(1);
    expect(region.exec(await render(fixtures.default))?.[1]?.trim()).toBe('');
  });

  it('gives the class and the id of the page to the root', async () => {
    const html = await render({ ...fixtures.default, class: 'low', id: 'state' });
    const root = /^<footer[^>]*>/.exec(html)?.[0];
    expect(root).toContain('class="ui-status-bar low"');
    expect(root).toContain('id="state"');
  });

  it('refuses an empty list', async () => {
    await expect(render({ ...fixtures.default, items: [] })).rejects.toThrow(/StatusBar:.*items/);
  });
});

expectStories(stories, fixtures);
