import {
  boolean,
  oneOf,
  optional,
  string,
  type Infer,
  type InferGiven,
  type Shape,
} from './schema.ts';
import { problemsOf } from './given.ts';
import { emptyText } from './problems.ts';

export const buttonProps = {
  label: string(),
  variant: optional(oneOf(['plain', 'chip'], 'plain')),
  seal: optional(boolean()),
  large: optional(boolean()),
  submit: optional(boolean()),
  sending: optional(boolean()),
  sendingLabel: optional(string()),
  iconAlone: optional(boolean()),
  pressed: optional(boolean()),
  disabled: optional(boolean()),
  value: optional(string()),
  describedBy: optional(string()),
  current: optional(boolean()),
  hidden: optional(boolean()),
} satisfies Shape;

export type ButtonProps = Infer<typeof buttonProps>;

const submitProblems = (props: InferGiven<typeof buttonProps>): string[] => {
  if (props.submit !== true) return [];
  const problems: string[] = [];
  if (props.variant === 'chip') problems.push('submit: only a plain Button submits a form');
  if (props.pressed !== undefined)
    problems.push('submit: a submit Button is not a toggle, so it takes no pressed value');
  if (props.current === true)
    problems.push('submit: a submit Button is not an item in a list, so it is never current');
  return problems;
};

const sendingProblems = (props: InferGiven<typeof buttonProps>): string[] => {
  if (props.sendingLabel === undefined)
    return props.sending === true ? ['sending: a Button that sends needs a sendingLabel'] : [];
  const problems: string[] = [];
  if (props.variant === 'chip') problems.push('sendingLabel: only a plain Button sends');
  if (props.pressed !== undefined)
    problems.push(
      'sendingLabel: a Button that sends is not a toggle, so it takes no pressed value',
    );
  if (props.iconAlone === true)
    problems.push('sendingLabel: an icon alone cannot show the words, so show the label');
  return problems;
};

export const buttonProblems = problemsOf(buttonProps, (props) => {
  const problems = emptyText(props, ['label']);
  if (props.seal === true && props.variant === 'chip')
    problems.push('seal: only a plain Button takes the seal look');
  if (props.seal === true && props.pressed !== undefined)
    problems.push('seal: a seal Button is never a toggle, so it takes no pressed value');
  if (props.current === true && props.pressed !== undefined)
    problems.push('current: a current Button is not a toggle, so it takes no pressed value');
  if (props.current === true && props.seal === true)
    problems.push('current: a current Button is an item in a list, never the seal Button');
  return [...problems, ...submitProblems(props), ...sendingProblems(props)];
});
