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
      'texts: the value is missing',
    ]);
    const { back, ...rest } = texts;
    expect(back).toBe('Back to the text');
    expect(markdownProblems({ texts: rest as MarkdownTexts })).toEqual([
      'texts.back: the text is empty',
    ]);
  });

  it('refuses an empty text and a prefix that is not an id', () => {
    expect(
      markdownProblems({
        texts: { ...texts, table: '', copy: { ...texts.copy, done: ' ' } },
        part: '',
        idPrefix: 'a b',
      }),
    ).toEqual([
      'texts.copy.done: the text is empty',
      'texts.table: the text is empty',
      'idPrefix: the id "a b" is not the id of an element',
    ]);
  });

  it('Q-21 takes the name of the heading link, and refuses a name with no {heading}', () => {
    expect(markdownProblems({ texts: { ...texts, headingLink: 'Link to {heading}' } })).toEqual([]);
    expect(markdownProblems({ texts: { ...texts, headingLink: '' } })).toEqual([]);
    expect(markdownProblems({ texts: { ...texts, headingLink: 'Link' } })).toEqual([
      'texts.headingLink: the text has no {heading}',
    ]);
  });

  it('refuses a level that leaves no level for a Section', () => {
    expect(markdownProblems({ texts, level: 3 })).toEqual([
      'level: the title of a text is an h1 or an h2, not an h3',
    ]);
  });

  checkFixtures([markdown]);
  checkVocabulary([markdown]);
});
