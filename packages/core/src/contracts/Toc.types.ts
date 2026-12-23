import { listOf, shape, string, type Infer, type Shape } from './schema.ts';
import { emptyText, linkListProblems } from './problems.ts';

export const tocProps = {
  part: string(),
  label: string(),
  items: listOf(shape({ id: string(), label: string() })),
} satisfies Shape;

export type TocProps = Infer<typeof tocProps>;

export const tocProblems = (props: TocProps): string[] => [
  ...emptyText(props, ['part', 'label']),
  ...linkListProblems('items', 'section', props.items),
];
