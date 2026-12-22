import { csvProblems, parseCsv } from '../behaviours/csv-table.ts';
import { filterValues } from '../behaviours/filters.ts';
import { listOf, mapOf, oneOf, optional, string, type Infer, type Shape } from './schema.ts';
import { tones } from './Badge.types.ts';

export const dataTableProps = {
  csv: string(),
  id: optional(string()),
  caption: string(),
  badges: optional(mapOf(oneOf(tones))),
  filterColumns: optional(listOf(string())),
} satisfies Shape;

export type DataTableProps = Infer<typeof dataTableProps>;

export const dataTableProblems = (props: DataTableProps): string[] => {
  const problems: string[] = [];
  if ((props.caption ?? '').trim() === '') problems.push('caption: the caption is empty');
  if (props.id !== undefined && props.id.trim() === '')
    problems.push('id: the id is empty; leave it out for no id');
  for (const problem of csvProblems(props.csv ?? '')) problems.push(`csv: ${problem}`);
  return problems;
};

export type DataTableRow = { cells: string[]; values: string };

export const dataTableRows = (props: DataTableProps): { head: string[]; rows: DataTableRow[] } => {
  const [head = [], ...body] = parseCsv(props.csv);
  const columns = (props.filterColumns ?? [])
    .map((name) => head.indexOf(name))
    .filter((column) => column >= 0);
  return {
    head,
    rows: body.map((cells) => ({
      cells,
      values: filterValues(columns.map((column) => cells[column] ?? '')),
    })),
  };
};
