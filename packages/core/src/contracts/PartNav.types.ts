import { listOf, shape, string, type Infer, type Shape } from './schema.ts';

export const partNavProps = {
  label: string(),
  counter: string(),
  parts: listOf(shape({ id: string(), number: string(), label: string() })),
} satisfies Shape;

export type PartNavProps = Infer<typeof partNavProps>;
