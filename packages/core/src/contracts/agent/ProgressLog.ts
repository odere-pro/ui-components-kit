import {
  boolean,
  defineContract,
  listOf,
  optional,
  shape,
  string,
  type PropsOf,
} from '../schema.ts';
import { emptyText } from '../problems.ts';
import { agentState, agentStates, stateLabels } from './states.ts';

const call = { tool: 'read_file', input: 'src/report.ts', output: '42 lines' };

const words = { stateLabels, callLabels: { input: 'Input', output: 'Output' } };

export const progressLog = defineContract({
  name: 'ProgressLog',
  group: 'component',
  props: {
    label: string(),
    state: agentState(),
    open: optional(boolean()),
    steps: listOf(
      shape({
        id: string(),
        title: string(),
        state: agentState(),
        call: optional(
          shape({
            tool: string(),
            input: string(),
            output: optional(string()),
            outputIsCode: optional(boolean()),
          }),
        ),
      }),
    ),
    stateLabels: shape({
      working: string(),
      'waiting-for-input': string(),
      error: string(),
      done: string(),
    }),
    callLabels: shape({ input: string(), output: string() }),
  },
  fixtures: {
    default: {
      ...words,
      label: '2 steps',
      state: 'working',
      steps: [
        { id: 's1', title: 'Read the report', state: 'done', call },
        { id: 's2', title: 'Count the open orders', state: 'working' },
      ],
    },
    open: {
      ...words,
      label: '2 steps',
      state: 'working',
      open: true,
      steps: [
        { id: 's1', title: 'Read the report', state: 'done', call },
        {
          id: 's2',
          title: 'Count the open orders',
          state: 'working',
          call: { tool: 'count_rows', input: 'data/orders.csv' },
        },
      ],
    },
    working: {
      ...words,
      label: '2 steps',
      state: 'working',
      steps: [
        { id: 's1', title: 'Read the report', state: 'done', call },
        { id: 's2', title: 'Count the open orders', state: 'working' },
      ],
    },
    waitingForInput: {
      ...words,
      label: '2 steps',
      state: 'waiting-for-input',
      open: true,
      steps: [
        { id: 's1', title: 'Read the report', state: 'done', call },
        { id: 's2', title: 'Ask which week to count', state: 'waiting-for-input' },
      ],
    },
    error: {
      ...words,
      label: '2 steps',
      state: 'error',
      open: true,
      steps: [
        { id: 's1', title: 'Read the report', state: 'done', call },
        {
          id: 's2',
          title: 'Open the order list',
          state: 'error',
          call: { tool: 'read_file', input: 'data/orders.csv' },
        },
      ],
    },
    done: {
      ...words,
      label: '2 steps',
      state: 'done',
      steps: [
        { id: 's1', title: 'Read the report', state: 'done', call },
        { id: 's2', title: 'Count the open orders', state: 'done' },
      ],
    },
    long: {
      ...words,
      label: '12 steps',
      state: 'working',
      open: true,
      steps: Array.from({ length: 12 }, (_, i) => ({
        id: `s${i + 1}`,
        title: `Step ${i + 1} with a long title that tells what the agent does now`,
        state: i < 11 ? ('done' as const) : ('working' as const),
      })),
    },
  },
});

export type ProgressLogProps = PropsOf<typeof progressLog>;

export const progressLogProblems = (props: ProgressLogProps): string[] => [
  ...emptyText(props, ['label']),
  ...emptyText(props.stateLabels, agentStates, 'stateLabels.'),
  ...emptyText(props.callLabels, ['input', 'output'], 'callLabels.'),
];
