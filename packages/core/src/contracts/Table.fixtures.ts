import type { Fixtures } from './schema.ts';
import type { TableProps } from './Table.types.ts';

const orders = {
  caption: 'Orders of each day',
  head: ['Day', 'Result', 'Time (h)'],
  rows: [
    ['Monday', 'Pass', '2.5'],
    ['Tuesday', 'Fail', '4.0'],
  ],
  numeric: [2],
};

export const tableFixtures = {
  default: orders,
  long: {
    caption: 'Orders of each day of a long month, with long values that wrap',
    head: ['Day', 'Result', 'Time (h)', 'Note'],
    rows: Array.from({ length: 12 }, (_, i) => [
      `day-${String(i + 1).padStart(2, '0')}`,
      i % 4 ? 'Pass' : 'Fail',
      (1.5 + i / 10).toFixed(1),
      `A long note for day ${i + 1} that must wrap in a narrow column`,
    ]),
    numeric: [2],
  },
  compact: { ...orders, compact: true },
  captionHidden: {
    caption: 'Orders',
    captionHidden: true,
    head: ['Day', 'Result', 'Time (h)'],
    rows: [['Monday', 'Pass', '2.5']],
    numeric: [2],
  },
} satisfies Fixtures<TableProps>;
