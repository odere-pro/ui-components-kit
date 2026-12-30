import { describe, expect, it } from 'vitest';
import { appNav, appNavGroups, appNavProblems } from '../index.ts';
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
      'menuLabel: the text is empty',
      'items[0].label: the text is empty',
      'items[0].href: the text is empty',
    ]);
  });

  it('refuses an empty list and 2 current pages', () => {
    expect(appNavProblems({ ...texts, items: [] })).toEqual(['items: the list is empty']);
    const items = ['a', 'b'].map((label) => ({ label, href: `#${label}`, current: true }));
    expect(appNavProblems({ ...texts, items })).toEqual(['items: more than 1 item is current']);
  });

  const item = (label: string, group?: string) => ({
    label,
    href: `#${label}`,
    ...(group === undefined ? {} : { group }),
  });

  it('puts the items in their groups, in the order of the list', () => {
    const items = [item('a'), item('b', 'One'), item('c', 'One'), item('d', 'Two')];
    expect(
      appNavGroups(items).map(({ label, items: own }) => [label, own.map((each) => each.label)]),
    ).toEqual([
      [undefined, ['a']],
      ['One', ['b', 'c']],
      ['Two', ['d']],
    ]);
    expect(appNavGroups([])).toEqual([]);
  });

  it('refuses a group in 2 places and an item with no group after a group', () => {
    const split = [item('a', 'One'), item('b', 'Two'), item('c', 'One')];
    expect(appNavProblems({ ...texts, items: split })).toEqual([
      'items: the group "One" is in 2 places',
    ]);
    const late = [item('a', 'One'), item('b')];
    expect(appNavProblems({ ...texts, items: late })).toEqual([
      'items: an item with no group is after a group. Put it first',
    ]);
  });

  it('refuses groups with moreLabel, and takes an empty group as no group', () => {
    expect(appNavProblems({ ...texts, moreLabel: 'More', items: [item('a', 'One')] })).toEqual([
      'moreLabel: a list with groups has no button for more links',
    ]);
    expect(appNavProblems({ ...texts, moreLabel: 'More', items: [item('a', '')] })).toEqual([]);
  });

  checkFixtures([appNav]);
  checkVocabulary([appNav]);
});
