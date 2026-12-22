import { listOf, shape, string, type Infer, type Shape } from './schema.ts';

export const tocProps = {
  part: string(),
  label: string(),
  items: listOf(shape({ id: string(), label: string() })),
} satisfies Shape;

export type TocProps = Infer<typeof tocProps>;
