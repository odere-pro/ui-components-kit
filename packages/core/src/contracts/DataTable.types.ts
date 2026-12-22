import { listOf, mapOf, oneOf, optional, string, type Infer, type Shape } from './schema.ts';
import { tones } from './Badge.types.ts';

export const dataTableProps = {
  csv: string(),
  id: optional(string()),
  caption: optional(string()),
  badges: optional(mapOf(oneOf(tones))),
  tagColumns: optional(listOf(string())),
} satisfies Shape;

export type DataTableProps = Infer<typeof dataTableProps>;
