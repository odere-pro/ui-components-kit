import { boolean, optional, string, type Infer, type Shape } from './schema.ts';
import { emptyText } from './problems.ts';

export const linkProps = {
  href: string(),
  label: string(),
  current: optional(boolean()),
  external: optional(boolean()),
  externalHint: optional(string()),
} satisfies Shape;

export type LinkProps = Infer<typeof linkProps>;

export const linkProblems = (props: LinkProps): string[] => {
  const problems = emptyText(props, ['href', 'label']);
  if (props.external === true && (props.externalHint ?? '').trim() === '')
    problems.push('externalHint: an external Link needs the new tab text');
  return problems;
};
