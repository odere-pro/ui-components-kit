import { defineContract, oneOf, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText } from '../problems.ts';

export const calloutIcons = ['info', 'check', 'warning', 'error', 'help'] as const;

export const callout = defineContract({
  name: 'Callout',
  group: 'component',
  props: { label: string(), icon: optional(oneOf(calloutIcons, 'info')) },
  fixtures: {
    default: { label: 'Note' },
    info: { label: 'Info', icon: 'info' },
    check: { label: 'Tip', icon: 'check' },
    warning: { label: 'Warning', icon: 'warning' },
    error: { label: 'Danger', icon: 'error' },
    help: { label: 'Question', icon: 'help' },
    long: {
      label: 'Important: a long title that names each step of the order and wraps to a second line',
    },
  },
});

export type CalloutProps = PropsOf<typeof callout>;

export const calloutProblems = problemsOf(callout.props, (props) => {
  const problems = emptyText(props, ['label']);
  if (props.icon !== undefined && !calloutIcons.includes(props.icon))
    problems.push(`icon: ${String(props.icon)} is not one of ${calloutIcons.join(', ')}`);
  return problems;
});
