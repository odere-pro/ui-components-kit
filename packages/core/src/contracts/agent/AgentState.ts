import { defineContract, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText } from '../problems.ts';
import { agentState, stateLabels } from './states.ts';

export const agentStateContract = defineContract({
  name: 'AgentState',
  group: 'component',
  props: { state: agentState(), label: string(), step: optional(string()) },
  fixtures: {
    default: { state: 'working', label: stateLabels.working, step: 'Reads the order list' },
    working: { state: 'working', label: stateLabels.working, step: 'Reads the order list' },
    waitingForInput: { state: 'waiting-for-input', label: stateLabels['waiting-for-input'] },
    error: { state: 'error', label: stateLabels.error },
    done: { state: 'done', label: stateLabels.done },
    long: {
      state: 'working',
      label: stateLabels.working,
      step: 'Reads each order of the last week and compares the totals with the report of the store',
    },
  },
});

export type AgentStateProps = PropsOf<typeof agentStateContract>;

export const agentStateProblems = problemsOf(agentStateContract.props, (props) =>
  emptyText(props, ['label']),
);
