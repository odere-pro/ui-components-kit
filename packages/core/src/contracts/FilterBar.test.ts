import { describe, expect, it } from 'vitest';
import { filterBar, filterBarProblems } from './index.ts';

const base = filterBar.fixtures.default ?? { table: '', label: '', count: '', filters: [] };

describe('W23-1 FilterBar: the rules that the props type cannot hold', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(filterBar.fixtures))
      expect(filterBarProblems(fixture)).toEqual([]);
  });

  it('refuses an empty table, label or count', () => {
    expect(filterBarProblems({ ...base, table: ' ' })).toEqual([
      'table: the FilterBar has no table and no list to filter',
    ]);
    expect(filterBarProblems({ ...base, label: '' })).toEqual(['label: the text is empty']);
    expect(filterBarProblems({ ...base, count: '' })).toEqual(['count: the text is empty']);
  });

  it('refuses a count that does not name the table with {caption}', () => {
    expect(filterBarProblems({ ...base, count: '{shown} of {total} rows' })).toEqual([
      'count: the text has no {caption}, so 2 FilterBars on one page read the same',
    ]);
  });

  it('refuses a list with no chip', () => {
    expect(filterBarProblems({ ...base, filters: [] })).toEqual(['filters: the list has no chip']);
  });

  it('refuses a first chip that does not show all rows', () => {
    expect(filterBarProblems({ ...base, filters: [{ value: 'Pass', label: 'Pass' }] })).toEqual([
      'filters: the value of the first chip is not "", so no chip shows all rows',
    ]);
  });

  it('refuses a value that 2 chips share, and a value with a space', () => {
    const filters = [
      { value: '', label: 'All' },
      { value: 'Pass', label: 'Pass' },
      { value: 'Pass', label: 'Passed' },
      { value: 'Pass late', label: 'Late' },
    ];
    expect(filterBarProblems({ ...base, filters })).toEqual([
      'filters: 2 chips have the value "Pass"',
      'filters: the value "Pass late" holds a space, so no row can match it',
    ]);
  });

  it('C-2 takes a list in place of a table, and a search field with each', () => {
    const { table, ...rest } = base;
    expect(filterBarProblems({ ...rest, list: 'tasks' })).toEqual([]);
    expect(filterBarProblems({ ...rest, list: 'tasks', searchField: 'find' })).toEqual([]);
    expect(filterBarProblems({ ...rest, table, searchField: 'find' })).toEqual([]);
  });

  it('C-2 refuses no table and no list, the 2 together, and an id that no element can have', () => {
    const { table, ...rest } = base;
    expect(filterBarProblems(rest)).toEqual([
      'table: the FilterBar has no table and no list to filter',
    ]);
    expect(filterBarProblems({ ...rest, table, list: 'tasks' })).toEqual([
      'list: a FilterBar filters a table or a list, not the 2',
    ]);
    expect(filterBarProblems({ ...rest, list: 'my tasks', searchField: '#find' })).toEqual([
      'list: the id "my tasks" is not the id of an element',
      'searchField: the id "#find" is not the id of an element',
    ]);
  });
});
