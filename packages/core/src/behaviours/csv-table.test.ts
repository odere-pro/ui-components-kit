import { describe, expect, it } from 'vitest';
import { MAX_CSV_CELLS, MAX_CSV_ROWS, csvProblems, parseCsv } from './csv-table.ts';
import * as csvTable from './csv-table.ts';

describe('C-1 csv-table', () => {
  it('splits the lines and the cells and keeps a comma inside quotes', () => {
    expect(parseCsv('id,note\n1,"x, y"\n2,plain\n')).toEqual([
      ['id', 'note'],
      ['1', 'x, y'],
      ['2', 'plain'],
    ]);
  });

  it('reads a doubled quote as one quote and an empty cell as empty', () => {
    expect(parseCsv('a,b,c\n"say ""yes""",,z')).toEqual([
      ['a', 'b', 'c'],
      ['say "yes"', '', 'z'],
    ]);
  });

  it('reads Windows line ends and gives no rows for empty text', () => {
    expect(parseCsv('a,b\r\n1,2\r\n')).toEqual([
      ['a', 'b'],
      ['1', '2'],
    ]);
    expect(parseCsv('')).toEqual([]);
    expect(parseCsv(' \n ')).toEqual([]);
  });

  it('C-40 leaves the csv content out of the RangeError text', () => {
    const rows = Array.from({ length: MAX_CSV_ROWS + 1 }, () => 'secretvalue').join('\n');
    expect(() => parseCsv(rows)).toThrow(
      expect.objectContaining({ message: expect.not.stringContaining('secretvalue') }),
    );
    const over = 'secretvalue'.repeat(csvTable.MAX_CSV_CHARS);
    expect(() => parseCsv(over)).toThrow(
      expect.objectContaining({ message: expect.not.stringContaining('secretvalue') }),
    );
  });

  it('C-14 limits the rows and the cells and reports only the 2 counts', () => {
    expect(MAX_CSV_ROWS).toBe(10000);
    expect(MAX_CSV_CELLS).toBe(200000);
    const rows = Array.from({ length: MAX_CSV_ROWS + 1 }, () => 'secretvalue').join('\n');
    expect(() => parseCsv(rows)).toThrow(RangeError);
    expect(() => parseCsv(rows)).toThrow(`rows ${MAX_CSV_ROWS + 1} max ${MAX_CSV_ROWS}`);
    const wide = Array.from({ length: 21 }, () => Array(10000).fill('x').join(',')).join('\n');
    expect(() => parseCsv(wide)).toThrow('rows 21 cells 210000');
    const ok = Array.from({ length: MAX_CSV_ROWS }, () => 'a').join('\n');
    expect(parseCsv(ok)).toHaveLength(MAX_CSV_ROWS);
  });

  it('C-25 limits the text length and the cells, and reports only counts', () => {
    expect(csvTable.MAX_CSV_CHARS).toBe(1000000);
    const atLimit = 'q'.repeat(csvTable.MAX_CSV_CHARS);
    expect(parseCsv(atLimit)).toHaveLength(1);
    const over = 'q'.repeat(csvTable.MAX_CSV_CHARS + 1);
    expect(() => parseCsv(over)).toThrow(RangeError);
    expect(() => parseCsv(over)).toThrow(`chars ${csvTable.MAX_CSV_CHARS + 1}`);
    expect(() => parseCsv(over)).toThrow(/^chars \d+ max \d+$/);
    const cellsAt = Array(MAX_CSV_CELLS).fill('x').join(',');
    expect(parseCsv(cellsAt)[0]).toHaveLength(MAX_CSV_CELLS);
    const cellsOver = Array(MAX_CSV_CELLS + 1)
      .fill('x')
      .join(',');
    expect(() => parseCsv(cellsOver)).toThrow(`rows 1 cells ${MAX_CSV_CELLS + 1}`);
  });

  const tooLarge = Array.from({ length: MAX_CSV_ROWS + 1 }, () => 'a').join('\n');

  it('C-41 skips a blank line inside the text', () => {
    expect(parseCsv('a,b\n\n1,2\n   \n3,4')).toEqual([
      ['a', 'b'],
      ['1', '2'],
      ['3', '4'],
    ]);
  });

  it('C-41 counts the cells after the parse, so a comma in quotes is one cell', () => {
    const text = Array(MAX_CSV_CELLS + 1)
      .fill('x')
      .join(',');
    expect(parseCsv(`"${text}"`)).toEqual([[text]]);
  });

  it('W22-5 reports a CSV over the limit with counts only, and keeps a blank line in the count', () => {
    expect(csvProblems(tooLarge)).toEqual([`rows ${MAX_CSV_ROWS + 1} max ${MAX_CSV_ROWS}`]);
    expect(csvProblems('a,b\n\n1')).toEqual(['line 3 has 1 values for 2 header cells']);
    expect(csvProblems('a,b\n1,2')).toEqual([]);
    expect(csvProblems('"a,b\nc\n1,2,3')).toEqual([
      'line 1 has a quote with no end',
      'line 3 has 3 values for 1 header cells',
    ]);
  });
});
