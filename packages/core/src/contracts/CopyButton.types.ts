import { optional, string, type Infer, type Shape } from './schema.ts';
import { emptyText } from './problems.ts';

export const copyButtonProps = {
  label: string(),
  done: string(),
  error: string(),
  errorLabel: string(),
  description: optional(string()),
} satisfies Shape;

export type CopyButtonProps = Infer<typeof copyButtonProps>;

export const copyButtonProblems = (props: CopyButtonProps): string[] =>
  emptyText(props, ['label', 'done', 'error', 'errorLabel']);
