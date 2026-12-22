import { defineContract, number, shape, string, type PropsOf } from '../schema.ts';
import { countProblems, emptyText } from '../problems.ts';
import { agentState, stateLabels } from './states.ts';

const card = {
  title: 'Count only the open orders',
  age: '4 min',
  branch: 'open-orders',
  added: 16,
  removed: 1,
  openLabel: 'Open the review',
  texts: {
    age: 'Age',
    branch: 'Branch',
    diffSize: 'Diff size',
    added: 'Added',
    removed: 'Removed',
  },
};

export const taskCard = defineContract({
  name: 'TaskCard',
  group: 'component',
  props: {
    title: string(),
    state: agentState(),
    stateLabel: string(),
    age: string(),
    branch: string(),
    added: number(),
    removed: number(),
    openLabel: string(),
    texts: shape({
      age: string(),
      branch: string(),
      diffSize: string(),
      added: string(),
      removed: string(),
    }),
  },
  fixtures: {
    default: { ...card, state: 'working', stateLabel: stateLabels.working },
    working: { ...card, state: 'working', stateLabel: stateLabels.working },
    waitingForInput: {
      ...card,
      state: 'waiting-for-input',
      stateLabel: stateLabels['waiting-for-input'],
    },
    error: { ...card, state: 'error', stateLabel: stateLabels.error },
    done: { ...card, state: 'done', stateLabel: stateLabels.done },
    long: {
      ...card,
      title: 'Count only the open orders of each store and write the totals into the weekly report',
      branch: 'a-branch-with-a-long-name-for-the-weekly-report-of-each-store',
      added: 1240,
      removed: 318,
      state: 'working',
      stateLabel: stateLabels.working,
    },
  },
});

export type TaskCardProps = PropsOf<typeof taskCard>;

export const taskCardEvents = ['review'] as const;

export const taskCardProblems = (props: TaskCardProps): string[] => [
  ...emptyText(props, ['title', 'stateLabel', 'age', 'branch', 'openLabel']),
  ...emptyText(props.texts, ['age', 'branch', 'diffSize', 'added', 'removed'], 'texts.'),
  ...countProblems(props, ['added', 'removed']),
];
