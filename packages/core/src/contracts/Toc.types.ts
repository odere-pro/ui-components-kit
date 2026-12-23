import { listOf, shape, string, type Infer, type Shape } from './schema.ts';
import { problemsOf } from './given.ts';
import { emptyText, linkListProblems } from './problems.ts';

export const tocProps = {
  part: string(),
  label: string(),
  items: listOf(shape({ id: string(), label: string() })),
} satisfies Shape;

export type TocProps = Infer<typeof tocProps>;

export const tocProblems = problemsOf(tocProps, (props) => [
  ...emptyText(props, ['part', 'label']),
  ...linkListProblems('items', 'section', props.items),
]);
