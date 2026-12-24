import { describe, expect, it } from 'vitest';
import { autocomplete, autocompleteProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

const base = autocomplete.fixtures.default;

describe('K-4 Autocomplete: a text with suggestions', () => {
  it('has no problem for each fixture, and for a list that the page fills later', () => {
    for (const fixture of Object.values(autocomplete.fixtures))
      expect(autocompleteProblems(fixture)).toEqual([]);
    expect(autocompleteProblems({ ...base, options: [] })).toEqual([]);
  });

  it('refuses an empty option, 2 equal options and a text that shows no number', () => {
    expect(
      autocompleteProblems({
        ...base,
        options: ['Oslo', 'Oslo', ' '],
        emptyLabel: '',
        countLabel: 'Cities',
      }),
    ).toEqual([
      'emptyLabel: the text is empty',
      'countLabel: the text has no {count} for the number of options',
      'options: the text of an option is empty',
      'options: 2 options have the same text',
    ]);
  });

  it('takes optionsOnly with no message, because emptyLabel stands in for it', () => {
    expect(autocompleteProblems({ ...base, optionsOnly: true, unknownMessage: ' ' })).toEqual([]);
  });

  checkFixtures([autocomplete]);
  checkVocabulary([autocomplete]);
});
