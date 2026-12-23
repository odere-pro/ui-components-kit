import { describe, expect, it } from 'vitest';
import { parseMarkdown, type BlockNode, type MarkdownNode } from './index.ts';

const blocks = (text: string) => parseMarkdown(text).children;

const first = (text: string): BlockNode => {
  const node = blocks(text)[0];
  if (node === undefined) throw new Error('no node');
  return node;
};

const inline = (text: string) => {
  const node = first(text);
  return node.type === 'paragraph' || node.type === 'heading' ? node.children : [];
};

const listOf = (text: string) => {
  const node = first(text);
  if (node.type !== 'list') throw new Error('no list');
  return node;
};

const types = (nodes: readonly MarkdownNode[]) => nodes.map((node) => node.type);

describe('parseMarkdown reads each Markdown element', () => {
  it('reads a heading with its level, id, label and rich content', () => {
    expect(first('## The `copy` *logic*')).toMatchObject({
      type: 'heading',
      level: 2,
      id: 'the-copy-logic',
      label: 'The copy logic',
    });
    expect(types(inline('## The `copy` *logic*'))).toEqual(['text', 'code', 'text', 'emphasis']);
  });

  it('gives the title and the headings, each with its own id', () => {
    const tree = parseMarkdown('# Guide\n\n## Use\n\n## Use\n\n### More');
    expect(tree.title).toBe('Guide');
    expect(tree.headings).toEqual([
      { id: 'guide', label: 'Guide', level: 1 },
      { id: 'use', label: 'Use', level: 2 },
      { id: 'use-1', label: 'Use', level: 2 },
      { id: 'more', label: 'More', level: 3 },
    ]);
  });

  it('puts the prefix before each id, also of a footnote', () => {
    const tree = parseMarkdown('## Use\n\nA fact[^1].\n\n[^1]: Proof.', { idPrefix: 'answer-2-' });
    expect(tree.headings[0]?.id).toBe('answer-2-use');
    expect(tree.notes[0]?.id).toBe('answer-2-footnote-1');
    expect(tree.notes[0]?.back).toEqual(['answer-2-footnote-1-ref']);
  });

  it('takes the id of a heading or a paragraph from {#id}, and gives each id one time', () => {
    const tree = parseMarkdown(
      '## Use it {#use}\n\n**Facts** {#facts}\n\n## Use\n\n## More {#use}',
    );
    expect(tree.headings).toEqual([
      { id: 'use', label: 'Use it', level: 2 },
      { id: 'use-1', label: 'Use', level: 2 },
      { id: 'more', label: 'More', level: 2 },
    ]);
    expect(tree.children[1]).toEqual({
      type: 'paragraph',
      children: [
        { type: 'anchor', id: 'facts' },
        { type: 'strong', children: [{ type: 'text', text: 'Facts' }] },
      ],
    });
    expect(inline('A `{#code}` stays')).toHaveLength(3);
  });

  it('gives an id to a heading with no letters, and drops an empty heading', () => {
    expect(first('## 🚀')).toMatchObject({ label: '🚀', id: 'section' });
    expect(blocks('##\n\nText')).toHaveLength(1);
  });

  it('reads strong, emphasis, deleted, code and a line break', () => {
    expect(types(inline('**a** *b* ~~c~~ `d`  \ne')).join(' ')).toBe(
      'strong text emphasis text deleted text code break text',
    );
  });

  it('decodes an entity one time', () => {
    expect(inline('a &amp; b &amp;lt;')).toEqual([{ type: 'text', text: 'a & b &lt;' }]);
  });

  it('reads a tight list with plain items and a loose list with paragraphs', () => {
    const tight = listOf('- one\n- two\n  1. deep');
    expect(tight).toMatchObject({ ordered: false, spread: false });
    expect(tight.items.map((item) => types(item.children))).toEqual([['plain'], ['plain', 'list']]);
    const loose = listOf('3. one\n\n4. two');
    expect(loose).toMatchObject({ ordered: true, start: 3, spread: true });
    expect(types(loose.items[0]?.children ?? [])).toEqual(['paragraph']);
  });

  it('reads the state of each task', () => {
    const list = listOf('- [x] done\n- [ ] open\n- none');
    expect(list.items.map((item) => item.checked)).toEqual([true, false, undefined]);
  });

  it('reads a code block with its language, and an open code block to its end', () => {
    expect(first('```ts\nconst a = 1;\n```')).toEqual({
      type: 'codeBlock',
      text: 'const a = 1;',
      language: 'ts',
      place: '',
    });
    expect(first('```\nopen')).toMatchObject({ text: 'open', language: '' });
    expect(blocks('## Run\n\n```\na\n```')[1]).toMatchObject({ place: 'Run' });
  });

  it('reads a quote and a divider', () => {
    expect(first('> said')).toMatchObject({ type: 'quote', children: [{ type: 'paragraph' }] });
    expect(first('***')).toEqual({ type: 'divider' });
  });

  it('lifts a picture that is alone in its paragraph to a figure with its caption', () => {
    expect(first('![A chart](a.png "Figure 1")')).toEqual({
      type: 'figure',
      src: 'a.png',
      alt: 'A chart',
      caption: 'Figure 1',
    });
    expect(first('![a][p]\n\n[p]: a.png "Cap"')).toMatchObject({ src: 'a.png', caption: 'Cap' });
  });

  it('keeps a row of pictures, a picture in a line of text and a picture in a link', () => {
    expect(types(inline('![a](a.png) ![b](b.png)'))).toEqual([
      'inlineFigure',
      'text',
      'inlineFigure',
    ]);
    expect(types(inline('See ![a](a.png) here'))).toEqual(['text', 'inlineFigure', 'text']);
    expect(inline('[![Build](b.svg)](/ci)')).toMatchObject([
      { type: 'link', label: 'Build', children: [{ type: 'inlineFigure' }] },
    ]);
  });

  it('reads the front matter apart, and keeps a divider with no front matter', () => {
    const tree = parseMarkdown('---\ntitle: A\n---\n\nText');
    expect(tree.frontMatter).toBe('title: A');
    expect(types(tree.children)).toEqual(['paragraph']);
    expect(parseMarkdown('---\r\ntitle: A\r\n---\r\nText').frontMatter).toBe('title: A');
    expect(parseMarkdown('---\n---\nText').frontMatter).toBe('');
    expect(types(parseMarkdown('\uFEFF---\n\nText').children)).toEqual(['divider', 'paragraph']);
  });

  it('gives an empty tree for an empty text', () => {
    expect(parseMarkdown('')).toEqual({
      title: '',
      frontMatter: '',
      headings: [],
      sections: [],
      ids: [],
      children: [],
      notes: [],
    });
  });
});

