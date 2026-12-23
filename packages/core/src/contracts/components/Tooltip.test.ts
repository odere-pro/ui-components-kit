import { describe, expect, it } from 'vitest';
import { tooltip, tooltipProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

describe('Tooltip: a short hint for one control', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(tooltip.fixtures))
      expect(tooltipProblems(fixture)).toEqual([]);
  });

  it('refuses an empty text', () => {
    expect(tooltipProblems({ text: '' })).toEqual(['text: the text is empty']);
  });

  checkFixtures([tooltip]);
  checkVocabulary([tooltip]);
});
