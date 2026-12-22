import { describe, expect, it } from 'vitest';
import { field, fieldProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

const text = { label: 'Branch', name: 'branch' };

describe('Field: a label, a native control and the text under it', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(field.fixtures)) expect(fieldProblems(fixture)).toEqual([]);
  });

  it('refuses an empty name, an empty label and an empty text', () => {
    expect(
      fieldProblems({ label: ' ', name: '', help: ' ', message: '', invalidLabel: '' }),
    ).toEqual([
      'label: the text is empty',
      'name: the text is empty',
      'help: the text is empty',
      'message: the text is empty',
      'invalidLabel: the text is empty',
    ]);
  });

  it('K-4 refuses a message with no word, because the colour is not enough', () => {
    expect(fieldProblems({ ...text, message: 'Use hyphens.' })).toEqual([
      'invalidLabel: a message needs the word in front of it',
    ]);
  });

  it('refuses a select with no option, with a type, or with a value that is no option', () => {
    const options = [{ value: 'small', label: 'Small' }];
    expect(fieldProblems({ ...text, options: [] })).toEqual(['options: the list has no option']);
    expect(fieldProblems({ ...text, options, type: 'email' })).toEqual([
      'type: a Field with options has no type',
    ]);
    expect(fieldProblems({ ...text, options, value: 'large' })).toEqual([
      'value: no option has the value "large"',
    ]);
    expect(fieldProblems({ ...text, options: [{ value: '', label: ' ' }] })).toEqual([
      'options[0].label: the text is empty',
    ]);
  });

  checkFixtures([field]);
  checkVocabulary([field]);
});
