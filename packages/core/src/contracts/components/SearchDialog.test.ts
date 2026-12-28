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

  it('refuses keys for the filters with no filter', () => {
    const given = { ...group([{ label: 'A', value: 'a' }]), filters: undefined };
    expect(searchDialogProblems({ ...given, filterKeys: true })).toEqual([
      'filterKeys: the keys change the filter, and the window has no filters',
    ]);
  });

  it('refuses 1 action, 2 equal actions, and actions with no Button', () => {
    const copy = { value: 'copy', label: 'Copy the link' };
    const one = group([{ label: 'A', href: '/a', actions: [copy] }]);
    expect(searchDialogProblems({ ...one, actionsLabel: 'Actions' })).toEqual([
      'groups[0].items[0].actions: a result has 2 actions or more, or none',
    ]);
    const equal = group([{ label: 'A', href: '/a', actions: [copy, copy] }]);
    expect(searchDialogProblems(equal)).toEqual([
      'groups[0].items[0].actions: 2 actions have the value "copy"',
      'groups[0].items[0].actions: the actions of a result need an actionsLabel',
    ]);
  });

  it('refuses a mark with no words', () => {
    expect(searchDialogProblems(group([{ label: 'A', href: '/a', mark: 'warn' }]))).toEqual([
      'groups[0].items[0].mark: a mark needs a markLabel, because a colour alone tells nothing',
    ]);
  });

  it('names its 4 events', () => {
    expect(searchDialogEvents).toEqual(['searchText', 'choose', 'chooseAction', 'compose']);
  });

  checkFixtures([searchDialog]);
  checkVocabulary([searchDialog]);
});
