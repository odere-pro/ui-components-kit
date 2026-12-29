import { describe, expect, it } from 'vitest';
import { pageTitle, pageTitleProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

describe('PageTitle: the one title of an app screen', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(pageTitle.fixtures))
      expect(pageTitleProblems(fixture)).toEqual([]);
  });

  it('refuses an empty title', () => {
    expect(pageTitleProblems({ title: ' ', lead: '' })).toEqual(['title: the text is empty']);
  });

  it('Q-10 has a tall mesh only as an option', () => {
    expect(pageTitle.props.tallMesh.optional).toBe(true);
    const withTallMesh = Object.entries(pageTitle.fixtures).filter(
      ([, props]) => 'tallMesh' in props,
    );
    expect(withTallMesh.map(([name]) => name)).toEqual(['tallMesh']);
  });

  checkFixtures([pageTitle]);
  checkVocabulary([pageTitle]);
});
