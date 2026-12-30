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
    confirmLabel: optional(string()),
    cancelLabel: optional(string()),
    closeLabel: optional(string()),
    destructive: optional(boolean()),
    open: optional(boolean()),
    wide: optional(boolean()),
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
    closeLabel: {
      id: 'about-prices',
      title: 'How the prices work',
      text: 'Each price has the tax in it. A store can set its own price for a week.',
      closeLabel: 'Close',
    },
    wide: {
      id: 'about-orders',
      title: 'How an order goes to a store',
      text: 'The van takes the order at 7:00. The store gets a message when the van leaves, and one more when it is 15 minutes away.',
      closeLabel: 'Close',
      wide: true,
    },
    open: {
      id: 'keep-draft',
      title: 'Keep the draft?',
      text: 'You left the order of the store in Lund before you sent it.',
      confirmLabel: 'Keep the draft',
      cancelLabel: 'Leave it',
      open: true,
    },
  },
});

export type DialogProps = PropsOf<typeof dialog>;

const buttonProblems = (props: DialogProps): string[] => {
  const pair = ['confirmLabel', 'cancelLabel'] as const;
  if (props.closeLabel === undefined)
    return pair
      .filter((key) => props[key] === undefined)
      .map((key) => `${key}: a Dialog with no closeLabel needs it`);
  return [
    ...pair
      .filter((key) => props[key] !== undefined)
      .map((key) => `${key}: a Dialog with closeLabel has no other button`),
    ...(props.destructive === true ? ['destructive: a Dialog with closeLabel does no action'] : []),
  ];
};

export const dialogProblems = problemsOf(dialog.props, (props) => [
  ...elementIdProblems('id', props.id),
  ...emptyText(props, ['title']),
  ...buttonProblems(props),
]);
