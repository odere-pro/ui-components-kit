import { defineContract, optional, string, type PropsOf } from '../schema.ts';
import { emptyText } from '../problems.ts';

export const toastEvents = ['action', 'dismiss'] as const;

export const toast = defineContract({
  name: 'Toast',
  group: 'component',
  iconLabels: ['closeLabel'],
  props: {
    message: optional(string()),
    actionLabel: optional(string()),
    closeLabel: string(),
  },
  fixtures: {
    default: { message: 'Run stopped', actionLabel: 'Undo', closeLabel: 'Close' },
    empty: { closeLabel: 'Close' },
    messageOnly: { message: 'Link copied', closeLabel: 'Close' },
    long: {
      message: 'The agent put back the 14 lines of the weekly report that you rejected before',
      actionLabel: 'Undo',
      closeLabel: 'Close',
    },
  },
});

export type ToastProps = PropsOf<typeof toast>;

export const toastProblems = (props: ToastProps): string[] => {
  const problems = emptyText(props, ['message', 'actionLabel', 'closeLabel']);
  if (props.actionLabel !== undefined && props.message === undefined)
    problems.push('actionLabel: an action needs a message');
  return problems;
};
