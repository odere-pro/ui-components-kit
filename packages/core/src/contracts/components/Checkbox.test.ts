import { describe, expect, it } from 'vitest';
import { checkbox, checkboxProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

describe('Checkbox: a native check box with its label', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(checkbox.fixtures))
      expect(checkboxProblems(fixture)).toEqual([]);
  });

  it('refuses an empty label and an empty name', () => {
    expect(checkboxProblems({ label: ' ', name: '' })).toEqual([
      'label: the text is empty',
      'name: the text is empty',
    ]);
  });

  checkFixtures([checkbox]);
  checkVocabulary([checkbox]);
});
