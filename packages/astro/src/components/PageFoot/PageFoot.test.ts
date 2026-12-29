import { afterEach, describe, expect, it, vi } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { pageFoot } from '@odere-pro/ui-components-kit-core';
import { expectStories } from '../../test/render.ts';
import PageFoot from './PageFoot.astro';
import * as stories from './PageFoot.stories.ts';

const { fixtures } = pageFoot;
const { version } = fixtures.default;

const render = async (props: object | undefined): Promise<string> => {
  const container = await AstroContainer.create();
  return (await container.renderToString(PageFoot, { props: { ...props } })).trim();
};

const partOf = (html: string, part: string) =>
  new RegExp(`<(span|a)[^>]*data-part="${part}"[^>]*>[\\s\\S]*?</\\1>`).exec(html)?.[0] ?? '';
const textOf = (html: string) => html.replace(/<[^>]+>/g, '').trim();
const TIME = '<time datetime="2026-12-28">2026-12-28</time>';

afterEach(() => vi.unstubAllEnvs());

describe('DS-1 a PageFoot ends a page with its name, its version and its date', () => {
  it('writes a native footer with the 3 parts in their order', async () => {
    const html = await render(fixtures.default);
    expect(html).toMatch(/^<footer class="ui-page-foot" data-part="root">/);
    expect(html.match(/data-part="\w+"/g)).toEqual(
      ['root', 'name', 'version', 'top'].map((part) => `data-part="${part}"`),
    );
    expect(partOf(html, 'name')).toBe('<span data-part="name">Orders guide</span>');
    expect(partOf(html, 'top')).toMatch(/^<a class="ui-link" href="#top"[^>]*>Back to top<\/a>$/);
  });

  it('writes the version as a Link and the date as a time, in 1 sentence', async () => {
    const part = partOf(await render(fixtures.default), 'version');
    expect(textOf(part)).toBe('Built from commit a1b2c3d of 2026-12-28');
    expect(part).toMatch(/<a class="ui-link" href="#version"[^>]*>a1b2c3d<\/a>/);
    expect(part).toContain(TIME);
  });

  it('keeps the order of the text of the page', async () => {
    const text = '{date}: commit {version}.';
    const part = partOf(await render({ name: 'Guide', version: { ...version, text } }), 'version');
    expect(textOf(part)).toBe('2026-12-28: commit a1b2c3d.');
  });

  it('writes the version as plain text when it has no address', async () => {
    const plain = { text: 'Commit {version} of {date}', label: 'a1b2c3d', date: '2026-12-28' };
    const html = await render({ name: 'Guide', version: plain });
    expect(textOf(partOf(html, 'version'))).toBe('Commit a1b2c3d of 2026-12-28');
    expect(html).not.toContain('<a');
  });

  it('shows no version and no Link to the top when the page gives none', async () => {
    expect(await render(fixtures.noVersion)).not.toMatch(/data-part="version"|<time/);
    expect(await render({ name: 'Guide' })).not.toMatch(/<a |<time/);
  });

  it.each(['Pacific/Kiritimati', 'Pacific/Honolulu'])('shows the same day in %s', async (zone) => {
    vi.stubEnv('TZ', zone);
    expect(await render(fixtures.default)).toContain(TIME);
  });

  it.each(Object.entries(fixtures))(
    'writes no style, no handler and no script for %s',
    async (_, fixture) => {
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=|<script/);
    },
  );

  it('keeps the class and the id of the page', async () => {
    const html = await render({ ...fixtures.default, class: 'last', id: 'foot' });
    expect(html).toContain('class="ui-page-foot last"');
    expect(html).toContain('id="foot"');
  });

  it.each([
    ['an empty name', { name: '' }, /PageFoot:.*name/],
    [
      'a day that does not exist',
      { ...fixtures.default, version: { ...version, date: '2026-02-30' } },
      /PageFoot:.*version\.date: 2026-02-30/,
    ],
    [
      'a text with no {date}',
      { name: 'A', version: { ...version, text: '{version}' } },
      /\{date\}/,
    ],
    ['topLabel with no topHref', { name: 'A', topLabel: 'Back to top' }, /PageFoot:.*topHref/],
  ])('refuses %s', async (_, props, message) => {
    await expect(render(props)).rejects.toThrow(message);
  });
});

expectStories(stories, fixtures);
