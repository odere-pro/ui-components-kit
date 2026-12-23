import { describe, expect, it } from 'vitest';
import { popover, popoverProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

describe('L-3 Popover: a button that opens a small panel', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(popover.fixtures))
      expect(popoverProblems(fixture)).toEqual([]);
  });

  it('refuses an empty label, because the label is the name of the panel', () => {
    expect(popoverProblems({ label: ' ' })).toEqual(['label: the text is empty']);
  });

  checkFixtures([popover]);
  checkVocabulary([popover]);
});
