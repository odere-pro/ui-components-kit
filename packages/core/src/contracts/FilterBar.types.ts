import { listOf, mayBeEmpty, shape, string, type Infer, type Shape } from './schema.ts';
import { problemsOf } from './given.ts';
import { elementIdProblems, emptyText } from './problems.ts';

export const filterBarProps = {
  table: string(),
  label: string(),
  count: string(),
  filters: listOf(
    shape({ value: mayBeEmpty(string(), 'the chip that shows all rows'), label: string() }),
  ),
} satisfies Shape;

export type FilterBarProps = Infer<typeof filterBarProps>;

export const filterBarProblems = problemsOf(filterBarProps, (props) => {
  const problems = [
    ...elementIdProblems('table', props.table),
    ...emptyText(props, ['label', 'count']),
  ];
  if (props.count.trim() !== '' && !props.count.includes('{caption}'))
    problems.push('count: the text has no {caption}, so 2 FilterBars on one page read the same');
  const [first] = props.filters;
  if (first === undefined) problems.push('filters: the list has no chip');
  else if (first.value !== '')
    problems.push('filters: the value of the first chip is not "", so no chip shows all rows');
  const seen = new Set<string>();
  for (const { value } of props.filters) {
    if (seen.has(value)) problems.push(`filters: 2 chips have the value "${value}"`);
    seen.add(value);
    if (/\s/.test(value))
      problems.push(`filters: the value "${value}" holds a space, so no row can match it`);
  }
  return problems;
});
