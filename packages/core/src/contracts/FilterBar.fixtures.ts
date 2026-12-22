import type { Fixtures } from './schema.ts';
import type { FilterBarProps } from './FilterBar.types.ts';

export const filterBarFixtures = {
  default: {
    table: 'orders',
    label: 'Filter',
    count: '{shown} of {total} rows in {caption}',
    filters: [
      { value: '', label: 'All' },
      { value: 'Pass', label: 'Pass' },
      { value: 'Fail', label: 'Fail' },
    ],
  },
  long: {
    table: 'orders-long',
    label: 'Filter the orders of the long week',
    count: '{shown} of {total} rows in {caption}',
    filters: [
      { value: '', label: 'All the orders' },
      ...Array.from({ length: 8 }, (_, i) => ({
        value: `group-${i + 1}`,
        label: `Group ${i + 1} with a long label`,
      })),
    ],
  },
} satisfies Fixtures<FilterBarProps>;
