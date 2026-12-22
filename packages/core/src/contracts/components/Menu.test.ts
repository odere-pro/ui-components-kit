import { describe, expect, it } from 'vitest';
import { menu, menuEvents, menuProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

describe('K-4 Menu: a button that opens a list of actions', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(menu.fixtures)) expect(menuProblems(fixture)).toEqual([]);
  });

  it('refuses a menu with 1 entry and with none', () => {
    const problem = ['items: a menu has 2 entries or more'];
    expect(menuProblems({ label: 'More', items: [{ value: 'copy', label: 'Copy' }] })).toEqual(
      problem,
    );
    expect(menuProblems({ label: 'More', items: [] })).toEqual(problem);
  });

  it('refuses 2 entries with the same value and an empty text', () => {
    const items = [
      { value: 'copy', label: 'Copy' },
      { value: 'copy', label: ' ', icon: '' },
      { value: '', label: 'Stop' },
    ];
    expect(menuProblems({ label: '', items })).toEqual([
      'label: the text is empty',
      'items[1].label: the text is empty',
      'items[1].icon: the text is empty',
      'items: 2 entries have the value "copy"',
      'items[2].value: the text is empty',
    ]);
  });

  it('names its event', () => {
    expect(menuEvents).toEqual(['choose']);
  });

  checkFixtures([menu]);
  checkVocabulary([menu]);
});
