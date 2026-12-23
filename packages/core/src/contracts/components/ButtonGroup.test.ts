import { describe, expect, it } from 'vitest';
import { buttonGroup, buttonGroupProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

describe('ButtonGroup: a named group of Buttons', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(buttonGroup.fixtures))
      expect(buttonGroupProblems(fixture)).toEqual([]);
  });

  it('refuses an empty label, because the label is the name of the group', () => {
    expect(buttonGroupProblems({ label: ' ' })).toEqual(['label: the text is empty']);
  });

  checkFixtures([buttonGroup]);
  checkVocabulary([buttonGroup]);
});
