import { defineContract, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText } from '../problems.ts';
import { agentState, agentStates, stateLabels } from './states.ts';

const label = 'Agent';

const waiting = {
  label,
  state: 'waiting-for-input',
  stateLabel: stateLabels['waiting-for-input'],
  time: '12.4 s',
} as const;

export const agentLine = defineContract({
  name: 'AgentLine',
  group: 'component',
  props: {
    label: string(),
    state: agentState(),
    stateLabel: string(),
    time: optional(string()),
  },
  fixtures: {
    default: waiting,
    working: { label, state: 'working', stateLabel: stateLabels.working },
    waitingForInput: {
      label,
      state: 'waiting-for-input',
      stateLabel: stateLabels['waiting-for-input'],
    },
    error: { label, state: 'error', stateLabel: stateLabels.error, time: '3.1 s' },
    done: { label, state: 'done', stateLabel: stateLabels.done, time: '42 s' },
    long: {
      label: 'Agent of the weekly report',
      state: 'waiting-for-input',
      stateLabel: 'Waiting for input from the owner of the store',
      time: '1 h 12 min 4 s',
    },
  },
});

export type AgentLineProps = PropsOf<typeof agentLine>;

export const agentLineProblems = problemsOf(agentLine.props, (props) => {
  const problems = emptyText(props, ['label', 'stateLabel']);
  if (!agentStates.includes(props.state))
    problems.push(`state: ${String(props.state)} is not one of ${agentStates.join(', ')}`);
  return problems;
});
