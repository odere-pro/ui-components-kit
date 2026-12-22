import { defineContract, number, string, type PropsOf } from '../schema.ts';
import { agentState, stateLabels } from './states.ts';

const card = {
  title: 'Count only the open orders',
  age: '4 min',
  branch: 'open-orders',
  added: 16,
  removed: 1,
  openLabel: 'Open the review',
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
