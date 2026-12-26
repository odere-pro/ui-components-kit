import {
  stateLabels,
  type ChangePreviewProps,
  type ProgressLogProps,
} from '@odere-pro/ui-components-kit-core';
import { kronor, orders, stores } from '../shared/orders.ts';

export const agent = 'agent-2';
export const badge = { label: 'Written by', agent };
export { stateLabels };
export const callLabels = { input: 'Input', output: 'Output' };

const late = orders.filter(({ state }) => state === 'late');
const sum = late.reduce((all, { total }) => all + total, 0);

export const firstQuestion = 'Which orders are late this week?';

export const lateAnswer = `${String(late.length)} orders are late. Together they are ${kronor(sum)}, and all of them wait for box M.

| Order | Store | Total |
|---|---|--:|
${late.map(({ number, store, total }) => `| ${number} | ${store} | ${kronor(total)} |`).join('\n')}
`;

export const steps: ProgressLogProps['steps'] = [
  {
    id: 'read',
    title: 'Read the orders',
    state: 'done',
    command: 'orders.csv',
    duration: '0:02',
    call: {
      tool: 'read_file',
      input: 'orders.csv',
      output: `${String(orders.length)} orders of ${String(stores.length)} stores`,
    },
  },
  {
    id: 'late',
    title: 'Find the late orders',
    state: 'done',
    duration: '0:01',
    call: {
      tool: 'filter_rows',
      input: 'state = late',
      output: late.map(({ number, store }) => `${number} ${store}`).join('\n'),
    },
  },
  {
    id: 'reason',
    title: 'Read why they wait',
    state: 'done',
    command: 'notes.csv',
    duration: '0:03',
    call: { tool: 'read_file', input: 'notes.csv', output: 'Box M is out of stock, 3 times' },
  },
];

export const secondQuestion = 'Does a different store have box M?';

const BOXES = 40;
const EACH = 4;
const moved = EACH * late.length;

export const stockCall = {
  tool: 'read_stock',
  input: 'box M, all stores',
  output: `Malmö ${String(BOXES)}, all other stores 0`,
};

export const stockAnswer = `Malmö has ${String(BOXES)}. I can move ${String(moved)} of them today: ${String(EACH)} to each store with a late order. Read the change and decide.`;

const row = (store: string, count: number): string => `${store}, box M, ${String(count)}`;

const change = (store: string, before: number, after: number): ChangePreviewProps['lines'] => [
  { change: 'removed', text: row(store, before) },
  { change: 'added', text: row(store, after) },
];

export const proposal: ChangePreviewProps = {
  agentLine: { label: 'Agent', stateLabels, time: '6 s' },
  title: `Move ${String(moved)} boxes from Malmö`,
  file: 'stock.csv',
  lines: [
    ...change('Malmö', BOXES, BOXES - moved),
    ...late.flatMap(({ store }) => change(store, 0, EACH)),
  ],
  applyLabel: 'Apply',
  discardLabel: 'Discard',
  acceptedText: 'Applied',
  rejectedText: 'Discarded',
  removedText: 'Removed',
  addedText: 'Added',
};

export const decisions = {
  apply: `The ${String(moved)} boxes leave Malmö today and are in the 3 stores on Monday, 2026-12-21. The late orders can go out on the same day.`,
  discard: 'I moved nothing. The 3 orders still wait for box M.',
};
