import { listOf, shape, string, type Infer, type Shape } from './schema.ts';
import { emptyText, linkListProblems } from './problems.ts';

export const partNavProps = {
  label: string(),
  parts: listOf(shape({ id: string(), number: string(), label: string() })),
} satisfies Shape;

export type PartNavProps = Infer<typeof partNavProps>;

export const partNavProblems = (props: PartNavProps): string[] => [
  ...emptyText(props, ['label']),
  ...linkListProblems('parts', 'part', props.parts),
  ...props.parts.flatMap(({ id, number }, i) =>
    number === String(i + 1)
      ? []
      : [`parts: the number of "${id}" is "${number}", not its place "${i + 1}" in the list`],
  ),
];
