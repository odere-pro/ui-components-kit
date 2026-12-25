import type { AgentStateName, ProgressLogProps } from '@odere-pro/ui-components-kit-core';

export const agent = 'agent-2';
export const runTime = '1 min 1 s';

export const stateLabels = {
  working: 'Working',
  'waiting-for-input': 'Waiting for input',
  error: 'Error',
  done: 'Done',
} as const;

export const callLabels = { input: 'Input', output: 'Output' };

type LogStep = ProgressLogProps['steps'][number];

const read = (state: AgentStateName): LogStep => ({
  id: 'read',
  title: 'Read the report',
  state,
  command: 'src/report.ts',
  duration: '0:04',
  call: {
    tool: 'read_file',
    input: 'src/report.ts',
    ...(state === 'done' ? { output: '42 lines' } : {}),
  },
});

const count = (state: AgentStateName): LogStep => ({
  id: 'count',
  title: 'Count the orders of last week',
  state,
  command: 'data/orders.csv',
  duration: '0:09',
  call: {
    tool: 'count_rows',
    input: 'data/orders.csv',
    ...(state === 'done' ? { output: '58 rows: 38 open, 17 closed, 3 on hold' } : {}),
  },
});

const ask = (state: AgentStateName): LogStep => ({
  id: 'ask',
  title: 'Ask about the orders on hold',
  state,
});

const compare = (state: AgentStateName): LogStep => ({
  id: 'compare',
  title: 'Compare with last month',
  state,
  command: 'data/archive.csv',
  duration: state === 'error' ? '0:30' : '0:06',
  call: {
    tool: 'read_file',
    input: 'data/archive.csv',
    ...(state === 'error' ? { output: 'The file server did not answer in 30 s' } : {}),
    ...(state === 'done' ? { output: '4 weeks' } : {}),
  },
});

const plan = (state: AgentStateName): LogStep => ({
  id: 'plan',
  title: 'Plan the change',
  state,
  command: 'src/report.ts',
  duration: '0:12',
});

export interface CaseLog {
  from: number;
  to: number;
  state: AgentStateName;
  steps: LogStep[];
  openFirst?: boolean;
}

export const firstLogs: readonly CaseLog[] = [
  { from: 2, to: 2, state: 'working', steps: [read('working')] },
  { from: 3, to: 3, state: 'working', steps: [read('done'), count('working')], openFirst: true },
  {
    from: 4,
    to: 4,
    state: 'waiting-for-input',
    steps: [read('done'), count('done'), ask('waiting-for-input')],
  },
  { from: 5, to: 9, state: 'done', steps: [read('done'), count('done'), ask('done')] },
];

export const secondLogs: readonly CaseLog[] = [
  { from: 5, to: 5, state: 'working', steps: [compare('working')] },
  { from: 6, to: 6, state: 'error', steps: [compare('error')], openFirst: true },
  { from: 7, to: 7, state: 'working', steps: [compare('done'), plan('working')] },
  {
    from: 8,
    to: 8,
    state: 'waiting-for-input',
    steps: [compare('done'), plan('waiting-for-input')],
  },
  { from: 9, to: 9, state: 'done', steps: [compare('done'), plan('done')] },
];

export const allSteps: LogStep[] = [
  read('done'),
  count('done'),
  ask('done'),
  compare('done'),
  plan('done'),
];

export const messages: Readonly<Record<number, string>> = {
  1: 'The weekly report counts closed orders too. Count only the open orders.',
  4: 'No. An order on hold is not open.',
};

export const workingTexts: Readonly<Record<number, string>> = {
  2: `${agent} reads the report`,
  3: `${agent} counts the orders`,
  5: `${agent} compares the numbers`,
  7: `${agent} plans the change`,
};

export const diffLines = [
  { change: 'same' as const, text: 'export function total(orders) {' },
  { change: 'removed' as const, text: '  return orders.length;' },
  { change: 'added' as const, text: '  return orders.filter(isOpen).length;' },
  { change: 'same' as const, text: '}' },
];
