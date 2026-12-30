import { defineContract, number, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText } from '../problems.ts';

export const composerEvents = ['send', 'stop', 'attach'] as const;

export const composer = defineContract({
  name: 'Composer',
  group: 'component',
  props: {
    label: string(),
    placeholder: optional(string()),
    sendLabel: string(),
    stopLabel: optional(string()),
    attachLabel: optional(string()),
    working: optional(string()),
    maxLength: optional(number()),
    limitLabel: optional(string()),
  },
  fixtures: {
    default: {
      label: 'Reply to the agent',
      placeholder: 'Reply to the agent',
      sendLabel: 'Send',
      attachLabel: 'Attach a file',
    },
    working: {
      label: 'Reply to the agent',
      placeholder: 'Reply to the agent',
      sendLabel: 'Send',
      stopLabel: 'Stop the agent',
      working: 'agent-2 is writing a reply',
    },
    limit: {
      label: 'Reply to the agent',
      placeholder: 'Reply to the agent',
      sendLabel: 'Send',
      maxLength: 40,
      limitLabel: 'A message has 40 characters or less.',
    },
    long: {
      label: 'Reply to the agent with the next step of the weekly report',
      placeholder: 'Reply to the agent with the next step of the weekly report',
      sendLabel: 'Send',
      working: 'agent-2 reads the orders of each store and compares them with the week before',
    },
  },
});

export type ComposerProps = PropsOf<typeof composer>;

export const composerProblems = problemsOf(composer.props, (props) => {
  const problems = emptyText(props, ['label', 'sendLabel']);
  const { maxLength, limitLabel } = props;
  if (maxLength !== undefined && !(Number.isInteger(maxLength) && maxLength > 0))
    problems.push(`maxLength: ${maxLength} is not a whole number above 0`);
  if (maxLength !== undefined && limitLabel === undefined)
    problems.push('maxLength: a text limit needs limitLabel, so the user knows why the text stops');
  if (limitLabel !== undefined && maxLength === undefined)
    problems.push('limitLabel: there is no maxLength');
  return problems;
});
