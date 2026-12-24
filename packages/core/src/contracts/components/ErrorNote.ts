import { defineContract, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText } from '../problems.ts';

export const errorNote = defineContract({
  name: 'ErrorNote',
  group: 'component',
  props: {
    errorLabel: string(),
    message: string(),
    detail: optional(string()),
    buttonLabel: optional(string()),
  },
  fixtures: {
    default: {
      errorLabel: 'Error.',
      message: 'The run stopped because the database did not answer. Start the run again.',
      detail: 'Step 3 of 5, at 14:02',
      buttonLabel: 'Run again',
    },
    messageOnly: {
      errorLabel: 'Error.',
      message: 'The list did not load. Check the network and open the page again.',
    },
    long: {
      errorLabel: 'Error.',
      message:
        'The agent stopped because the 14 files of the weekly report changed after it read them. Accept the new files, then start the run again from step 3.',
      detail:
        'Step 3 of 5, at 14:02, on the branch a-branch-with-a-long-name-for-the-weekly-report',
      buttonLabel: 'Start again from step 3',
    },
  },
});

export type ErrorNoteProps = PropsOf<typeof errorNote>;

export const errorNoteEvents = ['retry'] as const;

export const errorNoteProblems = problemsOf(errorNote.props, (props) =>
  emptyText(props, ['errorLabel', 'message']),
);
