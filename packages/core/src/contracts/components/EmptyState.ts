import { boolean, defineContract, number, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText, headingLevelProblems } from '../problems.ts';

const noRuns = {
  title: 'No runs yet',
  text: 'Start a run to see its steps here.',
  buttonLabel: 'Start a run',
};

export const emptyState = defineContract({
  name: 'EmptyState',
  group: 'component',
  props: {
    title: string(),
    text: string(),
    buttonLabel: string(),
    seal: optional(boolean()),
    level: optional(number()),
  },
  fixtures: {
    default: noRuns,
    seal: { ...noRuns, seal: true },
    long: {
      title: 'No open orders match the 3 filters of this list',
      text: 'Clear one of the filters, or choose a longer period, to see the orders of each store again.',
      buttonLabel: 'Clear the filters',
    },
  },
});

export type EmptyStateProps = PropsOf<typeof emptyState>;

export const emptyStateEvents = ['start'] as const;

export const emptyStateProblems = problemsOf(emptyState.props, (props) => [
  ...emptyText(props, ['title', 'text', 'buttonLabel']),
  ...headingLevelProblems(props.level),
]);
