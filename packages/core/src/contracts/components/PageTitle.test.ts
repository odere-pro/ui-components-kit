import { describe, expect, it } from 'vitest';
import { pageTitle, pageTitleProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

describe('PageTitle: the one title of an app screen', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(pageTitle.fixtures))
      expect(pageTitleProblems(fixture)).toEqual([]);
  });

  it('refuses an empty title and an empty lead', () => {
    expect(pageTitleProblems({ title: ' ', lead: '' })).toEqual([
      'title: the text is empty',
      'lead: the text is empty',
    ]);
  });

  checkFixtures([pageTitle]);
  checkVocabulary([pageTitle]);
});
