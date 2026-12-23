import { describe, expect, it } from 'vitest';
import { select, selectProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

const base = {
  label: 'Size',
  name: 'size',
  options: [{ value: 'small', label: 'Small' }],
};

describe('K-4 Select: 1 choice out of a short list', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(select.fixtures))
      expect(selectProblems(fixture)).toEqual([]);
  });

  it('refuses an empty list, an empty label, 2 equal values and a value that is no option', () => {
    expect(selectProblems({ ...base, options: [] })).toEqual(['options: the list has no option']);
    expect(selectProblems({ ...base, value: 'large' })).toEqual([
      'value: no option has the value "large"',
    ]);
    expect(selectProblems({ ...base, options: [{ value: '', label: ' ' }] })).toEqual([
      'options[0].label: the text is empty',
    ]);
    expect(selectProblems({ ...base, options: [...base.options, ...base.options] })).toEqual([
      'options: 2 options have the value "small"',
    ]);
  });

  it('reads an empty optional prop as no prop', () => {
    expect(selectProblems({ ...base, value: '', help: '', message: ' ' })).toEqual([]);
  });

  checkFixtures([select]);
  checkVocabulary([select]);
});
