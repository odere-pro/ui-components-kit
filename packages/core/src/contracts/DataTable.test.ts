import { describe, expect, it } from 'vitest';
import { dataTable, dataTableProblems, dataTableRows } from './index.ts';

const base = dataTable.fixtures.default ?? { csv: '', caption: '' };

describe('W22-5 DataTable: the rules that the props type cannot hold', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(dataTable.fixtures))
      expect(dataTableProblems(fixture)).toEqual([]);
  });

  it('gives each fixture a caption and names the filter columns filterColumns', () => {
    expect(dataTable.fixtures.plain?.caption).toBe('People of each town');
    expect(Object.keys(dataTable.props)).toEqual([
      'csv',
      'id',
      'caption',
      'badges',
      'filterColumns',
    ]);
    expect(dataTable.props.caption.optional).toBe(false);
  });

  it('refuses an empty caption, an empty csv and an empty id', () => {
    expect(dataTableProblems({ ...base, caption: ' ' })).toEqual(['caption: the caption is empty']);
    expect(dataTableProblems({ ...base, csv: ' \n ' })).toEqual(['csv: the CSV text is empty']);
    expect(dataTableProblems({ ...base, id: ' ' })).toEqual([
      'id: the id is empty; leave it out for no id',
    ]);
  });

  it('names caption and csv when a JavaScript caller leaves them out', () => {
    expect(dataTableProblems({} as typeof base)).toEqual([
      'caption: the caption is empty',
      'csv: the CSV text is empty',
    ]);
  });

  it('refuses a bad CSV and names the line', () => {
    expect(dataTableProblems({ ...base, csv: 'name,result\nitem-1\nitem-2,Pass,extra' })).toEqual([
      'csv: line 2 has 1 values for 2 header cells',
      'csv: line 3 has 3 values for 2 header cells',
    ]);
    expect(dataTableProblems({ ...base, csv: 'name,note\nitem-1,"open\nmore"' })).toEqual([
      'csv: line 2 has a quote with no end',
      'csv: line 3 has a quote with no end',
    ]);
  });

  it('refuses a header cell with no text, so no th is empty', () => {
    expect(dataTableProblems({ ...base, csv: 'id, ,tags\n1,2,3' })).toEqual([
      'csv: header cell 2 is empty',
    ]);
  });

  it('gives the header row and the filter values of each body row', () => {
    expect(dataTableRows(base)).toEqual({
      head: ['id', 'result', 'tags'],
      rows: [
        { cells: ['order-1', 'Pass', 'late'], values: 'Pass late' },
        { cells: ['order-2', 'Fail', ''], values: 'Fail' },
        { cells: ['order-3', 'Pass', ''], values: 'Pass' },
      ],
    });
  });

  it('drops a filter column that is not in the header row, and splits a cell on spaces', () => {
    const rows = dataTableRows({
      caption: 'x',
      csv: 'a,b\n" one  two ",x\r\n',
      filterColumns: ['a', 'missing'],
    });
    expect(rows.rows).toEqual([{ cells: [' one  two ', 'x'], values: 'one two' }]);
    expect(dataTableRows({ caption: 'x', csv: 'a\n1' }).rows[0]?.values).toBe('');
  });

  it('removes the carriage return of a Windows line end', () => {
    expect(dataTableRows({ caption: 'x', csv: 'a,b\r\n1,2\r\n' }).rows[0]?.cells).toEqual([
      '1',
      '2',
    ]);
  });
});
