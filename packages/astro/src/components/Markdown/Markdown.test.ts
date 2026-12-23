import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { markdown } from '@odere-pro/core';
import { parseMarkdown } from '@odere-pro/markdown';
import Markdown from './Markdown.astro';
import MarkdownOwn from '../../test/MarkdownOwn.astro';
import * as stories from './Markdown.stories.ts';

const { texts } = markdown.fixtures.default;

const render = async (props: object) => {
  const container = await AstroContainer.create();
  return container.renderToString(Markdown, { props: { texts, ...props } });
};

const inside = async (text: string, props: object = {}) =>
  /^<div class="ui-markdown"[^>]*>([\s\S]*)<\/div>\s*$/.exec(await render({ text, ...props }))?.[1];

describe('Markdown draws each element with a component of the library', () => {
  it('draws a paragraph with rich text and adds no white space', async () => {
    expect(await inside('A **b *c*** `d` ~~e~~.')).toBe(
      '<p>A <strong>b <em>c</em></strong> <code>d</code> <del>e</del>.</p>',
    );
  });

  it('draws a heading with its id, and marks the h2 for the Toc', async () => {
    expect(await inside('## Use it\n\n### More', { idPrefix: 'a-' })).toBe(
      '<h2 id="a-use-it" data-section>Use it</h2><h3 id="a-more">More</h3>',
    );
    expect(await render({ text: 'a', part: '2' })).toContain(
      '<div class="ui-markdown" data-part="2">',
    );
  });

  it('draws a Link with rich text, and the new tab text on a link to a site', async () => {
    expect(await inside('[the `a` rule](/a)')).toBe(
      '<p><a class="ui-link" href="/a">the <code>a</code> rule</a></p>',
    );
    const outside = await inside('[site](https://example.org/)');
    expect(outside).toContain('target="_blank" rel="noopener"');
    expect(outside).toContain('(opens in a new tab)</span></a>');
  });

  it('draws a list, a number to start from and the state of each task', async () => {
    expect(await inside('3. a\n4. b')).toBe('<ol start="3"><li>a</li><li>b</li></ol>');
    const tasks = await inside('- [x] a\n- [ ] b');
    expect(tasks).toMatch(
      /<li data-task="done"><span aria-hidden="true"><svg.*<\/svg><\/span><span class="ui-visually-hidden">Done: <\/span>a<\/li>/,
    );
    expect(tasks).toContain(
      '<li data-task="open"><span aria-hidden="true"></span><span class="ui-visually-hidden">Open: </span>b</li>',
    );
  });

  it('draws a Table with rich cells and a hidden name from the heading above', async () => {
    const html = await inside('## Rules\n\n| A | B |\n|---|--:|\n| [`x`](/x) | 2 |');
    expect(html).toMatch(/<div class="ui-table" role="region" tabindex="0" aria-labelledby=/);
    expect(html).toMatch(
      /<caption id="[^"]+" data-hidden><span class="ui-visually-hidden">Rules<\/span><\/caption>/,
    );
    expect(html).toContain('<th scope="col">A</th><th scope="col" data-num>B</th>');
    expect(html).toContain(
      '<tr><th scope="row"><a class="ui-link" href="/x"><code>x</code></a></th><td data-num>2</td></tr>',
    );
  });

  it('names a table with no heading above from the texts', async () => {
    const table = '| A |\n|---|\n| 1 |';
    const names = [
      ...((await inside(`${table}\n\nAnd\n\n${table}`)) ?? '').matchAll(
        /<caption[^>]*><span[^>]*>([^<]*)/g,
      ),
    ].map((match) => match[1]);
    expect(names).toEqual(['Table', 'Table 2']);
  });

  it('draws a CopyButton over the code, with the heading in its name', async () => {
    const html = await inside('## Run\n\n```html\n<b>\n```');
    expect(html).toContain('data-ui-copy');
    expect(html).toContain('<pre><code>&lt;b&gt;</code></pre>');
    expect(html).toMatch(/Copy<\/span>\s*<span class="ui-visually-hidden">Run<\/span>/);
  });

  it('draws the anchor of the text as an empty target', async () => {
    expect(await inside('<a id="top"></a>\n\n[up](#top)')).toBe(
      '<span id="top"></span><p><a class="ui-link" href="#top">up</a></p>',
    );
  });

  it('draws a quote, a Callout and a Figure', async () => {
    expect(await inside('> a')).toBe('<blockquote><p>a</p></blockquote>');
    expect(await inside('> [!TIP]\n> a')).toMatch(
      /<div class="ui-callout" role="note" .*Tip<\/span><\/p><p>a<\/p><\/div>/s,
    );
    expect(await inside('![A chart](/a.png "Cap")')).toMatch(
      /<figure class="ui-figure" .*<img src="\/a.png" alt="A chart">.*Cap<\/figcaption>/s,
    );
    expect(await inside('![A chart](/a.png)')).not.toContain('figcaption');
  });

  it('draws the footnotes at the end, with a way back for each reference', async () => {
    const html = await inside('A[^1] b[^1].\n\n[^1]: Proof.');
    expect(html).toContain('href="#footnote-1" id="footnote-1-ref"');
    expect(html).toContain('<section aria-label="Footnotes"><ol><li id="footnote-1"><p>Proof.</p>');
    expect(html).toContain('href="#footnote-1-ref">Back to the text</a>');
    expect(html).toContain('href="#footnote-1-ref-1">Back to the text 2</a>');
  });
});

