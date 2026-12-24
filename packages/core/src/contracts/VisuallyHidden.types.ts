import { mayBeEmpty, string, type Infer, type Shape } from './schema.ts';
import { problemsOf } from './given.ts';

export const visuallyHiddenProps = {
  text: mayBeEmpty(string(), 'a live region that waits for its text'),
} satisfies Shape;

export type VisuallyHiddenProps = Infer<typeof visuallyHiddenProps>;

export const visuallyHiddenProblems = problemsOf(visuallyHiddenProps);
