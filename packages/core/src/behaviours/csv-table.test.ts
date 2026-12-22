import { describe, expect, it } from 'vitest';
import {
  DEFAULT_EMPTY,
  DEFAULT_TABLE_NAME,
  DEFAULT_TOO_LARGE,
  MAX_CSV_CELLS,
  MAX_CSV_ROWS,
  bindCsvTable,
  csvProblems,
  parseCsv,
  sortRows,
  toRecords,
} from './csv-table.ts';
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

  it('draws a table from the csv source and sorts a column on click', () => {
    const root = document.createElement('div');
    const source = document.createElement('pre');
    source.setAttribute('data-csv', '');
    source.textContent = 'n,w\n10,b\n2,a\n3';
    root.append(source);
    const stop = bindCsvTable(root);
    const firstColumn = (): string[] =>
      [...root.querySelectorAll('tbody tr')].map((tr) => tr.firstElementChild?.textContent ?? '');
    expect(firstColumn()).toEqual(['10', '2', '3']);
    root.querySelector('thead button')?.dispatchEvent(new Event('click'));
    expect(firstColumn()).toEqual(['2', '3', '10']);
    stop();
    expect(root.querySelector('table')).toBeNull();
    expect(sortRows([['b'], []], 0)).toEqual([[], ['b']]);
    bindCsvTable(document.createElement('div'))();
  });

  it('C-40 puts HTML of a cell or a header into the page as plain text', () => {
    const root = document.createElement('div');
    const source = document.createElement('pre');
    source.setAttribute('data-csv', '');
    source.textContent = '<b>head</b>\n<img src=x>';
    root.append(source);
    const stop = bindCsvTable(root);
    const table = root.querySelector('table');
    expect(table?.querySelector('b, img')).toBeNull();
    expect(table?.querySelector('thead')?.textContent).toContain('<b>head</b>');
    expect(table?.querySelector('tbody')?.textContent).toContain('<img src=x>');
    stop();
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

  const build = (csv: string, data: Record<string, string> = {}): HTMLElement => {
    const root = document.createElement('div');
    Object.entries(data).forEach(([key, value]) => root.setAttribute(`data-${key}`, value));
    const source = document.createElement('pre');
    source.setAttribute('data-csv', '');
    source.textContent = csv;
    root.append(source);
    return root;
  };
  const tooLarge = Array.from({ length: MAX_CSV_ROWS + 1 }, () => 'a').join('\n');

  it('A11Y-CSV-01 sets scope col on each header cell', () => {
    const root = build('a,b\n1,2');
    bindCsvTable(root);
    const cells = [...root.querySelectorAll('thead th')];
    expect(cells).toHaveLength(2);
    expect(cells.every((th) => th.getAttribute('scope') === 'col')).toBe(true);
  });

  it('A11Y-CSV-02 exposes aria-sort and toggles the order on a second click', () => {
    const root = build('n,w\n10,b\n2,a');
    bindCsvTable(root);
    const [first, second] = [...root.querySelectorAll('thead th')];
    const button = root.querySelector('thead button');
    expect(first?.hasAttribute('aria-sort')).toBe(false);
    button?.dispatchEvent(new Event('click'));
    expect(first?.getAttribute('aria-sort')).toBe('ascending');
    expect(second?.hasAttribute('aria-sort')).toBe(false);
    button?.dispatchEvent(new Event('click'));
    expect(first?.getAttribute('aria-sort')).toBe('descending');
    const firstColumn = [...root.querySelectorAll('tbody tr')].map(
      (tr) => tr.firstElementChild?.textContent,
    );
    expect(firstColumn).toEqual(['10', '2']);
    second?.querySelector('button')?.dispatchEvent(new Event('click'));
    expect(first?.hasAttribute('aria-sort')).toBe(false);
    expect(second?.getAttribute('aria-sort')).toBe('ascending');
  });

  it('A11Y-CSV-03 announces a sort in a polite status region', () => {
    const root = build('n,w\n10,b\n2,a');
    bindCsvTable(root);
    const status = root.querySelector('[role="status"]');
    expect(status?.getAttribute('aria-live')).toBe('polite');
    root.querySelectorAll('thead button')[1]?.dispatchEvent(new Event('click'));
    expect(status?.textContent).toBe('Sorted by w, ascending');
  });

  it('A11Y-CSV-04 names the table from data-caption or a default', () => {
    const named = build('a\n1', { caption: 'Sample rows' });
    bindCsvTable(named);
    expect(named.querySelector('caption')?.textContent).toBe('Sample rows');
    const plain = build('a\n1');
    bindCsvTable(plain);
    expect(plain.querySelector('caption')?.textContent).toBe(DEFAULT_TABLE_NAME);
  });

  it('A11Y-CSV-05 hides the source and shows it again on cleanup', () => {
    const root = build('a\n1');
    const source = root.querySelector<HTMLElement>('[data-csv]');
    const stop = bindCsvTable(root);
    expect(source?.hidden).toBe(true);
    stop();
    expect(source?.hidden).toBe(false);
    expect(root.querySelector('[role="status"]')).toBeNull();
  });

  it('A11Y-CSV-06 shows the default text in the status region over the limit', () => {
    const root = build(tooLarge);
    const stop = bindCsvTable(root);
    expect(root.querySelector('table')).toBeNull();
    expect(root.querySelector('[role="status"]')?.textContent).toBe(DEFAULT_TOO_LARGE);
    expect(DEFAULT_TOO_LARGE).toBe('This table is too large to show.');
    stop();
    expect(root.querySelector('[role="status"]')).toBeNull();
  });

  it('A11Y-CSV-06 shows the text of the data-fallback attribute over the limit', () => {
    const root = build(tooLarge, { fallback: 'Too many rows' });
    bindCsvTable(root);
    expect(root.querySelector('[role="status"]')?.textContent).toBe('Too many rows');
  });

  it('A11Y-CSV-06 keeps the RangeError for callers and rethrows other errors', () => {
    expect(() => parseCsv(tooLarge)).toThrow(RangeError);
    const root = build('a');
    Object.defineProperty(root.querySelector('[data-csv]'), 'textContent', {
      get: () => {
        throw new TypeError('x');
      },
    });
    expect(() => bindCsvTable(root)).toThrow(TypeError);
  });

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

  it('C-41 shows the empty text and no table for empty text or no source', () => {
    const empty = build('');
    const source = empty.querySelector('pre');
    const stop = bindCsvTable(empty);
    expect(empty.querySelector('table')).toBeNull();
    expect(source?.hidden).toBe(false);
    expect(empty.querySelector('[role="status"]')?.textContent).toBe(DEFAULT_EMPTY);
    stop();
    expect(empty.querySelector('[role="status"]')).toBeNull();
    const none = document.createElement('div');
    none.dataset.empty = 'No orders yet.';
    bindCsvTable(none);
    expect(none.querySelector('table')).toBeNull();
    expect(none.querySelector('[role="status"]')?.textContent).toBe('No orders yet.');
  });

  it('C-41 draws the head row of a csv with no body rows', () => {
    const root = build('a,b');
    bindCsvTable(root);
    expect([...root.querySelectorAll('thead th')].map((th) => th.textContent)).toEqual(['a', 'b']);
    expect(root.querySelectorAll('tbody tr')).toHaveLength(0);
  });

  it('C-41 uses the default caption and fallback for an empty attribute', () => {
    const named = build('a\n1', { caption: '' });
    bindCsvTable(named);
    expect(named.querySelector('caption')?.textContent).toBe(DEFAULT_TABLE_NAME);
    const large = build(tooLarge, { fallback: '' });
    bindCsvTable(large);
    expect(large.querySelector('[role="status"]')?.textContent).toBe(DEFAULT_TOO_LARGE);
  });

  it('turns the rows into records by the head row', () => {
    expect(toRecords([['id', 'tags'], ['1', 'x y'], ['2']])).toEqual([
      { id: '1', tags: 'x y' },
      { id: '2', tags: '' },
    ]);
    expect(toRecords([])).toEqual([]);
    expect(toRecords([['id']])).toEqual([]);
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
