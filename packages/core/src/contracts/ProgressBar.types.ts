import { number, oneOf, optional, string, type Infer, type Shape } from './schema.ts';
import { problemsOf } from './given.ts';
import { emptyText } from './problems.ts';

export const progressBarProps = {
  value: number(),
  label: string(),
  text: string(),
  max: optional(number()),
  template: optional(string()),
  detail: optional(string()),
  detailTemplate: optional(string()),
  detailStart: optional(string()),
  variant: optional(oneOf(['plain', 'dotted'], 'plain')),
} satisfies Shape;

export type ProgressBarProps = Infer<typeof progressBarProps>;

export const progressBarProblems = problemsOf(progressBarProps, (props) => {
  const problems = emptyText(props, ['label', 'text']);
  if (props.detailStart !== undefined && props.detailTemplate === undefined)
    problems.push('detailStart: it needs a detailTemplate');
  const max = props.max ?? 100;
  if (!(max > 0)) problems.push(`max: ${max} is not above 0`);
  if (Number.isNaN(props.value)) problems.push('value: NaN is not a number');
  return problems;
});
