import { boolean, optional, string, type Infer, type Shape } from './schema.ts';
import { problemsOf } from './given.ts';
import { emptyText } from './problems.ts';

export const linkProps = {
  href: string(),
  label: string(),
  current: optional(boolean()),
  external: optional(boolean()),
  externalHint: optional(string()),
} satisfies Shape;

export type LinkProps = Infer<typeof linkProps>;

export const linkProblems = problemsOf(linkProps, (props) => emptyText(props, ['href', 'label']));
