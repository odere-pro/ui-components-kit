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

const stores = {
  caption: 'Orders of each store',
  head: ['Store', 'City', 'Orders', 'Total'],
  rows: [
    ['North', 'Uppsala', '3', '2 079 kr'],
    ['Old town', 'Södermalm', '5', '4 340 kr'],
    ['South', 'Malmö', '3', '4 819 kr'],
  ],
  numeric: [2, 3],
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
  total: {
    caption: 'Items of order 2178',
    head: ['Item', 'Pieces', 'Price'],
    rows: [
      ['Wool blanket, grey', '1', '549 kr'],
      ['Candle holder, brass', '1', '199 kr'],
    ],
    numeric: [1, 2],
    total: ['Total', '2', '748 kr'],
  },
  totalCompact: {
    caption: 'Orders of each store',
    head: ['Store', 'Orders', 'Total'],
    rows: [
      ['Södermalm', '5', '4 340 kr'],
      ['Göteborg', '3', '2 794 kr'],
      ['Malmö', '3', '4 819 kr'],
      ['Uppsala', '3', '2 079 kr'],
    ],
    numeric: [1, 2],
    compact: true,
    total: ['Total of the 4 stores with an order this week', '14', '14 032 kr'],
  },
  stickyHead: {
    caption: 'Orders of each day',
    head: ['Day', 'Result', 'Time (h)'],
    rows: Array.from({ length: 40 }, (_, i) => [
      `day-${String(i + 1).padStart(2, '0')}`,
      i % 4 ? 'Pass' : 'Fail',
      (1.5 + i / 10).toFixed(1),
    ]),
    numeric: [2],
    stickyHead: true,
  },
  ascending: { ...stores, sortable: [0, 2, 3], sortColumn: 0 },
  descending: {
    ...stores,
    rows: [...stores.rows].reverse(),
    sortable: [0, 2, 3],
    sortColumn: 0,
    sortDirection: 'descending',
  },
  chooseRows: { ...stores, chooseRows: true, currentRow: 1 },
  loading: {
    ...stores,
    sortable: [0, 2, 3],
    sortColumn: 0,
    loading: true,
    loadingLabel: 'Loading the orders',
  },
  narrowHidden: { ...stores, narrowHidden: [1, 2] },
} satisfies Fixtures<TableProps>;
