import { describe, expect, it } from 'vitest';
import { option, optionProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

describe('Option: a native radio button with its label', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(option.fixtures))
      expect(optionProblems(fixture)).toEqual([]);
  });

  it('refuses an empty label and an empty name', () => {
    expect(optionProblems({ label: ' ', name: '', value: 'week' })).toEqual([
      'label: the text is empty',
      'name: the text is empty',
    ]);
  });

  checkFixtures([option]);
  checkVocabulary([option]);
});
