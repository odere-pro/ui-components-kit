import { describe, expect, it } from 'vitest';
import { entriesText, entryText, tagField, tagFieldProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

const base = tagField.fixtures.empty;
const list = tagField.fixtures.suggestions;

describe('K-4 TagField: several short texts in 1 field', () => {
  it('has no problem for each fixture, and for suggestions that the page fills later', () => {
    for (const fixture of Object.values(tagField.fixtures))
      expect(tagFieldProblems(fixture)).toEqual([]);
    expect(tagFieldProblems({ ...list, suggestions: [] })).toEqual([]);
  });

  it.each(['removeLabel', 'addedText', 'removedText', 'knownText'])(
    'refuses %s with no {entry}, or with no text',
    (name) => {
      expect(tagFieldProblems({ ...base, [name]: 'Remove' })).toEqual([
        `${name}: the text has no {entry} for the text of the entry`,
      ]);
      expect(tagFieldProblems({ ...base, [name]: ' ' })).toEqual([`${name}: the text is empty`]);
    },
  );

  it('refuses an empty text on the Button, an empty entry and 2 equal entries', () => {
    expect(tagFieldProblems({ ...base, addLabel: '', values: ['Lund', ' ', 'Lund'] })).toEqual([
      'addLabel: the text is empty',
      'values: the text of an entry is empty',
      'values: 2 texts are the same',
    ]);
  });

  it('refuses suggestions with no text for no match and for the number', () => {
    const { emptyLabel, countLabel, ...rest } = list;
    expect([emptyLabel, countLabel].every((text) => text.length > 0)).toBe(true);
    const problem = 'countLabel: suggestions need this text, with {count} in it';
    expect(tagFieldProblems(rest)).toEqual(['emptyLabel: suggestions need this text', problem]);
    expect(tagFieldProblems({ ...list, countLabel: 'Cities' })).toEqual([problem]);
  });

  it('puts an entry in a text as it is, and joins the entries with a comma', () => {
    expect(entryText('Remove {entry}', '$& and $1')).toBe('Remove $& and $1');
    expect(entriesText(['Stockholm', 'Malmö'])).toBe('Stockholm, Malmö');
    expect(entriesText()).toBe('');
  });

  checkFixtures([tagField]);
  checkVocabulary([tagField]);
});
