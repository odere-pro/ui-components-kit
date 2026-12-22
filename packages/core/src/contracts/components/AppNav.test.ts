import { describe, expect, it } from 'vitest';
import { appNav, appNavProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

const texts = { label: 'Pages', menuLabel: 'List of pages' };

describe('AppNav: the links between the pages of an app', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(appNav.fixtures))
      expect(appNavProblems(fixture)).toEqual([]);
  });

  it('refuses an empty text of the navigation and of an item', () => {
    const items = [{ label: '', href: ' ', icon: '' }];
    expect(appNavProblems({ label: '', appName: ' ', menuLabel: '', items })).toEqual([
      'label: the text is empty',
      'appName: the text is empty',
      'menuLabel: the text is empty',
      'items[0].label: the text is empty',
      'items[0].href: the text is empty',
      'items[0].icon: the text is empty',
    ]);
  });

  it('refuses an empty list and 2 current pages', () => {
    expect(appNavProblems({ ...texts, items: [] })).toEqual(['items: the list is empty']);
    const items = ['a', 'b'].map((label) => ({ label, href: `#${label}`, current: true }));
    expect(appNavProblems({ ...texts, items })).toEqual(['items: more than 1 item is current']);
  });

  checkFixtures([appNav]);
  checkVocabulary([appNav]);
});
