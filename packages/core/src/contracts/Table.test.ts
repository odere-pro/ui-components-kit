import { describe, expect, it, vi } from 'vitest';
import { fits, partId, table, tableProblems } from './index.ts';

describe('W22-1 Table: a required caption and the rules of its rows', () => {
  it('makes the caption required (TB-1c)', () => {
    expect(table.props.caption).toEqual({ type: 'string', optional: false });
    expect(fits(table.props, { head: ['Day'], rows: [] })).not.toEqual([]);
  });

  it('has an optional prop that hides the caption from the eye only', () => {
    expect(table.props.captionHidden).toEqual({ type: 'boolean', optional: true });
    expect(tableProblems({ caption: ' ', captionHidden: true, head: ['Day'], rows: [] })).toEqual([
      'caption: the text is empty',
    ]);
  });

  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(table.fixtures)) expect(tableProblems(fixture)).toEqual([]);
  });

  it('accepts a row with fewer values than header cells', () => {
    expect(tableProblems({ caption: 'Days', head: ['Day', 'Time'], rows: [['Monday']] })).toEqual(
      [],
    );
  });

  it('refuses a row with more values than header cells and names the row', () => {
    expect(
      tableProblems({ caption: 'Days', head: ['Day'], rows: [['Monday'], ['Tuesday', '4.0']] }),
    ).toEqual(['rows: row 2 has 2 values for 1 header cells']);
  });

  it('refuses an empty caption and an empty header row', () => {
    expect(tableProblems({ caption: ' ', head: [], rows: [] })).toEqual([
      'caption: the text is empty',
      'head: the header row has no cell',
    ]);
  });

  it('has the option compact (K-7)', () => {
    expect(table.props.compact).toEqual({ type: 'boolean', optional: true });
  });

  it('has the option stickyHead (Table Q-22)', () => {
    expect(table.props.stickyHead).toEqual({ type: 'boolean', optional: true });
  });

  it('has an optional rowHeader column index (Table Q-14)', () => {
    expect(table.props.rowHeader).toEqual({ type: 'number', optional: true });
  });

  it('refuses a rowHeader that is not the index of a header cell', () => {
    expect(tableProblems({ caption: 'Days', head: ['Day'], rows: [], rowHeader: 1 })).toEqual([
      'rowHeader: 1 is not the index of a header cell',
    ]);
    expect(tableProblems({ caption: 'Days', head: ['Day'], rows: [], rowHeader: 0 })).toEqual([]);
  });

  it('refuses a total row with no name or with more values than header cells (Table Q-18)', () => {
    const days = { caption: 'Days', head: ['Day', 'Time'], rows: [['Monday', '2.5']] };
    expect(table.props.total?.optional).toBe(true);
    expect(tableProblems({ ...days, total: ['Total', '2.5'] })).toEqual([]);
    expect(tableProblems({ ...days, total: ['Total'] })).toEqual([]);
    expect(tableProblems({ ...days, total: [] })).toEqual([]);
    expect(tableProblems({ ...days, total: [' ', '2.5'] })).toEqual([
      'total: the cell that names the total row is empty',
    ]);
    expect(tableProblems({ ...days, rowHeader: 1, total: ['2.5'] })).toEqual([
      'total: the cell that names the total row is empty',
    ]);
    expect(tableProblems({ ...days, rowHeader: 1, total: ['2.5', 'Total'] })).toEqual([]);
    expect(tableProblems({ ...days, total: ['Total', '2.5', '1'] })).toEqual([
      'total: the row has 3 values for 2 header cells',
    ]);
  });

  it('refuses a number column that is not the index of a header cell', () => {
    expect(
      tableProblems({ caption: 'Days', head: ['Day', 'Time'], rows: [], numeric: [1, 2, -1, 0.5] }),
    ).toEqual([
      'numeric: 2 is not the index of a header cell',
      'numeric: -1 is not the index of a header cell',
      'numeric: 0.5 is not the index of a header cell',
    ]);
  });
});

describe('Q-26 to Q-29 the choices of a Table', () => {
  const days = { caption: 'Days', head: ['Day', 'Time'], rows: [['Monday', '2.5']] };

  it('refuses a column that is not there', () => {
    expect(tableProblems({ ...days, sortable: [2], narrowHidden: [3], sortColumn: -1 })).toEqual([
      'sortable: 2 is not the index of a header cell',
      'narrowHidden: 3 is not the index of a header cell',
      'sortColumn: -1 is not the index of a header cell',
    ]);
  });

  it('refuses a direction with no column, and to hide the name of each row', () => {
    expect(tableProblems({ ...days, sortDirection: 'descending', narrowHidden: [0] })).toEqual([
      'sortDirection: the direction needs sortColumn',
      'narrowHidden: column 0 names each row, so it always shows',
    ]);
  });

  it('refuses to hide a column that sorts the rows, because a phone could then not sort by it', () => {
    const message = 'narrowHidden: column 1 sorts the rows, so it always shows';
    expect(tableProblems({ ...days, sortable: [0, 1], narrowHidden: [1] })).toEqual([message]);
    expect(tableProblems({ ...days, sortColumn: 1, narrowHidden: [1] })).toEqual([message]);
  });

  it('refuses a current row that is no index, and a table that loads with no words', () => {
    expect(tableProblems({ ...days, currentRow: 0.5, loading: true })).toEqual([
      'currentRow: 0.5 is not the index of a row',
      'loading: a table that loads needs loadingLabel',
    ]);
    expect(tableProblems({ ...days, currentRow: 9, loading: false })).toEqual([]);
  });
});

describe('W22-1 partId gives a different id to each part on a page (Table Q-13)', () => {
  it('names the component and the part', () => {
    expect(partId('table', 'caption')).toMatch(/^ui-table-caption-[0-9a-z]+$/);
  });

  it('uses the key of the library when it gives one, so the server and the client agree', () => {
    expect(partId('table', 'caption', ':r1:')).toBe('ui-table-caption-r1');
    expect(partId('table', 'caption', ':r1:')).toBe(partId('table', 'caption', ':r1:'));
  });

  it('never gives the same id 2 times', () => {
    const ids = Array.from({ length: 50 }, () => partId('figure', 'caption'));
    expect(new Set(ids).size).toBe(50);
  });

  it('M-4 gives the same ids in the same order in each build', async () => {
    const build = async () => {
      vi.resetModules();
      const ids = await import('./ids.ts');
      return [ids.partId('table', 'caption'), ids.partId('task-card', 'heading')];
    };
    expect(await build()).toEqual(await build());
  });

  it('W22-1 takes an id for the table element and refuses a bad id', () => {
    expect(Object.keys(table.props)).toContain('id');
    expect(table.props.id.optional).toBe(true);
    const fixture = table.fixtures.default ?? { caption: '', head: [], rows: [] };
    expect(tableProblems({ ...fixture, id: 'days' })).toEqual([]);
    expect(tableProblems({ ...fixture, id: 'a b' })).toEqual([
      'id: the id "a b" is not the id of an element',
    ]);
  });
});
