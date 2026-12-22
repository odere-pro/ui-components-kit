import type { Fixtures } from './schema.ts';
import type { DataTableProps } from './DataTable.types.ts';

export const dataTableFixtures = {
  default: {
    id: 'orders',
    caption: 'Each order',
    csv: 'id,result,tags\norder-1,Pass,late\norder-2,Fail,\norder-3,Pass,',
    badges: { Pass: 'pass', Fail: 'fail' },
    filterColumns: ['result', 'tags'],
  },
  plain: { caption: 'People of each town', csv: 'city,people\nNorth town,1200\nSouth town,800' },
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
} satisfies Fixtures<DataTableProps>;
