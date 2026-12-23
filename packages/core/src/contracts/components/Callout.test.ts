import { describe, expect, it } from 'vitest';
import { callout, calloutProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

describe('Callout: a line, an icon and a word', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(callout.fixtures))
      expect(calloutProblems(fixture)).toEqual([]);
  });

  it('refuses an empty word and an icon that it does not know', () => {
    expect(calloutProblems({ label: ' ', icon: 'star' as 'info' })).toEqual([
      'label: the text is empty',
      'icon: star is not one of info, check, warning, error, help',
    ]);
  });

  checkFixtures([callout]);
  checkVocabulary([callout]);
});
