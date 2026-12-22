import { describe, expect, it } from 'vitest';
import { markdown, markdownProblems, type MarkdownTexts } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

const { texts } = markdown.fixtures.default;

describe('Markdown: each text of the component comes from the page', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(markdown.fixtures))
      expect(markdownProblems(fixture)).toEqual([]);
  });

  it('refuses a missing list of texts and names each missing text', () => {
    expect(markdownProblems({} as { texts: MarkdownTexts })).toEqual([
      'texts: expected shape, got undefined',
    ]);
    const { back, ...rest } = texts;
    expect(back).toBe('Back to the text');
    expect(markdownProblems({ texts: rest as MarkdownTexts })).toEqual(['texts.back: missing']);
  });

  it('refuses an empty text, an empty part and a prefix that is not an id', () => {
    expect(
      markdownProblems({
        texts: { ...texts, table: '', copy: { ...texts.copy, done: ' ' } },
        part: '',
        idPrefix: 'a b',
      }),
    ).toEqual([
      'texts.copy.done: the text is empty',
      'texts.table: the text is empty',
      'part: the text is empty',
      'idPrefix: the id "a b" is not the id of an element',
    ]);
  });

  checkFixtures([markdown]);
  checkVocabulary([markdown]);
});
