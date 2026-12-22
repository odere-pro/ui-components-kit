import { optional, string, type Infer, type Shape } from './schema.ts';

export const figureProps = {
  alt: string(),
  src: optional(string()),
  caption: optional(string()),
} satisfies Shape;

export type FigureProps = Infer<typeof figureProps>;