describe('parseMarkdown reads a table', () => {
  const text = '## Orders\n\n| Name | Time |\n|---|--:|\n| [`a`](/a) | 2 |\n| b |\n';

  it('takes its name from the heading above, and the number columns from the alignment', () => {
    const table = blocks(text)[1];
    if (table?.type !== 'table') throw new Error('no table');
    expect(table).toMatchObject({ caption: 'Orders', number: 1, numeric: [1] });
    expect(table.head.map((cell) => cell.text)).toEqual(['Name', 'Time']);
    expect(table.rows[0]?.[0]).toMatchObject({ text: 'a', children: [{ type: 'link' }] });
  });

  it('gives 2 tables under one heading 2 names, and no name with no heading', () => {
    const names = (source: string) =>
      blocks(source).flatMap((node) =>
        node.type === 'table' ? [[node.caption, node.number]] : [],
      );
    expect(names(`${text}\nThen\n\n| a |\n|---|\n| 1 |`)).toEqual([
      ['Orders', 1],
      ['Orders 2', 2],
    ]);
    expect(names('| a |\n|---|\n| 1 |\n\nThen\n\n| b |\n|---|\n| 2 |')).toEqual([
      ['', 1],
      ['', 2],
    ]);
  });

  it('cuts a row that is longer than the head', () => {
    const table = first('| a |\n|---|\n| 1 | 2 | 3 |');
    if (table.type !== 'table') throw new Error('no table');
    expect(table.rows.map((row) => row.length)).toEqual([1]);
  });
});

describe('parseMarkdown reads a callout', () => {
  it.each([
    ['> [!NOTE]\n> Text', 'info', 'Note'],
    ['> [!TIP]\n> Text', 'check', 'Tip'],
    ['> [!IMPORTANT]\n> Text', 'info', 'Important'],
    ['> [!WARNING]\n> Text', 'warning', 'Warning'],
    ['> [!CAUTION]\n> Text', 'warning', 'Caution'],
    ['> [!success] Shipped\n> Text', 'check', 'Success: Shipped'],
    ['> [!question]\n> Text', 'help', 'Question'],
    ['> [!danger]\n> Text', 'error', 'Danger'],
    ['> [!my-own]\n> Text', 'info', 'My own'],
    ['> [!constructor]\n> Text', 'info', 'Constructor'],
    ['> [!info]- The `copy` logic\n> Text', 'info', 'Info: The copy logic'],
  ])('%j has the icon %s and the label %s', (text, icon, label) => {
    expect(first(text)).toEqual({
      type: 'callout',
      icon,
      label,
      children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Text' }] }],
    });
  });

  it('has no content when the quote has only the word or the title', () => {
    expect(first('> [!info] Only a title')).toMatchObject({
      label: 'Info: Only a title',
      children: [],
    });
    expect(first('> [!info]')).toMatchObject({ label: 'Info', children: [] });
  });

  it('keeps a plain quote a quote', () => {
    for (const text of ['> [!] a', '> [a] b', '> - [!note]', '> **[!note]**'])
      expect(first(text).type).toBe('quote');
  });
});

