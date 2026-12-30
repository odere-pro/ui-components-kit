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
  middleHidden: { ...stores, middleHidden: [1], narrowHidden: [2] },
  mutedRows: {
    caption: 'Suppliers of the stores',
    head: ['Supplier', 'State', 'Orders'],
    rows: [
      ['Wool mill', 'In use', '12'],
      ['Glass works', 'Stopped in May', '0'],
      ['Paper house', 'In use', '7'],
    ],
    numeric: [2],
    mutedRows: [1],
  },
  markedRow: { ...stores, markedRow: 1, markedLabel: 'Your store' },
  bars: {
    caption: 'Boxes on the shelves of each store',
    head: ['Store', 'City', 'Used'],
    rows: [
      ['North', 'Uppsala', '82%'],
      ['Old town', 'Södermalm', '104%'],
      ['South', 'Malmö', '8%'],
    ],
    numeric: [2],
    barColumn: 2,
    bars: [
      { value: 82, limit: 100 },
      { value: 104, limit: 100 },
      { value: 8, limit: 100 },
    ],
    total: ['All stores', '', '65%'],
  },
  breakWords: {
    caption: 'Files of the last import',
    head: ['File', 'Rows'],
    rows: [
      ['orders-of-each-store-and-each-warehouse-of-the-north-2026-12.csv', '2 079'],
      ['returns.csv', '12'],
    ],
    numeric: [1],
    breakWords: [0],
  },
  wrapHead: {
    caption: 'Returns of each store',
    head: ['Store', 'Reason of the return', 'Days to the refund'],
    rows: [
      ['North', 'Too small', '3'],
      ['South', 'Damaged', '5'],
    ],
    numeric: [2],
    wrapHead: true,
  },
  headHidden: {
    caption: 'Facts of order 2178',
    head: ['Fact', 'Value'],
    rows: [
      ['Store', 'North'],
      ['Sent', '12 May'],
      ['Weight', '2.4 kg'],
    ],
    headHidden: true,
  },
} satisfies Fixtures<TableProps>;
