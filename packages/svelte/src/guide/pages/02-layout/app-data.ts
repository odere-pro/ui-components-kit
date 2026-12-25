import type {
  AgentStateName,
  AppNavProps,
  ChangePreviewProps,
  ErrorNoteProps,
  ProgressLogProps,
} from '@odere-pro/ui-components-kit-core';

export const views = ['works', 'waits'] as const;
export type View = (typeof views)[number];

export const pages: AppNavProps['items'] = [
  { label: 'Tasks', href: '#tasks', icon: 'text_bullet_list_ltr' },
  { label: 'Runs', href: '#runs', icon: 'play', current: true },
  { label: 'Agents', href: '#agents', icon: 'bot' },
  { label: 'Docs', href: '#docs', icon: 'document' },
  { label: 'Settings', href: '#settings', icon: 'settings' },
];

export const tiles = [
  { name: 'Runs', value: '2,140' },
  { name: 'Median', value: '1.2 s' },
  { name: 'Errors', value: '1' },
  { name: 'Agents', value: '4' },
];

export const sessionsOf = (view: View): string =>
  [
    'Session,State,Age',
    view === 'works'
      ? 'Rename the moved file,Working,1 min'
      : 'Rename the moved file,Waiting for input,1 min',
    'Fix the flaky link check,Done,14 min',
    'Move the docs to the new folder,Error,3 h',
    'Update the icon set,Done,1 d',
  ].join('\n');

export const sessionStates: Record<string, AgentStateName> = {
  Working: 'working',
  'Waiting for input': 'waiting-for-input',
  Error: 'error',
  Done: 'done',
};

export const note: ErrorNoteProps = {
  errorLabel: 'Error.',
  message: 'The docs move stopped at step 4 of 7.',
  detail: 'A file with the same name exists. Nothing was written over.',
  buttonLabel: 'Open the log',
};

export const workingText = 'agent-2 renames the file';

const stateLabels: ProgressLogProps['stateLabels'] = {
  working: 'Working',
  'waiting-for-input': 'Waiting for input',
  error: 'Error',
  done: 'Done',
};

export const log: ProgressLogProps = {
  label: 'Steps of agent-2',
  state: 'working',
  open: true,
  stateLabels,
  callLabels: { input: 'Input', output: 'Output' },
  steps: [
    { id: 'read', title: 'Read the 2 files', state: 'done', duration: '0:04' },
    { id: 'compare', title: 'Compare the names', state: 'done', duration: '0:02' },
    { id: 'rename', title: 'Rename the new file', state: 'working', duration: '0:09' },
  ],
};

export const change: ChangePreviewProps = {
  title: 'move.ts: use a free name',
  lines: [
    { change: 'same', text: "const folder = 'pages'" },
    { change: 'removed', text: "const name = 'start.md'" },
    { change: 'added', text: "const name = 'start-2.md'" },
  ],
  applyLabel: 'Apply',
  discardLabel: 'Discard',
  acceptedText: 'Applied',
  rejectedText: 'Discarded',
  removedText: 'Removed',
  addedText: 'Added',
  agentLine: {
    label: 'Agent',
    stateLabels,
    time: '12.4 s',
  },
};
