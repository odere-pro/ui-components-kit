import { describe, expect, it } from 'vitest';
import { quote, quoteProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

describe('Quote: the words of another text', () => {
  it('has no problem for each fixture, and takes its words from a slot', () => {
    for (const fixture of Object.values(quote.fixtures)) expect(quoteProblems(fixture)).toEqual([]);
    expect(quoteProblems({})).toEqual([]);
    expect(quoteProblems({ text: ' ' })).toEqual([]);
  });

  checkFixtures([quote]);
  checkVocabulary([quote]);
});
