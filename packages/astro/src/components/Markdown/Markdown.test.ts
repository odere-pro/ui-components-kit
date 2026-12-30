import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { markdown } from '@odere-pro/ui-components-kit-core';
import { parseMarkdown } from '@odere-pro/ui-components-kit-markdown';
import Markdown from './Markdown.astro';
import MarkdownOwn from './stories/MarkdownOwn.astro';
import MarkdownSlot from './stories/MarkdownSlot.astro';
import * as stories from './stories/Markdown.stories.ts';

const { texts } = markdown.fixtures.default;

const render = async (props: object) => {
  const container = await AstroContainer.create();
  return container.renderToString(Markdown, { props: { texts, ...props } });
};

const inside = async (text: string, props: object = {}) =>
  /^<article class="ui-markdown"[^>]*>([\s\S]*)<\/article>\s*$/.exec(
    await render({ text, ...props }),
  )?.[1];

describe('Markdown draws each element with a component of the library', () => {
  it('draws a paragraph with rich text and adds no white space', async () => {
    expect(await inside('A **b *c*** `d` ~~e~~.')).toBe(
      '<p>A <strong>b <em>c</em></strong> <code>d</code> <del>e</del>.</p>',
    );
  });

  it('draws a heading of level 2 as a Section that holds its text', async () => {
    expect(await inside('## Use it\n\n### More', { idPrefix: 'a-' })).toBe(
      '<section class="ui-section" id="a-use-it" tabindex="-1" data-section><h2>Use it</h2><h3 id="a-more" tabindex="-1">More</h3></section>',
    );
    expect(await render({ text: 'a', part: '2' })).toContain(
      '<article class="ui-markdown" tabindex="-1" data-part="2">',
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
    expect(await inside('3. a\n4. b')).toBe(
      '<ol class="ui-list" start="3"><li>a</li><li>b</li></ol>',
    );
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
      '<tr><th scope="row" data-short><a class="ui-link" href="/x"><code>x</code></a></th><td data-num data-short>2</td></tr>',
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
    expect(html).toContain('<pre><code class="language-html">&lt;b&gt;</code></pre>');
    expect(html).toMatch(/Copy<\/span>\s*<span class="ui-visually-hidden">Run<\/span>/);
  });

  it('Q-17 gives the code of a block the class of its language', async () => {
    const html = await inside('```Bash title\na\n```\n\n```a"b\nb\n```\n\n```\nc\n```');
    expect(html).toContain('<code class="language-bash">a</code>');
    expect(html).toContain('<code>b</code>');
    expect(html).toContain('<code>c</code>');
    expect(await inside('```csv\nA,\n```')).toContain('<code class="language-csv">A,</code>');
  });

  it('Q-18 keeps a short ID on 1 line and changes no word', async () => {
    expect(await inside('Read **R-M10** and docs/write-a-spec.md, R-M11.')).toBe(
      '<p>Read <strong><span data-unbroken>R-M10</span></strong> and docs/write-a-spec.md, <span data-unbroken>R-M11</span>.</p>',
    );
  });

  it('Table Q-19 marks a cell of 32 characters, counted with no Markdown signs', async () => {
    const [short, long] = ['a'.repeat(32), 'b'.repeat(33)];
    const html = await inside(`| A | B |\n|---|---|\n| **${short}** | ${long} |`);
    expect(html).toContain(`<th scope="row" data-short><strong>${short}</strong></th>`);
    expect(html).toContain(`<td>${long}</td>`);
    expect(html).toContain('<th scope="col">A</th>');
  });

  it('Q-21 puts a heading link after a title of level 2 and 3, only with its text', async () => {
    const text = '# A\n\n## Use `$&`\n\n### C\n\n#### D';
    const names = async (words: object) =>
      [
        ...((await inside(text, { texts: { ...texts, ...words } })) ?? '').matchAll(
          /<a class="ui-link" href="([^"]*)" aria-label="([^"]*)" data-part="heading-link">#<\/a><\/(h\d)>/g,
        ),
      ].map((match) => match.slice(1));
    expect(await names({ headingLink: 'Link to {heading}' })).toEqual([
      ['#use-', 'Link to Use $&amp;', 'h2'],
      ['#c', 'Link to C', 'h3'],
    ]);
    expect(await names({})).toEqual([]);
    expect(await names({ headingLink: '' })).toEqual([]);
  });

  it('draws the anchor of the text as an empty target', async () => {
    expect(await inside('<a id="top"></a>\n\n[up](#top)')).toBe(
      '<span id="top" tabindex="-1"></span><p><a class="ui-link" href="#top">up</a></p>',
    );
  });

  it('draws a quote, a Callout and a Figure', async () => {
    expect(await inside('> a')).toBe('<blockquote class="ui-quote"><p>a</p></blockquote>');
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
    expect(html).toContain(
      '<div role="group" aria-label="Footnotes"><ol class="ui-list"><li id="footnote-1" tabindex="-1"><p>Proof.</p>',
    );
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
    const own =
      /<script type="module" src="[^"]*\/Table\.astro\?astro&type=script[^"]*"><\/script>/g;
    const names = html.replace(own, '').replace(/="[^"]*"/g, '');
    expect(names).not.toMatch(/<(script|b|i)[\s>]|<[^>]*\son\w+/i);
  });
});

describe('Markdown takes a text or a tree', () => {
  it('leaves out the first h1 only', async () => {
    expect(await inside('# A\n\n# B', { omitTitle: true })).toBe(
      '<span id="a" tabindex="-1"></span><h1 id="b" tabindex="-1">B</h1>',
    );
    expect(await inside('# A[^1]\n\n[^1]: N', { omitTitle: true })).toContain(
      '<span id="a" tabindex="-1"></span><span id="footnote-1-ref" tabindex="-1"></span>',
    );
  });

  it('draws an empty column title as an empty cell', async () => {
    expect(await inside('||B|\n|-|-|\n|a|b|')).toMatch(
      /<thead>\s*<tr>\s*<td><\/td>\s*<th scope="col">/,
    );
  });

  it('draws a tree that the page has read', async () => {
    const tree = parseMarkdown('## A');
    expect(await render({ tree })).toMatch(/<section class="ui-section" id="a"[^>]*><h2>A<\/h2>/);
  });

  it('draws no block with no source, and refuses 2 sources and an option that a tree cannot use', async () => {
    const tree = parseMarkdown('a');
    expect(await render({})).toBe('<article class="ui-markdown"></article>');
    await expect(render({ tree, text: 'a' })).rejects.toThrow('not the 2');
    await expect(render({ tree, figureHosts: ['a'] })).rejects.toThrow('give it to parseMarkdown');
    await expect(render({ text: 'a', texts: undefined })).rejects.toThrow(
      'texts: the value is missing',
    );
  });

  it('draws a heading with no words, and does not stop the build', async () => {
    for (const text of ['##\n\nText.', '## ![](a.png)\n\nText.', '## <b></b>\n\nText.'])
      expect(await render({ text }), text).toContain('<p>Text.</p>');
  });

  it('draws a diff as code when the texts have no word for a changed line', async () => {
    const text = '```diff\n-a\n+b\n```';
    expect(await render({ text })).toContain('data-change="added"');
    const { added, ...without } = texts;
    expect(added).toBe('Added');
    for (const words of [without, { ...texts, added: '' }])
      expect(await render({ text, texts: words })).toContain(
        '<pre><code class="language-diff">-a\n+b</code></pre>',
      );
  });

  it('marks a csv column as numbers only when each cell is a number', async () => {
    const csv = 'Id,A,B,C,D\n1,1 200,12.03.2024,,-3.5 %\n2,7,5,,4';
    const html = await render({ text: `\`\`\`csv\n${csv}\n\`\`\`` });
    const heads = [...html.matchAll(/<th scope="col"([^>]*)>([^<]*)</g)];
    expect(heads.map(([, mark = '', name]) => [name, mark.includes('number')])).toEqual([
      ['Id', false],
      ['A', true],
      ['B', false],
      ['C', false],
      ['D', true],
    ]);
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

describe('Markdown puts a part of the page in a slot', () => {
  it('puts each part at the place of its name, between the blocks', async () => {
    const html = await (await AstroContainer.create()).renderToString(MarkdownSlot);
    expect(html).toMatch(
      /last week\.<\/p><div data-part="slot">(?:<!--.*?-->)*<[^>]*ui-stat-tiles/,
    );
    expect(html).toMatch(/18:00\.<\/p><div data-part="slot">(?:<!--.*?-->)*<button/);
    expect(html).not.toContain('unknown');
  });

  it('shows nothing when the page gives no part', async () => {
    expect(await inside('A\n\n<!-- slot: orders -->\n\nB')).toBe('<p>A</p><p>B</p>');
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
