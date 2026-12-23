import { mayBeEmpty, oneOf, shape, string } from '../schema.ts';

export const agentStates = ['working', 'waiting-for-input', 'error', 'done'] as const;

export type AgentStateName = (typeof agentStates)[number];

export const agentState = () => oneOf(agentStates);

export const diffChanges = ['same', 'added', 'removed'] as const;

export const diffLine = () =>
  shape({ change: oneOf(diffChanges), text: mayBeEmpty(string(), 'an empty line') });

export const stateLabels: Record<AgentStateName, string> = {
  working: 'Working',
  'waiting-for-input': 'Waiting for input',
  error: 'Error',
  done: 'Done',
};
