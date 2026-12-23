import {
  boolean,
  defineContract,
  listOf,
  mayBeEmpty,
  optional,
  shape,
  string,
  type PropsOf,
} from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText } from '../problems.ts';
import { agentState, agentStates, stateLabels } from './states.ts';

const call = { tool: 'read_file', input: 'src/report.ts', output: '42 lines' };

const read = {
  id: 's1',
  title: 'Read the report',
  state: 'done',
  command: 'src/report.ts',
  duration: '0:04',
  call,
} as const;

const count = {
  id: 's2',
  title: 'Count the open orders',
  state: 'working',
  command: 'data/orders.csv',
  duration: '0:09',
} as const;

const words = { stateLabels, callLabels: { input: 'Input', output: 'Output' } };

export const progressLog = defineContract({
  name: 'ProgressLog',
  group: 'component',
  props: {
    label: string(),
    state: agentState(),
    open: optional(boolean()),
    steps: mayBeEmpty(
      listOf(
        shape({
          id: string(),
          title: string(),
          state: agentState(),
          command: optional(string()),
          duration: optional(string()),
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
      'the agent has no step yet',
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
      steps: [read, count],
    },
    open: {
      ...words,
      label: '2 steps',
      state: 'working',
      open: true,
      steps: [read, { ...count, call: { tool: 'count_rows', input: 'data/orders.csv' } }],
    },
    working: {
      ...words,
      label: '2 steps',
      state: 'working',
      steps: [read, count],
    },
    waitingForInput: {
      ...words,
      label: '2 steps',
      state: 'waiting-for-input',
      open: true,
      steps: [read, { id: 's2', title: 'Ask which week to count', state: 'waiting-for-input' }],
    },
    error: {
      ...words,
      label: '2 steps',
      state: 'error',
      open: true,
      steps: [
        read,
        {
          id: 's2',
          title: 'Open the order list',
          state: 'error',
          command: 'data/orders.csv',
          duration: '0:01',
          call: { tool: 'read_file', input: 'data/orders.csv' },
        },
      ],
    },
    done: {
      ...words,
      label: '2 steps',
      state: 'done',
      steps: [read, { ...count, state: 'done' }],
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
        command: `src/reports/week-${i + 1}.ts`,
        duration: `0:${String(i + 1).padStart(2, '0')}`,
      })),
    },
  },
});

export type ProgressLogProps = PropsOf<typeof progressLog>;

export const progressLogProblems = problemsOf(progressLog.props, (props) => [
  ...emptyText(props, ['label']),
  ...props.steps.flatMap((step, i) => emptyText(step, ['title'], `steps[${i}].`)),
  ...emptyText(props.stateLabels, agentStates, 'stateLabels.'),
  ...emptyText(props.callLabels, ['input', 'output'], 'callLabels.'),
]);
