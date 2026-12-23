import { describe, expect, it } from 'vitest';
import { fileField, fileFieldProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

describe('K-4 FileField: 1 or more files of the user', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(fileField.fixtures))
      expect(fileFieldProblems(fixture)).toEqual([]);
  });

  it('refuses an empty label and an empty name, and reads an empty accept as no accept', () => {
    expect(fileFieldProblems({ label: ' ', name: '', accept: '' })).toEqual([
      'label: the text is empty',
      'name: the text is empty',
    ]);
  });

  it('has no value, because a page cannot choose a file for the user', () => {
    expect('value' in fileField.props).toBe(false);
  });

  checkFixtures([fileField]);
  checkVocabulary([fileField]);
});
