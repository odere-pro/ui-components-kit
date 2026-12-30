import { describe, expect, it } from 'vitest';
import { groupSections, parseMarkdown, type BlockNode } from './index.ts';

const first = (text: string): BlockNode | undefined => parseMarkdown(text).children[0];

const linesOf = (text: string) => {
  const node = first(`\`\`\`diff\n${text}\n\`\`\``);
  if (node?.type !== 'diff') throw new Error('no diff');
  return node.lines.map((line) => [line.change, line.text]);
};

describe('parseMarkdown reads a diff block', () => {
  it('gives each line its change, with no sign', () => {
    expect(linesOf(' const a = 1;\n-const b = 1;\n+const b = 2;')).toEqual([
      ['same', 'const a = 1;'],
      ['removed', 'const b = 1;'],
      ['added', 'const b = 2;'],
    ]);
  });

  it('keeps the file lines and the place lines of git as same lines', () => {
    expect(
      linesOf('diff --git a/x b/x\n--- a/x\n+++ b/x\n@@ -1 +1 @@\n-one\n+two\n\\ No newline'),
    ).toEqual([
      ['same', 'diff --git a/x b/x'],
      ['same', '--- a/x'],
      ['same', '+++ b/x'],
      ['same', '@@ -1 +1 @@'],
      ['removed', 'one'],
      ['added', 'two'],
      ['same', '\\ No newline'],
    ]);
  });

  it('reads a removed line that starts with 2 dashes, and an added line with 2 plus signs', () => {
    expect(linesOf('--- a list\n-- b\n+++ c')).toEqual([
      ['removed', '-- a list'],
      ['removed', '- b'],
      ['added', '++ c'],
    ]);
  });

  it('keeps the indent of a same line when the writer left out the first space', () => {
    expect(linesOf('if (a) {\n  b();\n+  c();\n}')).toEqual([
      ['same', 'if (a) {'],
      ['same', '  b();'],
      ['added', '  c();'],
      ['same', '}'],
    ]);
  });

  it('keeps the text for the copy, and names the block after its heading', () => {
    expect(parseMarkdown('## Fix\n\n```diff\n-a\n+b\n```').children[1]).toMatchObject({
      type: 'diff',
      text: '-a\n+b',
      place: 'Fix',
    });
  });

  it('keeps an empty block a code block', () => {
    expect(first('```diff\n```')).toMatchObject({ type: 'codeBlock', language: 'diff' });
    expect(first('```csv\n\n```')).toMatchObject({ type: 'codeBlock', language: 'csv' });
  });
});

describe('parseMarkdown reads a CSV block', () => {
  it('names it after its heading, and counts it with the tables', () => {
    const tree = parseMarkdown('## Orders\n\n| a |\n|---|\n| 1 |\n\n```CSV\nName,Count\nA,1\n```');
    expect(tree.children[2]).toEqual({
      type: 'dataTable',
      csv: 'Name,Count\nA,1',
      caption: 'Orders 2',
      number: 2,
      place: 'Orders',
    });
  });
});

describe('parseMarkdown gives the sections of a text', () => {
  const text = '# A\n\nLead.\n\n## B\n\nText.\n\n### C\n\n> ## D\n\n## E\n\n# F\n\nEnd.';

  it('lists the headings of level 2 for a Toc, but not one inside a quote', () => {
    expect(parseMarkdown(text, { idPrefix: 'x-' }).sections).toEqual([
      { id: 'x-b', label: 'B' },
      { id: 'x-e', label: 'E' },
    ]);
  });

  it('groups each section with its content, and ends it at a heading of level 1', () => {
    const groups = groupSections(parseMarkdown(text).children);
    expect(
      groups.map((group) => [group.heading?.id, group.children.map((node) => node.type)]),
    ).toEqual([
      [undefined, ['heading', 'paragraph']],
      ['b', ['paragraph', 'heading', 'quote']],
      ['e', []],
      [undefined, ['heading', 'paragraph']],
    ]);
  });

  it('lists each id of the text, also of an anchor and a footnote', () => {
    const tree = parseMarkdown('## A\n\n<a id="b"></a>c[^1]\n\n[^1]: N', { idPrefix: 'x-' });
    expect(tree.ids).toEqual(['x-a', 'x-b', 'x-footnote-1', 'x-footnote-1-ref']);
  });
});

describe('parseMarkdown gives a slot for a part of the page', () => {
  const blocks = (text: string) => parseMarkdown(text).children;

  it('reads a comment with the word slot and a name, also in a quote and a list', () => {
    expect(blocks('A\n\n<!-- slot: open-orders -->\n\nB').map((node) => node.type)).toEqual([
      'paragraph',
      'slot',
      'paragraph',
    ]);
    expect(blocks('<!--slot:orders-->\nB')[0]).toEqual({ type: 'slot', name: 'orders' });
    expect(blocks('> <!-- slot: a -->')).toEqual([
      { type: 'quote', children: [{ type: 'slot', name: 'a' }] },
    ]);
    expect(blocks('- <!-- slot: a -->')[0]).toMatchObject({
      items: [{ children: [{ type: 'slot', name: 'a' }] }],
    });
  });

  it.each([
    '<!-- slot: -->',
    '<!-- slot: 2 words -->',
    '<!-- slot: a"b -->',
    '<!-- the slot: a -->',
    '<!-- slot: a',
    '<!-- slot: a --><!-- slot: b -->',
  ])('shows nothing for %s', (text) => {
    expect(blocks(text)).toEqual([]);
  });

  it('keeps the text of a line that has more than the comment', () => {
    expect(blocks('Read <!-- slot: a --> it.').map((node) => node.type)).toEqual(['paragraph']);
  });
});
