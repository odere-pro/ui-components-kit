import { listOf, optional, shape, string, type Infer, type Shape } from './schema.ts';
import { problemsOf } from './given.ts';
import { emptyText, linkListProblems } from './problems.ts';

export const tocProps = {
  part: string(),
  label: string(),
  items: listOf(shape({ id: string(), label: string(), number: optional(string()) })),
} satisfies Shape;

export type TocProps = Infer<typeof tocProps>;

export const tocProblems = problemsOf(tocProps, (props) => [
  ...emptyText(props, ['part', 'label']),
  ...linkListProblems('items', 'section', props.items),
]);

export const tocText = ({ label, number }: { label: string; number?: string }): string =>
  number === undefined ? label : `${number} ${label}`;
