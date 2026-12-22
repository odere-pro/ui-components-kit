import { number, optional, string, type Infer, type Shape } from './schema.ts';

export const progressBarProps = {
  value: number(),
  label: string(),
  text: string(),
  max: optional(number()),
  template: optional(string()),
} satisfies Shape;

export type ProgressBarProps = Infer<typeof progressBarProps>;

export const progressBarProblems = (props: ProgressBarProps): string[] => {
  const problems: string[] = [];
  const max = props.max ?? 100;
  if (props.label.trim() === '') problems.push('label: the label is empty');
  if (props.text.trim() === '') problems.push('text: the value text is empty');
  if (!(max > 0)) problems.push(`max: ${max} is not above 0`);
  if (Number.isNaN(props.value)) problems.push('value: NaN is not a number');
  return problems;
};
