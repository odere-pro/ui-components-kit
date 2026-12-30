import { boolean, number, oneOf, optional, string, type Infer, type Shape } from './schema.ts';
import { problemsOf } from './given.ts';
import { emptyText } from './problems.ts';

export const progressBarProps = {
  value: optional(number()),
  label: string(),
  text: string(),
  max: optional(number()),
  indeterminate: optional(boolean()),
  stopLabel: optional(string()),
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
  if (props.indeterminate === true && props.template !== undefined)
    problems.push('indeterminate: a bar that follows the scroll has a known end');
  if (props.indeterminate !== true && props.value === undefined)
    problems.push('value: a bar with a known end needs a number');
  return problems;
});

export const progressBarEvents = ['stop'] as const;
