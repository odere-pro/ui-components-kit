import { defineContract, number, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText, headingLevelProblems } from '../problems.ts';

export const card = defineContract({
  name: 'Card',
  group: 'component',
  props: {
    title: string(),
    label: optional(string()),
    text: optional(string()),
    level: optional(number()),
  },
  fixtures: {
    default: {
      label: 'Run 41',
      title: 'Count only the open orders',
      text: 'The agent read 12 files and changed 2 files.',
    },
    titleOnly: { title: 'Count only the open orders' },
    long: {
      label: 'The run of the weekly report',
      title: 'Count only the open orders of each store and write the totals into the weekly report',
      text: 'The agent read 128 files, changed 24 files and ran 6 commands. It asks for a review before it opens the pull request.',
    },
  },
});

export type CardProps = PropsOf<typeof card>;

export const cardProblems = problemsOf(card.props, (props) => [
  ...emptyText(props, ['title']),
  ...headingLevelProblems(props.level),
]);