describe('parseMarkdown keeps the names and the links of a text', () => {
  it.each([
    ['[![](logo.png)](page.md)', { label: 'page.md', children: [{ alt: 'page.md' }] }],
    ['[**![](logo.png)**](page.md)', { children: [{ children: [{ alt: 'page.md' }] }] }],
    ['[ ](page.md)', { label: 'page.md', children: [{ type: 'text', text: 'page.md' }] }],
    ['[](page.md)', { label: 'page.md', children: [{ type: 'text', text: 'page.md' }] }],
    ['[![Logo](logo.png)](page.md)', { label: 'Logo', children: [{ alt: 'Logo' }] }],
  ])('gives the link %s a name', (text, link) => {
    expect(blocks(text)).toMatchObject([{ children: [link] }]);
  });

  it.each([
    ['<p><img src="a.png" alt="The project"></p>', 'The project'],
    ["<p><img alt='Build' src=a.png><img alt=Tests src=b.png></p>", 'Build Tests'],
    ['<img src="a.png">\n<p>A &amp; B</p>', 'A & B'],
    ['<p>&amp;lt;</p>', '&lt;'],
  ])('reads the picture text and the characters of %s', (text, found) => {
    expect(blocks(text)).toMatchObject([{ children: [{ text: found }] }]);
  });

  it('reads the picture text in a heading', () => {
    expect(parseMarkdown('# <img src="a.png" alt="The project">').title).toBe('The project');
  });

  it.each(['See [this](a.md)', 'See[^1]'])('keeps the callout title %s in the text', (title) => {
    const tree = parseMarkdown(`> [!note] ${title}\n> B\n\n[^1]: N`);
    expect(tree.children).toMatchObject([
      { label: 'Note', children: [{ children: [{}, {}] }, { children: [{ text: 'B' }] }] },
    ]);
  });

  it('gives a footnote no way back to a cell that the table does not show', () => {
    expect(parseMarkdown('|a|\n|-|\n|b|c[^1]|\n\n[^1]: N').notes).toEqual([]);
  });

  it('keeps a footnote in a heading with no words', () => {
    const tree = parseMarkdown('## [^1]\n\n[^1]: N');
    expect(tree.children).toMatchObject([{ children: [{ id: tree.notes[0]?.back[0] }] }]);
  });

  it('numbers the places of 2 code blocks under 1 heading', () => {
    const code = '```\na\n```';
    const places = (text: string) =>
      blocks(text).flatMap((node) => (node.type === 'codeBlock' ? [node.place] : []));
    expect(places(`${code}\n\n${code}`)).toEqual(['', '2']);
    expect(places(`# Run\n\n${code}\n\n${code}`)).toEqual(['Run', 'Run 2']);
  });
});

describe('parseMarkdown reads footnotes', () => {
  it('numbers them in the order of the text, with a way back for each reference', () => {
    const tree = parseMarkdown('B[^b] a[^a] b[^b].\n\n[^a]: Note a.\n\n[^b]: Note b.');
    expect(tree.notes.map((note) => [note.number, note.id, note.back])).toEqual([
      [1, 'footnote-1', ['footnote-1-ref', 'footnote-1-ref-1']],
      [2, 'footnote-2', ['footnote-2-ref']],
    ]);
    expect(tree.notes[0]?.children).toMatchObject([{ children: [{ text: 'Note b.' }] }]);
  });

  it('reads a footnote that only another footnote points to, and one that points to itself', () => {
    const tree = parseMarkdown('A[^a].\n\n[^a]: See[^b].\n\n[^b]: Self[^b].');
    expect(tree.notes.map((note) => note.back.length)).toEqual([1, 2]);
  });

  it('gives a heading and a footnote different ids', () => {
    const tree = parseMarkdown('## Footnote 1\n\nA[^1].\n\n[^1]: Note.');
    expect(tree.headings[0]?.id).toBe('footnote-1');
    expect(tree.notes[0]?.id).toBe('footnote-1-1');
  });
});
