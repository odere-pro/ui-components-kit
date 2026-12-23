import { boolean, oneOf, optional, string, type Infer, type Shape } from './schema.ts';
import { emptyText } from './problems.ts';

export const buttonProps = {
  label: string(),
  variant: optional(oneOf(['plain', 'chip'], 'plain')),
  seal: optional(boolean()),
  large: optional(boolean()),
  iconAlone: optional(boolean()),
  pressed: optional(boolean()),
  disabled: optional(boolean()),
  value: optional(string()),
  describedBy: optional(string()),
  current: optional(boolean()),
  hidden: optional(boolean()),
} satisfies Shape;

export type ButtonProps = Infer<typeof buttonProps>;

export const buttonProblems = (props: ButtonProps): string[] => {
  const problems = emptyText(props, ['label']);
  if (props.seal === true && props.variant === 'chip')
    problems.push('seal: only a plain Button takes the seal look');
  if (props.seal === true && props.pressed !== undefined)
    problems.push('seal: a seal Button is never a toggle, so it takes no pressed value');
  if (props.current === true && props.pressed !== undefined)
    problems.push('current: a current Button is not a toggle, so it takes no pressed value');
  if (props.current === true && props.seal === true)
    problems.push('current: a current Button is an item in a list, never the seal Button');
  if (props.describedBy !== undefined && props.describedBy.trim() === '')
    problems.push('describedBy: give the id of one element or more');
  return problems;
};
