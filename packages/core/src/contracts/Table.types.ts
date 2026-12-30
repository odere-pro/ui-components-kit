import {
  boolean,
  listOf,
  mayBeEmpty,
  number,
  oneOf,
  optional,
  shape,
  string,
  type Infer,
  type Shape,
} from './schema.ts';
import { problemsOf } from './given.ts';
import { rowLookProblems } from './table-rows.ts';
import { elementIdProblems, emptyText, totalProblems } from './problems.ts';

export const tableProps = {
  head: listOf(mayBeEmpty(string(), 'a column with no name')),
  rows: mayBeEmpty(
    listOf(mayBeEmpty(listOf(mayBeEmpty(string(), 'an empty cell')), 'a row of empty cells')),
    'a table with no row yet',
  ),
  caption: string(),
  captionHidden: optional(boolean()),
  id: optional(string()),
  numeric: optional(listOf(number())),
  rowHeader: optional(number()),
  total: optional(listOf(mayBeEmpty(string(), 'an empty cell'))),
  compact: optional(boolean()),
  stickyHead: optional(boolean()),
  sortable: optional(listOf(number())),
  sortColumn: optional(number()),
  sortDirection: optional(oneOf(['ascending', 'descending'], 'ascending')),
  chooseRows: optional(boolean()),
  currentRow: optional(number()),
  loading: optional(boolean()),
  loadingLabel: optional(string()),
  narrowHidden: optional(listOf(number())),
  middleHidden: optional(listOf(number())),
  headHidden: optional(boolean()),
  wrapHead: optional(boolean()),
  breakWords: optional(listOf(number())),
  mutedRows: optional(listOf(number())),
  markedRow: optional(number()),
  markedLabel: optional(string()),
  barColumn: optional(number()),
  bars: optional(listOf(shape({ value: number(), limit: optional(number()) }))),
} satisfies Shape;

export const tableEvents = ['changeSort', 'chooseRow'] as const;

export type TableProps = Infer<typeof tableProps>;

export const tableProblems = problemsOf(tableProps, (props) => {
  const problems = emptyText(props, ['caption']);
  const width = props.head.length;
  if (props.id !== undefined) problems.push(...elementIdProblems('id', props.id));
  if (width === 0) problems.push('head: the header row has no cell');
  props.rows.forEach((row, index) => {
    if (row.length > width)
      problems.push(`rows: row ${index + 1} has ${row.length} values for ${width} header cells`);
  });
  const header = props.rowHeader ?? 0;
  if (width > 0 && (!Number.isInteger(header) || header < 0 || header >= width))
    problems.push(`rowHeader: ${header} is not the index of a header cell`);
  else problems.push(...totalProblems(props.total, width, header));
  const isColumn = (column: number) => Number.isInteger(column) && column >= 0 && column < width;
  for (const name of ['numeric', 'sortable', 'narrowHidden', 'middleHidden', 'breakWords'] as const)
    for (const column of props[name] ?? [])
      if (!isColumn(column)) problems.push(`${name}: ${column} is not the index of a header cell`);
  const { sortColumn, sortDirection, currentRow } = props;
  if (sortColumn !== undefined && !isColumn(sortColumn))
    problems.push(`sortColumn: ${sortColumn} is not the index of a header cell`);
  if (sortDirection !== undefined && sortColumn === undefined)
    problems.push('sortDirection: the direction needs sortColumn');
  for (const name of ['narrowHidden', 'middleHidden'] as const) {
    if (props[name]?.includes(header) === true)
      problems.push(`${name}: column ${header} names each row, so it always shows`);
    for (const column of new Set([...(props.sortable ?? []), sortColumn]))
      if (column !== undefined && isColumn(column) && props[name]?.includes(column) === true)
        problems.push(`${name}: column ${column} sorts the rows, so it always shows`);
  }
  for (const column of props.middleHidden ?? [])
    if (props.narrowHidden?.includes(column) === true)
      problems.push(`middleHidden: column ${column} is also in narrowHidden. Use 1 of the 2 lists`);
  if (props.headHidden === true && props.sortable !== undefined)
    problems.push('headHidden: the user sorts with the header row, so it always shows');
  if (currentRow !== undefined && !(Number.isInteger(currentRow) && currentRow >= 0))
    problems.push(`currentRow: ${currentRow} is not the index of a row`);
  if (props.loading === true && props.loadingLabel === undefined)
    problems.push('loading: a table that loads needs loadingLabel');
  problems.push(...rowLookProblems(props, isColumn));
  return problems;
});
