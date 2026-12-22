import { listOf, shape, string, type Infer, type Shape } from './schema.ts';

export const filterBarProps = {
  target: string(),
  label: string(),
  count: string(),
  filters: listOf(shape({ value: string(), label: string() })),
} satisfies Shape;

export type FilterBarProps = Infer<typeof filterBarProps>;
