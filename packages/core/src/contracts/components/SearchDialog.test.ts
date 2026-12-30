import { describe, expect, it } from 'vitest';
import {
  cutNote,
  resultShortcuts,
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

  it('refuses the keys of a Mac alone, and a total that no text tells', () => {
    expect(searchDialogProblems(group([{ label: 'A', href: '/a', macKeys: ['⌘', 'A'] }]))).toEqual([
      'groups[0].items[0]: macKeys need keys',
    ]);
    expect(searchDialogProblems({ ...base, total: 40 })).toEqual([
      'total: it needs a cutText, so the user knows that more results exist',
    ]);
  });

  it('tells that the results are cut only while the page has more', () => {
    const text = '{shown} of {total}';
    expect(cutNote(text, 5, 40)).toBe('5 of 40');
    for (const [given, total] of [
      [5, 5],
      [0, 40],
      [5, undefined],
    ] as const)
      expect(cutNote(text, given, total)).toBe('');
    expect(cutNote(undefined, 5, 40)).toBe('');
  });

  it('gives a screen reader the keys of a result and the key of its actions', () => {
    const keys = ['Ctrl', 'I'];
    const actions = [{ value: 'copy', label: 'Copy' }];
    expect(resultShortcuts({ keys, actions }, true)).toBe('Control+I Alt+Enter');
    expect(resultShortcuts({ keys, actions }, false)).toBe('Control+I');
    expect(resultShortcuts({ actions }, true)).toBe('Alt+Enter');
    expect(resultShortcuts({}, true)).toBeUndefined();
  });

  it('names its 5 events', () => {
    expect(searchDialogEvents).toEqual([
      'openSearch',
      'searchText',
      'choose',
      'chooseAction',
      'compose',
    ]);
  });

  checkFixtures([searchDialog]);
  checkVocabulary([searchDialog]);
});
