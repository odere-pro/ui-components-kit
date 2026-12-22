import { defineContract, optional, string, type PropsOf } from '../schema.ts';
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
    long: {
      label: 'Reply to the agent with the next step of the weekly report',
      placeholder: 'Reply to the agent with the next step of the weekly report',
      sendLabel: 'Send',
      working: 'agent-2 reads the orders of each store and compares them with the week before',
    },
  },
});

export type ComposerProps = PropsOf<typeof composer>;

export const composerProblems = (props: ComposerProps): string[] =>
  emptyText(props, ['label', 'placeholder', 'sendLabel', 'stopLabel', 'attachLabel', 'working']);
