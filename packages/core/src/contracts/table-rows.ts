import { finiteProblems } from './problems.ts';

type Bar = { readonly value: number; readonly limit?: number | undefined };

type Rows = {
  readonly rows: readonly unknown[];
  readonly mutedRows?: readonly number[] | undefined;
  readonly markedRow?: number | undefined;
  readonly markedLabel?: string | undefined;
  readonly barColumn?: number | undefined;
  readonly bars?: readonly Bar[] | undefined;
};

const isIndex = (row: number): boolean => Number.isInteger(row) && row >= 0;

const barProblems = ({ value, limit }: Bar, i: number): string[] => [
  ...finiteProblems({ value }, ['value'], `bars[${i}].`),
  ...(limit !== undefined && limit <= 0
    ? [`bars[${i}].limit: the value of a full bar is more than 0`]
    : []),
];

export const rowLookProblems = (
  { rows, mutedRows = [], markedRow, markedLabel, barColumn, bars }: Rows,
  isColumn: (column: number) => boolean,
): string[] => {
  const problems = mutedRows
    .filter((row) => !isIndex(row))
    .map((row) => `mutedRows: ${row} is not the index of a row`);
  if (markedRow !== undefined && !isIndex(markedRow))
    problems.push(`markedRow: ${markedRow} is not the index of a row`);
  if (markedRow !== undefined && markedLabel === undefined)
    problems.push(
      'markedRow: a marked row needs markedLabel, because the seal is only for the eye',
    );
  if (markedLabel !== undefined && markedRow === undefined)
    problems.push('markedLabel: no row is marked');
  if (barColumn !== undefined && !isColumn(barColumn))
    problems.push(`barColumn: ${barColumn} is not the index of a header cell`);
  if ((barColumn === undefined) !== (bars === undefined))
    problems.push('bars: the bars need barColumn, and barColumn needs the bars');
  if (bars !== undefined && bars.length > rows.length)
    problems.push(`bars: the list has ${bars.length} bars for ${rows.length} rows`);
  return [...problems, ...(bars ?? []).flatMap(barProblems)];
};
