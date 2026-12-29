import { describe, expect, it } from 'vitest';
import { languageClass, parseMarkdown, type InlineNode } from './index.ts';
import { SHORT_ID_LIMIT } from './short-id.ts';

const textsOf = (nodes: readonly InlineNode[]): InlineNode[] =>
  nodes.flatMap((node) => ('children' in node ? textsOf(node.children) : [node]));

const inline = (text: string): InlineNode[] => {
  const node = parseMarkdown(text).children[0];
  return node?.type === 'paragraph' || node?.type === 'heading' ? textsOf(node.children) : [];
};

const unbroken = (text: string): string[] =>
  inline(text).flatMap((node) => (node.type === 'text' && node.unbroken ? [node.text] : []));

const wordsOf = (text: string): string =>
  inline(text)
    .map((node) => ('text' in node ? node.text : ''))
    .join('');

describe('Markdown Q-18: a short ID and a short file name stay on 1 line', () => {
  it('gives each one its own text node, and changes no letter of the text', () => {
    expect(inline('Read R-M10 first.')).toEqual([
      { type: 'text', text: 'Read ' },
      { type: 'text', text: 'R-M10', unbroken: true },
      { type: 'text', text: ' first.' },
    ]);
    expect(wordsOf('A R-M10  b.')).toBe('A R-M10  b.');
  });

  it.each([
    ['WCAG-2-4 and R-M10.', ['WCAG-2-4', 'R-M10']],
    ['Edit write-a-spec.md.', ['write-a-spec.md']],
    ['(R-M10), “A1-2”: **my-app.test.ts**', ['R-M10', 'A1-2', 'my-app.test.ts']],
    ['[write-a-spec.md](write-a-spec.md)', ['write-a-spec.md']],
    ['## The rule R-M10 {#rule}', ['R-M10']],
  ])('finds the IDs of %s', (text, found) => {
    expect(unbroken(text)).toEqual(found);
  });

  it.each([
    'notes/write-a-spec.md',
    'R-M10/R-M11',
    'R-M10b and preR-M10',
    'well-known and up-to-date',
    'The days 2026-12-28 and 10-20',
    'readme.md and R10',
    '`R-M10` and `write-a-spec.md`',
    'www.my-store.example.com and https://example.com/a-b.md',
    '-R-M10 and R-M10-',
  ])('leaves %s as it is', (text) => {
    expect(unbroken(text)).toEqual([]);
  });

  it('keeps 24 characters on 1 line, and lets 25 characters break', () => {
    expect(SHORT_ID_LIMIT).toBe(24);
    const id = `R-${'1'.repeat(22)}`;
    expect(unbroken(`See ${id}. And ${id}1.`)).toEqual([id]);
    const file = `a-${'b'.repeat(19)}.md`;
    expect(unbroken(`See ${file} and b${file}.`)).toEqual([file]);
  });

  it('keeps the label and the id of a heading', () => {
    expect(parseMarkdown('## Rule R-M10 of write-a-spec.md').headings).toEqual([
      { id: 'rule-r-m10-of-write-a-specmd', label: 'Rule R-M10 of write-a-spec.md', level: 2 },
    ]);
  });

  it('reads a long text with no ID with less than 2 s of work', () => {
    const started = process.cpuUsage();
    unbroken(`a${'.-'.repeat(50_000)} ${'R-1'.repeat(16_000)}`);
    expect(process.cpuUsage(started).user / 1000).toBeLessThan(2000);
  });
});

describe('Markdown Q-17: the class of the language of a code block', () => {
  it.each([
    ['bash', 'language-bash'],
    ['TypeScript', 'language-typescript'],
    ['c++', 'language-c++'],
    ['C#', 'language-c#'],
    ['objective-c', 'language-objective-c'],
    ['', undefined],
    ['a"b', undefined],
    ['a.b', undefined],
    ['é', undefined],
  ])('gives the class of "%s"', (language, name) => {
    expect(languageClass(language)).toBe(name);
  });
});
