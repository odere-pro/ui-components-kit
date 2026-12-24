import { describe, expect, it } from 'vitest';
import { multiSelect, multiSelectProblems, multiSelectSummary } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

const base = multiSelect.fixtures.default;

describe('K-4 MultiSelect: several choices in a small space', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(multiSelect.fixtures))
      expect(multiSelectProblems(fixture)).toEqual([]);
  });

  it.each([
    [[], 'No store'],
    [['South'], 'South'],
    [['South', 'North'], '2 stores'],
    [['$&', 'North', 'East'], '3 stores'],
  ])('sums up %j as "%s"', (chosen, text) => {
    expect(multiSelectSummary(chosen, base)).toBe(text);
  });

  it('refuses a summary text that cannot show the choice', () => {
    expect(multiSelectProblems({ ...base, noneLabel: ' ', countLabel: 'Some stores' })).toEqual([
      'noneLabel: the text is empty',
      'countLabel: the text has no {count} for the number of choices',
    ]);
  });

  it('refuses a value that is no option, and takes required with no message', () => {
    expect(multiSelectProblems({ ...base, values: ['north', 'moon'] })).toEqual([
      'values: no option has the value "moon"',
    ]);
    expect(multiSelectProblems({ ...base, required: true, requiredMessage: '' })).toEqual([]);
  });

  checkFixtures([multiSelect]);
  checkVocabulary([multiSelect]);
});
