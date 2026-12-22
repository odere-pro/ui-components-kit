import { number, oneOf, optional, string, type Infer, type Shape } from './schema.ts';
import { emptyText } from './problems.ts';

export const progressBarProps = {
  value: number(),
  label: string(),
  text: string(),
  max: optional(number()),
  template: optional(string()),
  detail: optional(string()),
  detailTemplate: optional(string()),
  variant: optional(oneOf(['plain', 'dotted'], 'plain')),
} satisfies Shape;

export type ProgressBarProps = Infer<typeof progressBarProps>;

export const progressBarProblems = (props: ProgressBarProps): string[] => {
  const problems = emptyText(props, ['label', 'text', 'detail', 'detailTemplate']);
  if (props.detailTemplate !== undefined && props.detail === undefined)
    problems.push('detailTemplate: there is no detail to show before the script runs');
  const max = props.max ?? 100;
  if (!(max > 0)) problems.push(`max: ${max} is not above 0`);
  if (Number.isNaN(props.value)) problems.push('value: NaN is not a number');
  return problems;
};
