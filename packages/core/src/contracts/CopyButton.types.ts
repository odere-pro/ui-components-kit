import { boolean, optional, string, type Infer, type Shape } from './schema.ts';
import { problemsOf } from './given.ts';
import { emptyText } from './problems.ts';

export const copyButtonProps = {
  label: string(),
  done: string(),
  error: string(),
  errorLabel: string(),
  description: optional(string()),
  language: optional(string()),
  labelHidden: optional(boolean()),
} satisfies Shape;

export type CopyButtonProps = Infer<typeof copyButtonProps>;

export const copyButtonProblems = problemsOf(copyButtonProps, (props) =>
  emptyText(props, ['label', 'done', 'error', 'errorLabel']),
);
