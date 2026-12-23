import type { AgentStateName, ChangePreviewProps, ErrorNoteProps } from '@odere-pro/core';

export const appPages = [
  { label: 'Tasks', href: '#tasks', icon: 'text_bullet_list_ltr' },
  { label: 'Runs', href: '#runs', icon: 'play', current: true },
  { label: 'Agents', href: '#agents', icon: 'bot' },
  { label: 'Docs', href: '#docs', icon: 'document' },
  { label: 'Settings', href: '#settings', icon: 'settings' },
];

export const leadText = 'Four agents ran this week. One waits for your review.';

export const tiles = [
  { name: 'Runs', value: '2,140' },
  { name: 'Median', value: '1.2 s' },
  { name: 'Errors', value: '1' },
  { name: 'Agents', value: '4' },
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

export const sessionStates: Record<string, AgentStateName> = {
  working: 'working',
  waiting: 'waiting-for-input',
  'waiting for input': 'waiting-for-input',
  error: 'error',
  done: 'done',
};

export const note: ErrorNoteProps = {
  errorLabel: 'Error.',
  message: 'The docs move stopped at step 4 of 7.',
  detail: 'A file with the same name exists. Nothing was written over.',
  buttonLabel: 'Open the log',
};

export const change: ChangePreviewProps = {
  title: 'runner.ts: raise the timeout',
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
  agentLine: {
    label: 'Agent',
    stateLabels: { 'waiting-for-input': 'waiting for input', done: 'done' },
    time: '12.4 s',
  },
};