describe('Markdown never writes the HTML of the text', () => {
  it.each([
    '<img src=x onerror=alert(1)>',
    '<script>alert(1)</script>',
    'a <b onclick="x()">b</b>',
    '[a](javascript:alert(1))',
    '`<script>`',
    '| <i onclick=x> |\n|---|\n| <svg onload=x> |',
    '> [!<script>] a',
    '## <script>x</script>',
    '![" onerror="x](/a.png)',
  ])('%s', async (text) => {
    const html = (await render({ text })) ?? '';
    expect(html).not.toContain('href="javascript');
    const names = html.replace(/="[^"]*"/g, '');
    expect(names).not.toMatch(/<(script|b|i)[\s>]|<[^>]*\son\w+/i);
  });
});

describe('Markdown takes a text or a tree', () => {
  it('leaves out the first h1 only', async () => {
    expect(await inside('# A\n\n# B', { omitTitle: true })).toBe(
      '<span id="a"></span><h1 id="b">B</h1>',
    );
    expect(await inside('# A[^1]\n\n[^1]: N', { omitTitle: true })).toContain(
      '<span id="a"></span><span id="footnote-1-ref"></span>',
    );
  });

  it('draws an empty column title as an empty cell', async () => {
    expect(await inside('||B|\n|-|-|\n|a|b|')).toMatch(
      /<thead>\s*<tr>\s*<td><\/td>\s*<th scope="col">/,
    );
  });

  it('draws a tree that the page has read', async () => {
    const tree = parseMarkdown('## A');
    expect(await render({ tree })).toContain('<h2 id="a" data-section>A</h2>');
  });

  it('refuses no source, 2 sources and an option that a tree cannot use', async () => {
    const tree = parseMarkdown('a');
    await expect(render({})).rejects.toThrow('Markdown: text: give the text or the tree');
    await expect(render({ tree, text: 'a' })).rejects.toThrow('not the 2');
    await expect(render({ tree, figureHosts: ['a'] })).rejects.toThrow('give it to parseMarkdown');
    await expect(render({ text: 'a', texts: undefined })).rejects.toThrow('texts: expected shape');
  });

  it('draws an empty text as an empty root', async () => {
    expect(await inside('')).toBe('');
  });

  it('draws a node with the component of the page', async () => {
    const own = { codeBlock: MarkdownOwn, link: MarkdownOwn, quote: MarkdownOwn };
    expect(await inside('```mermaid\na\n```', { components: own })).toBe(
      '<div data-own="codeBlock"></div>',
    );
    expect(await inside('> [*a*](/b)', { components: own })).toBe(
      '<div data-own="quote"><p><div data-own="link"><em>a</em></div></p></div>',
    );
  });
});

describe('the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(markdown.fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toEqual(fixture);
    }
  });
});
