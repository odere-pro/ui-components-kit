import type { Fixtures } from './schema.ts';
import type { DataTableProps } from './DataTable.types.ts';

const orders: DataTableProps = {
  id: 'orders',
  caption: 'Each order',
  csv: 'id,result,tags\norder-1,Pass,late\norder-2,Fail,\norder-3,Pass,',
  badges: { Pass: 'pass', Fail: 'fail' },
  filterColumns: ['result', 'tags'],
};

const people: DataTableProps = {
  caption: 'People of each town',
  csv: 'city,people\nNorth town,1200\nSouth town,800',
};

export const dataTableFixtures = {
  default: orders,
  plain: people,
  long: {
    id: 'orders-long',
    caption: 'Each order of a long week, with long values that wrap',
    csv: [
      'id,result,tags,note',
      ...Array.from(
        { length: 12 },
        (_, i) =>
          `order-${i + 1},${i % 3 ? 'Pass' : 'Fail'},group-${(i % 8) + 1},A long note for order ${i + 1} that must wrap in a narrow column`,
      ),
    ].join('\n'),
    badges: { Pass: 'pass', Fail: 'fail' },
    filterColumns: ['result', 'tags'],
  },
  agentStates: {
    caption: 'Sessions',
    csv: [
      'Session,State,Branch,Age',
      'Raise the runner timeout,working,agent/timeout,2 min',
      'Fix the flaky link check,waiting for input,agent/flaky,14 min',
      'Move the docs to the new folder,error,agent/docs,3 h',
      'Update the icon set,done,agent/icons,1 d',
    ].join('\n'),
    agentStates: {
      working: 'working',
      'waiting for input': 'waiting-for-input',
      error: 'error',
      done: 'done',
    },
    columns: { Branch: 'code', Age: 'number' },
  },
  compact: { ...orders, compact: true },
  captionHidden: { ...people, captionHidden: true },
  total: { ...people, columns: { people: 'number' }, total: ['Total of the 2 towns', '2000'] },
  stickyHead: {
    caption: 'Result of each order',
    csv: [
      'order,result,minutes',
      ...Array.from(
        { length: 40 },
        (_, i) => `order-${String(i + 1).padStart(2, '0')},${i % 4 ? 'Pass' : 'Fail'},${i + 9}`,
      ),
    ].join('\n'),
    badges: { Pass: 'pass', Fail: 'fail' },
    columns: { minutes: 'number' },
    stickyHead: true,
  },
} satisfies Fixtures<DataTableProps>;
