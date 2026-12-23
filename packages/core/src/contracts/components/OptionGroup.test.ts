import { describe, expect, it } from 'vitest';
import { optionGroup, optionGroupProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

describe('OptionGroup: 1 choice of a list', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(optionGroup.fixtures))
      expect(optionGroupProblems(fixture)).toEqual([]);
  });

  it('refuses an empty label, an empty name and a list with no option', () => {
    expect(optionGroupProblems({ label: '', name: ' ', options: [] })).toEqual([
      'label: the text is empty',
      'name: the text is empty',
      'options: the list has no option',
    ]);
  });

  it('refuses an option with no label, and 2 options with the same value', () => {
    const options = [
      { value: 'day', label: 'Each day' },
      { value: 'day', label: ' ' },
    ];
    expect(optionGroupProblems({ label: 'Report', name: 'report', options })).toEqual([
      'options: 2 options have the value "day"',
      'options[1].label: the text is empty',
    ]);
  });

  it('takes each optional prop alone, also an empty text and a value that is no option', () => {
    const { label, name, options } = optionGroup.fixtures.default;
    for (const prop of [
      { help: '' },
      { message: '' },
      { message: 'Choose again.' },
      { invalidLabel: '' },
      { value: 'year' },
    ])
      expect(optionGroupProblems({ label, name, options, ...prop })).toEqual([]);
  });

  checkFixtures([optionGroup]);
  checkVocabulary([optionGroup]);
});
