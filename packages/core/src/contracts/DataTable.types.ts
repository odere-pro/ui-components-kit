import { csvProblems, parseCsv } from '../behaviours/csv-table.ts';
import { filterValues } from '../behaviours/filters.ts';
import {
  boolean,
  listOf,
  mapOf,
  mayBeEmpty,
  oneOf,
  optional,
  string,
  type Infer,
  type Shape,
} from './schema.ts';
import { problemsOf } from './given.ts';
import { elementIdProblems, emptyText, totalProblems } from './problems.ts';
import { tones } from './Badge.types.ts';
import { agentState } from './agent/states.ts';

export const columnKinds = ['text', 'number', 'code'] as const;

export type ColumnKind = (typeof columnKinds)[number];

export const dataTableProps = {
  csv: string(),
  id: optional(string()),
  caption: string(),
  badges: optional(mapOf(oneOf(tones))),
  agentStates: optional(mapOf(agentState())),
  columns: optional(mapOf(oneOf(columnKinds))),
  filterColumns: optional(listOf(string())),
  total: optional(listOf(mayBeEmpty(string(), 'an empty cell'))),
  stickyHead: optional(boolean()),
  compact: optional(boolean()),
  captionHidden: optional(boolean()),
} satisfies Shape;

export type DataTableProps = Infer<typeof dataTableProps>;

export const dataTableProblems = problemsOf(dataTableProps, (props) => {
  const problems = emptyText({ caption: props.caption ?? '' }, ['caption']);
  if (props.id !== undefined) problems.push(...elementIdProblems('id', props.id));
  const faults = csvProblems(props.csv ?? '');
  for (const fault of faults) problems.push(`csv: ${fault}`);
  if (faults.length === 0) {
    const head = parseCsv(props.csv)[0] ?? [];
    for (const name of Object.keys(props.columns ?? {}))
      if (!head.includes(name)) problems.push(`columns: "${name}" is not a header cell`);
    problems.push(...totalProblems(props.total, head.length));
  }
  for (const text of Object.keys(props.agentStates ?? {}))
    if (Object.hasOwn(props.badges ?? {}, text))
      problems.push(`agentStates: "${text}" is a key of badges too`);
  return problems;
});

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
