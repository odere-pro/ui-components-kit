import type { ChangePreviewProps } from '@odere-pro/core';

export const leadText = 'Four agents ran this week. One waits for your review.';

const base = 'Sample data';

export const tiles = [
  { name: 'Runs', value: '2,140', detail: 'This week', base },
  { name: 'Median', value: '1.2 s', detail: 'This week', base },
  { name: 'Errors', value: '1', detail: 'This week', base },
  { name: 'Agents', value: '4', detail: 'This week', base },
];

export const sessions = [
  'Session,State,Branch,Age',
  'Raise the runner timeout,working,agent/timeout,2 min',
  'Fix the flaky link check,waiting for input,agent/flaky,14 min',
  'Move the docs to the new folder,error,agent/docs,3 h',
  'Update the icon set,done,agent/icons,1 d',
].join('\n');

export const phoneSessions = [
  'Session,State,Age',
  'Raise the runner timeout,working,2 min',
  'Fix the flaky link check,waiting,14 min',
  'Move the docs to the new folder,error,3 h',
  'Update the icon set,done,1 d',
].join('\n');

export const stateTones = {
  working: 'neutral',
  waiting: 'warn',
  'waiting for input': 'warn',
  error: 'fail',
  done: 'pass',
} as const;

export const change: ChangePreviewProps = {
  title: 'runner.ts: raise the timeout',
  file: 'runner.ts',
  lines: [
    { change: 'same', text: 'const limit = 20' },
    { change: 'removed', text: 'const timeout = 30' },
    { change: 'added', text: 'const timeout = 55' },
  ],
  applyLabel: 'Accept change',
  discardLabel: 'Reject',
  acceptedText: 'Accepted',
  rejectedText: 'Rejected',
  removedText: 'Removed',
  addedText: 'Added',
};
