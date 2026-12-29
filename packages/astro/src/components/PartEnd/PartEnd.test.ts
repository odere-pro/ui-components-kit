import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { partEnd } from '@odere-pro/ui-components-kit-core';
import { expectStories } from '../../test/render.ts';
import PartEnd from './PartEnd.astro';
import PartEndPage from './stories/PartEndPage.astro';
import * as stories from './stories/PartEnd.stories.ts';

const { fixtures } = partEnd;
type View = Parameters<AstroContainer['renderToString']>[0];

const render = async (props: object | undefined, view: View = PartEnd): Promise<string> => {
  const container = await AstroContainer.create();
  return (await container.renderToString(view, { props: { ...props } })).trim();
};

const linksOf = (html: string) => html.match(/<a [\s\S]*?<\/a>/g) ?? [];
const partOf = (link: string) => /data-part="(\w+)"/.exec(link)?.[1];
const textOf = (html: string) => html.replace(/<[^>]+>/g, '').trim();

describe('DS-1 a PartEnd gives the reader the next step at the end of a part', () => {
  it('writes a named nav with the 3 Links in the order previous, next, source', async () => {
    const html = await render(fixtures.default);
    expect(html).toMatch(/^<nav class="ui-part-end" data-part="root" aria-label="After: Set up">/);
    expect(linksOf(html).map(partOf)).toEqual(['previous', 'next', 'source']);
    expect(linksOf(html).map(textOf)).toEqual([
      'Previous: Start',
      'Next: Use it',
      'View source (opens in a new tab)',
    ]);
  });

  it('writes a hidden icon in front of the part before and after the part after', async () => {
    const [previous = '', next = ''] = linksOf(await render(fixtures.default));
    expect(previous).toMatch(/^<a [^>]*>\s*<svg aria-hidden="true"[\s\S]*<\/svg>Previous: Start/);
    expect(next).toMatch(/Next: Use it<svg aria-hidden="true"[\s\S]*<\/svg>\s*<\/a>$/);
  });

  it('opens only the source in a new tab', async () => {
    const [previous, next, source] = linksOf(await render(fixtures.default));
    expect(source).toContain('target="_blank"');
    expect(`${previous}${next}`).not.toContain('target=');
  });

  it('writes no place for a Link that it does not have', async () => {
    expect(linksOf(await render(fixtures.first)).map(partOf)).toEqual(['next', 'source']);
    expect(linksOf(await render(fixtures.last)).map(partOf)).toEqual(['previous', 'source']);
  });

  it('stops with the name of the component when it has no Link', async () => {
    await expect(render({ label: 'After: Set up' })).rejects.toThrow(
      'PartEnd: previous, next, source: the PartEnd needs 1 Link or more',
    );
  });

  it.each(Object.entries(fixtures))(
    'writes no style, no handler and no script for %s',
    async (_, fixture) => {
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=|<script/);
    },
  );

  it('gives each Link to a place a target in the page', async () => {
    const html = await render({ paragraphs: ['The text.'] }, PartEndPage);
    const places = linksOf(html).flatMap((link) => /href="#([^"]+)"/.exec(link)?.[1] ?? []);
    expect(places.length).toBeGreaterThan(0);
    for (const id of places) expect(html).toContain(` id="${id}"`);
  });

  expectStories(stories, fixtures);
});
