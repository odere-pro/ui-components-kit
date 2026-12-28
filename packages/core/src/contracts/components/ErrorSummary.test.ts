import { describe, expect, it } from 'vitest';
import { errorHref, errorSummary, errorSummaryProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

describe('ErrorSummary: the errors of a form, each with a link to its field', () => {
  it('has no problem for each fixture, also with 0 errors', () => {
    for (const fixture of Object.values(errorSummary.fixtures))
      expect(errorSummaryProblems(fixture)).toEqual([]);
  });

  it('names each empty text with its place', () => {
    expect(errorSummaryProblems({ label: ' ', errors: [{ name: 'a', text: '' }] })).toEqual([
      'errors[0].text: the text is empty',
      'label: the text is empty',
    ]);
  });

  it('writes a name with each character as a link', () => {
    expect(errorHref('days[]')).toBe('#days%5B%5D');
  });

  checkFixtures([errorSummary]);
  checkVocabulary([errorSummary]);
});
