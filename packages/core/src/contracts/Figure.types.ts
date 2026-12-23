import { optional, optionalText, string, type Infer, type Shape } from './schema.ts';
import { problemsOf } from './given.ts';

export const figureProps = {
  alt: optionalText('a decorative picture'),
  src: optional(string()),
  caption: optional(string()),
} satisfies Shape;

export type FigureProps = Infer<typeof figureProps>;

export const figureProblems = problemsOf(figureProps, (props) => {
  return props.src !== undefined && props.alt === undefined
    ? ['alt: a picture from src needs alt text, or "" for a decorative picture']
    : [];
});
