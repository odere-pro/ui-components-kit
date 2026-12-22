import { describe, expect, it } from 'vitest';
import { readAddress } from './address.ts';
import { parseMarkdown, type MarkdownNode, type MarkdownOptions } from './index.ts';

const blocks = (text: string, options?: MarkdownOptions) => parseMarkdown(text, options).children;

const inline = (text: string, options?: MarkdownOptions) => {
  const node = blocks(text, options)[0];
  return node?.type === 'paragraph' ? node.children : [];
};

const types = (nodes: readonly MarkdownNode[]) => nodes.map((node) => node.type);

describe('parseMarkdown is safe with a text that nobody checked', () => {
  it.each([
    'javascript:alert(1)',
    'JaVaScRiPt:alert(1)',
    'java&#9;script:alert(1)',
    'vbscript:a',
    'data:text/html,a',
    'file:///etc/hosts',
    'blob:a',
  ])('draws a link to %s as text', (address) => {
    expect(types(inline(`[go](<${address}>)`))).toEqual(['text']);
  });

  it('reads an address the way a browser does, without its control characters', () => {
    for (const address of [
      '\u0001javascript:a',
      ' java\nscript:a',
      '\tjavascript:a',
      'https://',
      '',
    ])
      expect(readAddress(address, 'link', {}), JSON.stringify(address)).toBeUndefined();
  });

  it('checks the address of a link reference and of an autolink', () => {
    expect(types(inline('[go][a]\n\n[a]: javascript:a'))).toEqual(['text']);
    expect(types(inline('<javascript:a>'))).toEqual(['text']);
  });

  it('keeps a relative link, and marks a link to another site as external', () => {
    expect(inline('[a](/b#c)')).toMatchObject([{ href: '/b#c', external: false, label: 'a' }]);
    expect(inline('[a](https://example.org/)')).toMatchObject([{ external: true }]);
    expect(inline('[a](//example.org/)')).toMatchObject([{ external: true }]);
    expect(inline('[a](<\\\\\\\\example.org>)')).toMatchObject([{ external: true }]);
    expect(inline('[a](mailto:team)')).toMatchObject([{ href: 'mailto:team', external: false }]);
  });

  it('gives a link with no text its address as the label', () => {
    expect(inline('[](/b)')).toEqual([
      {
        type: 'link',
        href: '/b',
        external: false,
        label: '/b',
        children: [{ type: 'text', text: '/b' }],
      },
    ]);
  });

  it('loads no figure from another site until the app allows the host', () => {
    const text = '![A chart](https://example.org/a.png?q=secret)';
    expect(blocks(text)).toMatchObject([
      { type: 'paragraph', children: [{ type: 'link', label: 'A chart', external: true }] },
    ]);
    expect(types(blocks(text, { figureHosts: ['example.org'] }))).toEqual(['figure']);
    for (const address of [
      '//example.org/a.png',
      '\\\\\\\\example.org/a.png',
      'https:example.org/a.png',
      'http:/example.org/a.png',
      'data:image/png;base64,AA',
    ])
      expect(types(blocks(`![a](<${address}>)`)), address).toEqual(['paragraph']);
  });

  it('checks the address that resolve gives', () => {
    const options = { resolve: () => 'javascript:alert(1)' };
    expect(types(inline('[a](b.md)', options))).toEqual(['text']);
  });

  it('gives a relative address to resolve with its use, and no other address', () => {
    const seen: string[] = [];
    const resolve = (address: string, use: string) => {
      seen.push(`${use} ${address}`);
      return `/docs/${address.replace('.md', '')}`;
    };
    const tree = parseMarkdown('[a](b.md) [c](https://example.org/)\n\n![d](d.png)', { resolve });
    expect(seen).toEqual(['link b.md', 'figure d.png']);
    expect(tree.children).toMatchObject([
      { children: [{ href: '/docs/b' }, {}, {}] },
      { src: '/docs/d.png' },
    ]);
  });

  it('keeps the text of a picture that is not allowed inside a link', () => {
    expect(inline('[![Build](https://example.org/b.svg)](/ci)')).toMatchObject([
      { type: 'link', label: 'Build', children: [{ type: 'text', text: 'Build' }] },
    ]);
  });

  it('drops a comment and the tags of HTML, and keeps the text', () => {
    expect(blocks('<!-- hidden -->')).toEqual([]);
    expect(blocks('Before\n\n<!-- a\n\nb -->\n\nAfter')).toHaveLength(2);
    expect(inline('Press <kbd>Ctrl</kbd> <!-- x -->now')).toEqual(
      ['Press ', 'Ctrl', ' ', 'now'].map((text) => ({ type: 'text', text })),
    );
    expect(blocks('<div onclick="a()">Hello <b>you</b></div>')).toEqual([
      { type: 'paragraph', children: [{ type: 'text', text: 'Hello you' }] },
    ]);
    expect(blocks('<script>alert(1)</script>')).toEqual([]);
    expect(types(inline('a<br>b'))).toEqual(['text', 'break', 'text']);
  });

  it('keeps the anchor of an <a id> or an <a name>, one time and with the prefix', () => {
    const options = { idPrefix: 'p-' };
    expect(blocks('### <a id="type.check"></a>Type check', options)).toMatchObject([
      { id: 'p-type-check', children: [{ type: 'anchor', id: 'p-type.check' }, { type: 'text' }] },
    ]);
    expect(blocks("<a name='top'></a>\n\n<a id=top></a>")).toEqual([{ type: 'anchor', id: 'top' }]);
    expect(blocks('<!-- <a id="x"></a> -->')).toEqual([]);
    expect(inline('[a](#type.check)', options)).toMatchObject([{ href: '#p-type.check' }]);
  });

  it('gives no address of the same page to resolve', () => {
    const options = { resolve: () => '/other' };
    expect(inline('[a](#part)', options)).toMatchObject([{ href: '#part', external: false }]);
  });

  it('keeps a word in angle brackets that is not an HTML tag', () => {
    expect(inline('Run <your-name> now')).toEqual(
      ['Run ', '<your-name>', ' now'].map((text) => ({ type: 'text', text })),
    );
  });

  it.each([
    ['quotes', `${'> '.repeat(300)}deep`],
    ['lists', Array.from({ length: 70 }, (_, n) => `${'  '.repeat(n)}- deep`).join('\n')],
    ['strong text', `${'**a '.repeat(300)}deep${' b**'.repeat(300)}`],
  ])('keeps the words of deeply nested %s and limits the depth', (_, text) => {
    const tree = JSON.stringify(blocks(text));
    expect(tree).toContain('deep');
    let depth = 0;
    let deepest = 0;
    for (const sign of tree) {
      if (sign === '{') deepest = Math.max(deepest, (depth += 1));
      if (sign === '}') depth -= 1;
    }
    expect(deepest).toBeLessThan(130);
  });
});
