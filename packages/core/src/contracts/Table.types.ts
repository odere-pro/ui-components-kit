import { boolean, listOf, number, optional, string, type Infer, type Shape } from './schema.ts';
import { elementIdProblems, emptyText } from './problems.ts';

export const tableProps = {
  head: listOf(string()),
  rows: listOf(listOf(string())),
  caption: string(),
  captionHidden: optional(boolean()),
  id: optional(string()),
  numeric: optional(listOf(number())),
  rowHeader: optional(number()),
  compact: optional(boolean()),
} satisfies Shape;

export type TableProps = Infer<typeof tableProps>;

export const tableProblems = (props: TableProps): string[] => {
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
  for (const column of props.numeric ?? [])
    if (!Number.isInteger(column) || column < 0 || column >= width)
      problems.push(`numeric: ${column} is not the index of a header cell`);
  return problems;
};
