import { describe, expect, it } from 'vitest';
import { checkboxGroup, checkboxGroupProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

describe('CheckboxGroup: several choices of a list', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(checkboxGroup.fixtures))
      expect(checkboxGroupProblems(fixture)).toEqual([]);
  });

  it('refuses an empty label, an empty name and a list with no option', () => {
    expect(checkboxGroupProblems({ label: '', name: ' ', options: [] })).toEqual([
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
    expect(checkboxGroupProblems({ label: 'Report', name: 'report', options })).toEqual([
      'options: 2 options have the value "day"',
      'options[1].label: the text is empty',
    ]);
  });

  it('takes each optional prop alone, also an empty text and a value that is no option', () => {
    const { label, name, options } = checkboxGroup.fixtures.default;
    for (const prop of [
      { help: '' },
      { message: '' },
      { message: 'Choose again.' },
      { invalidLabel: '' },
      { values: ['year'] },
    ])
      expect(checkboxGroupProblems({ label, name, options, ...prop })).toEqual([]);
  });

  checkFixtures([checkboxGroup]);
  checkVocabulary([checkboxGroup]);
});
