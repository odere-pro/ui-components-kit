import { optional, string, type Infer, type Shape } from './schema.ts';
import { emptyText } from './problems.ts';

export const figureProps = {
  alt: optional(string()),
  src: optional(string()),
  caption: optional(string()),
} satisfies Shape;

export type FigureProps = Infer<typeof figureProps>;

export const figureProblems = (props: FigureProps): string[] => {
  const problems: string[] = [];
  if (props.src !== undefined && props.alt === undefined)
    problems.push('alt: a picture from src needs alt text, or "" for a decorative picture');
  return [...problems, ...emptyText(props, ['caption'])];
};
