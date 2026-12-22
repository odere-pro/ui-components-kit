import { boolean, oneOf, optional, string, type Infer, type Shape } from './schema.ts';

export const buttonProps = {
  label: string(),
  variant: optional(oneOf(['plain', 'chip'], 'plain')),
  seal: optional(boolean()),
  large: optional(boolean()),
  pressed: optional(boolean()),
  disabled: optional(boolean()),
  value: optional(string()),
} satisfies Shape;

export type ButtonProps = Infer<typeof buttonProps>;

export const buttonProblems = (props: ButtonProps): string[] => {
  const problems: string[] = [];
  if (props.label.trim() === '') problems.push('label: the text label is empty');
  if (props.seal === true && props.variant === 'chip')
    problems.push('seal: only a plain Button takes the seal look');
  if (props.seal === true && props.pressed !== undefined)
    problems.push('seal: a seal Button is never a toggle, so it takes no pressed value');
  return problems;
};
