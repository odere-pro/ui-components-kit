import { cssVariable, pixelsOf, tokenValue } from '../../kit/tokens.ts';

const px = (size: string): string => `${String(pixelsOf(size))} px`;

export const timeOf = (duration: string): string => {
  const milliseconds = Number.parseFloat(tokenValue(duration));
  return milliseconds < 1000 ? `${String(milliseconds)} ms` : `${String(milliseconds / 1000)} s`;
};

export const spaceHead = ['Component', 'At the edge', 'Between blocks', 'Inside a block'];

export const spaceRows = [
  ['Badge', px('space.3'), `${px('space.2')}, mark to word`, 'None'],
  [
    'Button, field',
    px('space.4'),
    `${px('space.3')}, icon to text`,
    `${px('space.2')}, field to help text`,
  ],
  ['Large button', px('space.5'), `${px('space.4')}, icon to text`, 'None'],
  [
    'Card',
    px('space.5'),
    `${px('space.4')}, block to block`,
    `${px('space.3')}, title to text, button to button`,
  ],
  ['Dialog', px('space.6'), `${px('space.5')}, text to buttons`, `${px('space.4')}, title to text`],
];

export const menuItems = [
  { value: 'rename', label: 'Rename', icon: 'edit' },
  { value: 'share', label: 'Share', icon: 'share_ios' },
  { value: 'delete', label: 'Delete', icon: 'delete' },
];

export const runHead = ['Run', 'State', 'Time'];
export const runRows = [
  ['Weekly report', 'Done', '0:42'],
  ['Order check', 'Error', '1:08'],
];
export const runTotal = ['Total', '', '1:50'];
export const runNotesHead = ['Run', 'State', 'What the agent found'];
export const runNotes = [
  ['Weekly report', 'Done', 'No fault'],
  [
    'Order check',
    'Error',
    'The order 2178 has no address, so the agent did not send it. Write the address in the order, and start the check again.',
  ],
];

const words = {
  stateLabels: {
    working: 'Working',
    'waiting-for-input': 'Waiting for input',
    error: 'Error',
    done: 'Done',
  },
  callLabels: { input: 'Input', output: 'Output' },
};

const step = (id: string, title: string, state: 'done' | 'working', command?: string) => ({
  id,
  title,
  state,
  ...(command === undefined
    ? {}
    : { call: { tool: 'read_file', input: command, output: '42 lines' } }),
});

export const oneStep = { ...words, state: 'done', open: true } as const;
export const doneSteps = [step('read', 'Read the report', 'done', 'src/report.ts')];
export const twoSteps = [
  ...doneSteps,
  step('count', 'Count the open orders', 'done', 'data/orders.csv'),
];
export const workingSteps = [step('work', 'Count the open orders of each store', 'working')];

export type StatePart = 'seal' | 'quiet' | 'chip' | 'link' | 'field' | 'checkbox' | 'entry' | 'row';

export type StateName =
  'Default' | 'Hover' | 'Pressed' | 'Focus' | 'Disabled' | 'On' | 'Checked' | 'Invalid' | 'Sending';

const all: readonly StateName[] = ['Default', 'Hover', 'Pressed', 'Focus', 'Disabled'];

export const stateRows: readonly {
  part: StatePart;
  title: string;
  text: string;
  states: readonly StateName[];
}[] = [
  {
    part: 'seal',
    title: 'Seal button',
    text: 'It gets a little lighter on hover, and a little darker while you press it. While the app sends, its words change and its size stays.',
    states: [...all, 'Sending'],
  },
  {
    part: 'quiet',
    title: 'Quiet button',
    text: 'The grey gets stronger on hover, and stronger again while you press it.',
    states: all,
  },
  {
    part: 'chip',
    title: 'Chip',
    text: 'A chip that is on has the text colour as its fill. This is why it does not look like a seal button.',
    states: ['Default', 'Hover', 'On', 'Focus', 'Disabled'],
  },
  {
    part: 'link',
    title: 'Link',
    text: 'The line under the text changes its colour. The text stays the same.',
    states: ['Default', 'Hover', 'Focus'],
  },
  {
    part: 'field',
    title: 'Field',
    text: 'A field does not change on hover. If a value is wrong, the border changes and a message says why.',
    states: ['Default', 'Focus', 'Invalid', 'Disabled'],
  },
  {
    part: 'checkbox',
    title: 'Check box',
    text: 'The text is part of the target: a click on it also sets the check.',
    states: ['Default', 'Checked', 'Focus', 'Disabled'],
  },
  {
    part: 'entry',
    title: 'Menu entry',
    text: 'It has no fill until you point at it. Its focus ring is inside its edge, so that it does not touch the next entry.',
    states: all,
  },
  {
    part: 'row',
    title: 'Row that opens',
    text: 'A row of the ProgressLog that opens its details.',
    states: ['Default', 'Hover', 'Focus'],
  },
];

export const shownAs: Partial<Record<StateName, string>> = {
  Hover: 'hover',
  Pressed: 'hover pressed',
  Focus: 'focus',
};

export const colourVariable = (name: string): string => cssVariable(`color.${name}`);
export const cornerVariable = (name: string): string => cssVariable(`radius.${name}`);
export const checkCorner = cssVariable('space.1');
