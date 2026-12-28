import {
  boolean,
  listOf,
  mayBeEmpty,
  number,
  optional,
  string,
  type Infer,
  type Shape,
} from './schema.ts';
import { problemsOf } from './given.ts';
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
} satisfies Shape;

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
  for (const column of props.numeric ?? [])
    if (!Number.isInteger(column) || column < 0 || column >= width)
      problems.push(`numeric: ${column} is not the index of a header cell`);
  return problems;
});
