import { listOf, number, optional, string, type Infer, type Shape } from './schema.ts';

export const tableProps = {
  head: listOf(string()),
  rows: listOf(listOf(string())),
  caption: optional(string()),
  numeric: optional(listOf(number())),
} satisfies Shape;

export type TableProps = Infer<typeof tableProps>;
