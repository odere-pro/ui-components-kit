import { describe, expect, it } from 'vitest';
import { tableCells } from './table-cells.ts';
import { tableProblems } from './Table.types.ts';

const stores = {
  caption: 'Stores',
  head: ['Store', 'City', 'Used'],
  rows: [
    ['North', 'Uppsala', '82'],
    ['South', 'Lund', '8'],
  ],
};

describe('Q-31 a column hides at 1 of 2 widths', () => {
  it('refuses a column in the 2 lists, the name of the row and a column that sorts', () => {
    expect(tableProblems({ ...stores, middleHidden: [1], narrowHidden: [2] })).toEqual([]);
    expect(tableProblems({ ...stores, middleHidden: [1], narrowHidden: [1] })).toEqual([
      'middleHidden: column 1 is also in narrowHidden. Use 1 of the 2 lists',
    ]);
    expect(tableProblems({ ...stores, middleHidden: [0] })).toEqual([
      'middleHidden: column 0 names each row, so it always shows',
    ]);
    expect(tableProblems({ ...stores, middleHidden: [2], sortable: [2] })).toEqual([
      'middleHidden: column 2 sorts the rows, so it always shows',
    ]);
    expect(tableProblems({ ...stores, middleHidden: [3] })).toEqual([
      'middleHidden: 3 is not the index of a header cell',
    ]);
  });
});

describe('Q-32 to Q-36 the looks of a Table', () => {
  it('refuses a row that is no index, and permits a row that is not there now', () => {
    expect(tableProblems({ ...stores, mutedRows: [0, -1, 0.5] })).toEqual([
      'mutedRows: -1 is not the index of a row',
      'mutedRows: 0.5 is not the index of a row',
    ]);
    expect(tableProblems({ ...stores, mutedRows: [9], markedRow: 9, markedLabel: 'A' })).toEqual(
      [],
    );
    expect(tableProblems({ ...stores, markedRow: -1, markedLabel: 'A' })).toEqual([
      'markedRow: -1 is not the index of a row',
    ]);
  });

  it('refuses a mark with no words and words with no mark', () => {
    expect(tableProblems({ ...stores, markedRow: 0 })).toHaveLength(1);
    expect(tableProblems({ ...stores, markedLabel: 'Your store' })).toEqual([
      'markedLabel: no row is marked',
    ]);
  });

  it('refuses bars with no column, too many bars and a limit of 0', () => {
    const bar = { value: 1 };
    expect(tableProblems({ ...stores, bars: [bar] })).toHaveLength(1);
    expect(tableProblems({ ...stores, barColumn: 2 })).toHaveLength(1);
    expect(tableProblems({ ...stores, barColumn: 5, bars: [bar] })).toEqual([
      'barColumn: 5 is not the index of a header cell',
    ]);
    expect(tableProblems({ ...stores, barColumn: 2, bars: [bar, bar, bar] })).toEqual([
      'bars: the list has 3 bars for 2 rows',
    ]);
    expect(tableProblems({ ...stores, barColumn: 2, bars: [{ value: 1, limit: 0 }] })).toEqual([
      'bars[0].limit: the value of a full bar is more than 0',
    ]);
  });

  it('refuses to hide a header row that sorts', () => {
    expect(tableProblems({ ...stores, headHidden: true, sortable: [0] })).toEqual([
      'headHidden: the user sorts with the header row, so it always shows',
    ]);
  });

  it('gives each row its look and its bar', () => {
    const cells = tableCells({
      ...stores,
      mutedRows: [1],
      markedRow: 0,
      barColumn: 2,
      bars: [{ value: 4 }, { value: 1 }],
    } as never);
    expect(cells.row(0)).toMatchObject({ 'data-marked': '', 'data-muted': undefined });
    expect(cells.row(1)).toMatchObject({ 'data-marked': undefined, 'data-muted': '' });
    expect([cells.hasBar(1), cells.hasBar(2)]).toEqual([false, true]);
    expect([cells.bar(0)?.fill, cells.bar(1)?.fill, cells.bar(-1)]).toEqual([
      '100%',
      '25%',
      undefined,
    ]);
  });
});
