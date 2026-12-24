import { boolean, defineContract, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { elementIdProblems, emptyText } from '../problems.ts';

export const dialogEvents = ['confirm', 'dismiss'] as const;

export const dialog = defineContract({
  name: 'Dialog',
  group: 'component',
  props: {
    id: string(),
    title: string(),
    text: optional(string()),
    confirmLabel: string(),
    cancelLabel: string(),
    destructive: optional(boolean()),
  },
  fixtures: {
    default: {
      id: 'send-report',
      title: 'Send the report?',
      text: 'The report goes to the 14 stores of the list.',
      confirmLabel: 'Send the report',
      cancelLabel: 'Cancel',
    },
    destructive: {
      id: 'delete-branch',
      title: 'Delete the branch?',
      text: 'The branch has 3 commits that are not merged.',
      confirmLabel: 'Delete the branch',
      cancelLabel: 'Cancel',
      destructive: true,
    },
    long: {
      id: 'delete-branches',
      title: 'Delete each branch that has no open task in the last four weeks?',
      text: 'The list has 14 branches. Each branch has commits that are not merged. You cannot get the commits back after this step.',
      confirmLabel: 'Delete the 14 branches',
      cancelLabel: 'Keep the branches',
      destructive: true,
    },
  },
});

export type DialogProps = PropsOf<typeof dialog>;

export const dialogProblems = problemsOf(dialog.props, (props) => [
  ...elementIdProblems('id', props.id),
  ...emptyText(props, ['title', 'confirmLabel', 'cancelLabel']),
]);
