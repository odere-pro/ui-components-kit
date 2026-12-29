export const diffTexts = {
  accept: 'Accept',
  reject: 'Reject',
  acceptAll: 'Accept all',
  undo: 'Undo',
  accepted: 'Accepted',
  rejected: 'Rejected',
  allAccepted: 'All changes accepted',
  undone: 'Undone',
  removed: 'Removed',
  added: 'Added',
  count: '{reviewed} of {total} changes reviewed',
};

export const reportHunks = [
  {
    id: 'total',
    lines: [
      { change: 'removed' as const, text: '  return orders.length;' },
      { change: 'added' as const, text: '  return orders.filter(isOpen).length;' },
    ],
  },
];

export const testHunks = [
  {
    id: 'test',
    lines: [
      { change: 'same' as const, text: "test('counts open orders', () => {" },
      { change: 'added' as const, text: '  expect(total(week)).toBe(38);' },
      { change: 'same' as const, text: '});' },
    ],
  },
];

export const reviewFiles = [
  { file: 'src/report.ts', added: 1, removed: 1, hunks: reportHunks },
  { file: 'src/report.test.ts', added: 1, removed: 0, hunks: testHunks },
];

export const taskTexts = {
  age: 'Age',
  agent: 'Agent',
  branch: 'Branch',
  diffSize: 'Diff size',
  added: 'Added',
  removed: 'Removed',
  filesChanged: 'in {count} files',
};

export const summaryTexts = {
  filesRead: '{count} files read',
  filesChanged: '{count} file changed',
  commands: '{count} command',
};

export const events = [
  ['Composer', 'send', 'The text, in event.detail.text', 'Add the ChatBubble and start the agent'],
  ['Composer', 'stop', 'Nothing', 'Stop the agent and keep the steps that are done'],
  ['Composer', 'attach', 'Nothing', 'Open your file picker'],
  ['ErrorNote', 'retry', 'Nothing', 'Run the same step again'],
  ['ChangePreview', 'apply or discard', 'Nothing', 'Write the file, or forget the change'],
  [
    'InlineDiff',
    'accept, reject or undo',
    'The id of the change, in event.detail.id',
    'Save the decision',
  ],
  ['InlineDiff', 'acceptAll', 'Nothing', 'Accept each change that waits'],
  [
    'WorkSummary',
    'summaryToggle',
    'Open or closed, in event.detail.open',
    'Show or hide the ProgressLog',
  ],
  ['TaskCard', 'review', 'Nothing', 'Open the ReviewPanel of the task'],
  [
    'ReviewPanel',
    'showFile',
    'The file name, in event.detail.file',
    'Show the InlineDiff of that file',
  ],
  ['ReviewPanel', 'commit', 'Nothing', 'Commit the accepted changes'],
];
