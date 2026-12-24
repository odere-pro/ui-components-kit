import { describe, expect, it } from 'vitest';
import {
  searchDialog,
  searchDialogEvents,
  searchDialogProblems,
  searchShortcut,
} from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

const base = searchDialog.fixtures.default;
const group = (items: object[]) => ({
  ...base,
  groups: [{ label: 'Pages', items: items as (typeof base.groups)[number]['items'] }],
});

describe('SearchDialog: a search window with results in groups', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(searchDialog.fixtures))
      expect(searchDialogProblems(fixture)).toEqual([]);
  });

  it('refuses an empty text and a count with no number', () => {
    expect(searchDialogProblems({ ...base, label: ' ', count: 'Results' })).toEqual([
      'label: the text is empty',
      'count: the text has no {shown}, so nobody hears the number of results',
    ]);
  });

  it('refuses a result that is a link and an action', () => {
    const problem =
      'groups[0].items[0]: a result has a href for a link or a value for an action, not both';
    expect(searchDialogProblems(group([{ label: 'A', href: '/a', value: 'a' }]))).toEqual([
      problem,
    ]);
    expect(searchDialogProblems(group([{ label: 'A', href: '' }]))).toEqual([]);
  });

  it('refuses 2 actions with 1 value and a type that no filter shows', () => {
    const items = [
      { label: 'A', value: 'a' },
      { label: 'B', value: 'a', filter: 'none' },
    ];
    expect(searchDialogProblems(group(items))).toEqual([
      'groups[0].items[1]: 2 actions have the value "a"',
      'groups[0].items[1]: no chip has the value "none"',
    ]);
  });

  it('refuses filters with no chip for all results or 2 equal chips', () => {
    const filters = [
      { value: 'order', label: 'Orders' },
      { value: 'order', label: 'Old orders' },
    ];
    const props = { ...group([{ label: 'A', value: 'a' }]), filters };
    expect(searchDialogProblems(props)).toEqual([
      'filters: the value of the first chip is not "", so no chip shows all results',
      'filters: 2 chips have the value "order"',
    ]);
  });

  it('takes 1 letter or digit as the shortcut, and `off` for no shortcut', () => {
    expect([undefined, 'J', 'off'].map((key) => searchShortcut(key))).toEqual([
      'k',
      'j',
      undefined,
    ]);
    expect(searchDialogProblems({ ...base, shortcut: 'Enter' })).toEqual([
      'shortcut: "enter" is not 1 letter, 1 digit or "off"',
    ]);
  });

  it('names its 2 events', () => {
    expect(searchDialogEvents).toEqual(['searchText', 'choose']);
  });

  checkFixtures([searchDialog]);
  checkVocabulary([searchDialog]);
});
